// Çevrimdışı örnek. Tüm zamanlar aynı saatin Unix saniyeleridir.
export const CHAIN = 84532
const MAX = (1n << 256n) - 1n
function check(ok, message) {
  if (!ok) throw new Error(message)
}
function uint(value) {
  return Number.isSafeInteger(value) && value >= 0
}
function hex(value, size) {
  check(typeof value === 'string' && new RegExp('^0x[0-9a-f]{' + size + '}$', 'i').test(value)
    && !/^0x0+$/i.test(value), 'Geçersiz adres veya işlem özeti')
  return value.toLowerCase()
}
function key(value) {
  check(typeof value === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(value), 'Geçersiz kimlik')
  return value
}
export function units(value) {
  check(typeof value === 'string' && value.length <= 79 &&
    /^(0|[1-9][0-9]*)(\.[0-9]{1,6})?$/.test(value), 'Geçersiz USDC tutarı')
  const [whole, part = ''] = value.split('.')
  const result = BigInt(whole) * 1_000_000n + BigInt(part.padEnd(6, '0'))
  check(result > 0n && result <= MAX, 'Tutar aralık dışında')
  return result
}

export class PaymentBook {
  #token
  #rows = new Map()
  #active = new Map()
  #events = new Map()
  #sessions = new Set()
  #clock = 0

  constructor(testToken) { this.#token = hex(testToken, 40) }

  get(id) {
    const row = this.#rows.get(key(id))
    check(row, 'Talep bulunamadı')
    return row
  }

  #save(row, changes) {
    const next = Object.freeze({ ...row, ...changes })
    this.#rows.set(next.id, next)
    if (['PAID', 'EXPIRED', 'CANCELLED'].includes(next.state) && next.session) {
      this.#active.delete(this.#slot(next, next.payer))
    }
    return next
  }

  #slot(row, payer) {
    return [CHAIN, this.#token, payer, row.recipient, row.amount].join('/')
  }

  // Tek süreçte çalışan örnek için tarama yeterli. Üretimde zaman dizini gerekir.
  tick(now) {
    check(uint(now) && now >= this.#clock, 'Geçersiz saat')
    this.#clock = now
    for (const row of this.#rows.values()) {
      if (row.state === 'OPEN' && now >= row.expiresAt) {
        this.#save(row, { state: 'EXPIRED' })
      }
    }
  }

  create({ id, recipient, usdc, expiresAt }, now) {
    this.tick(now)
    check(!this.#rows.has(key(id)), 'Talep zaten var')
    check(uint(expiresAt) && expiresAt > now, 'Geçersiz son tarih')
    return this.#save({
      id, chain: CHAIN, token: this.#token, recipient: hex(recipient, 40),
      amount: units(usdc), createdAt: now, expiresAt
    }, { state: 'OPEN' })
  }

  cancel(id, now) {
    this.tick(now)
    const row = this.get(id)
    check(row.state === 'OPEN' && !row.session, 'İptal edilemez')
    return this.#save(row, { state: 'CANCELLED' })
  }

  // Oturum, kullanıcı ve adres sahipliği üst katmanda doğrulanmış olmalı.
  reserve(id, session, address, now) {
    this.tick(now)
    const row = this.get(id)
    const payer = hex(address, 40)
    check(row.state === 'OPEN' && !row.session, 'Talep uygun değil')
    check(!this.#sessions.has(key(session)), 'Oturum kullanımda')
    check(payer !== row.recipient, 'Gönderen ve alıcı aynı')
    const slot = this.#slot(row, payer)
    check(!this.#active.has(slot), 'Aynı ödeme için etkin oturum var')
    this.#active.set(slot, id)
    this.#sessions.add(session)
    return this.#save(row, { session, payer, reservedAt: now })
  }

  // Geçerli bir işlem özeti, tek başına başarılı bir ödeme kanıtı değildir.
  submit(id, session, txHash, now) {
    this.tick(now)
    const row = this.get(id)
    check(row.state === 'OPEN' && row.session === key(session), 'Oturum eşleşmedi')
    return this.#save(row, { state: 'SUBMITTED', txHash: hex(txHash, 64) })
  }

  // Yalnızca bağımsız işçinin normalleştirdiği örnek kanıtı kabul eder.
  observe(id, proof, now) {
    this.tick(now)
    const row = this.get(id)
    check(proof && row.txHash && proof.chain === row.chain &&
      hex(proof.txHash, 64) === row.txHash, 'İşlem kanıtı eşleşmedi')
    check(typeof proof.finalized === 'boolean' && typeof proof.success === 'boolean'
      && uint(proof.blockTime) && proof.blockTime <= now, 'Makbuz eksik veya geçersiz')
    const review = reason => this.#save(row, { state: 'REVIEW', reason })
    if (!proof.success) {
      check(['SUBMITTED', 'CONFIRMING'].includes(row.state), 'Sonuç kesinleşmiş')
      return review('İşlem başarısız')
    }
    check(proof.event === 'Transfer' && uint(proof.logIndex) &&
      typeof proof.amount === 'bigint' && proof.amount >= 0n && proof.amount <= MAX,
      'Transfer kaydı eksik veya geçersiz')
    const token = hex(proof.token, 40)
    const from = hex(proof.from, 40)
    const to = hex(proof.to, 40)
    const event = [row.chain, row.txHash, proof.logIndex].join('/')
    const fingerprint = [event, token, from, to, proof.amount, proof.blockTime].join('/')
    if (row.state === 'PAID') {
      check(proof.finalized && row.fingerprint === fingerprint, 'Farklı kesinleşmiş kanıt')
      return row
    }
    check(['SUBMITTED', 'CONFIRMING'].includes(row.state), 'İnceleme gerekiyor')
    if (this.#events.has(event) && this.#events.get(event) !== id) {
      return review('Olay başka talebe bağlı')
    }
    if (row.fingerprint && row.fingerprint !== fingerprint) return review('Kanıt değişti')
    if (token !== row.token || from !== row.payer || to !== row.recipient ||
      proof.amount !== row.amount) return review('Transfer ayrıntıları uyuşmuyor')
    if (proof.blockTime < row.reservedAt || proof.blockTime >= row.expiresAt) {
      return review('Transfer zaman aralığının dışında')
    }
    this.#events.set(event, id)
    return this.#save(row, {
      state: proof.finalized ? 'PAID' : 'CONFIRMING', event, fingerprint
    })
  }
}
