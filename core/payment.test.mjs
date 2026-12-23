import test from 'node:test'
import assert from 'node:assert/strict'
import { PaymentBook, units, CHAIN } from './payment.mjs'

// Sentetik alanlar. Ağ bağlantısı yoktur.
const address = digit => '0x' + digit.repeat(40)
const token = address('1')
const payer = address('2')
const recipient = address('3')
const txHash = '0x' + 'ab'.repeat(32)
const order = { id: 'A', recipient, usdc: '1.25', expiresAt: 200 }
const proof = {
  chain: CHAIN, txHash, logIndex: 0, event: 'Transfer', success: true,
  finalized: true, blockTime: 120, token, from: payer, to: recipient, amount: 1250000n
}
function submitted() {
  const book = new PaymentBook(token)
  book.create(order, 100)
  book.reserve('A', 's1', payer, 110)
  book.submit('A', 's1', txHash, 115)
  return book
}

test('Altı basamaklı hesap tamdır ve sayı yuvarlama hatası içermez', () => {
  assert.equal(units('0.000001'), 1n)
  assert.equal(units('9007199254740993.005'), 9007199254740993005000n)
  for (const bad of [1.25, '', '1,25', '00', '0', '-5', '1.0012345', '1e3', '9'.repeat(78)]) {
    assert.throws(() => units(bad))
  }
})
test('Oturum ve talep değiştirilemez, başkası işlem özeti gönderemez', () => {
  const book = new PaymentBook(token)
  const row = book.create(order, 100)
  assert.throws(() => { row.amount = 1n })
  assert.throws(() => book.create(order, 100))
  assert.throws(() => book.submit('A', undefined, txHash, 100))
  book.reserve('A', 's1', payer, 101)
  assert.throws(() => book.submit('A', 's2', txHash, 105))
  assert.throws(() => book.cancel('A', 106))
  assert.throws(() => book.reserve('A', 's2', address('7'), 107))
})
test('İşlem özeti ve kesinleşmemiş olay teslimat başlatmaz', () => {
  const book = submitted()
  assert.equal(book.get('A').state, 'SUBMITTED')
  const pending = { ...proof, finalized: false }
  assert.equal(book.observe('A', pending, 130).state, 'CONFIRMING')
  assert.equal(book.observe('A', pending, 131).state, 'CONFIRMING')
  const paid = book.observe('A', proof, 205)
  assert.equal(paid.state, 'PAID')
  assert.equal(book.observe('A', proof, 206), paid)
  assert.throws(() => book.observe('A', { ...proof, amount: 2n }, 207))
  assert.equal(book.get('A'), paid)
})
test('Aynı ödeme ikinci oturumu engeller ve tek kayıt iki talebi ödeyemez', () => {
  const book = submitted()
  book.create({ ...order, id: 'B' }, 116)
  assert.throws(() => book.reserve('B', 's2', payer, 117), /etkin/)
  book.observe('A', proof, 130)
  book.reserve('B', 's2', payer, 131)
  book.submit('B', 's2', txHash, 132)
  assert.match(book.observe('B', proof, 133).reason, /başka talebe/)
})
test('İptal ve süre bitişi yeni gönderime kapalıdır', () => {
  const book = new PaymentBook(token)
  book.create(order, 100)
  book.create({ ...order, id: 'B' }, 100)
  assert.equal(book.cancel('B', 101).state, 'CANCELLED')
  assert.throws(() => book.reserve('B', 's1', payer, 102))
  book.reserve('A', 's2', payer, 105)
  assert.throws(() => book.submit('A', 's2', txHash, 200))
  assert.equal(book.get('A').state, 'EXPIRED')
})
for (const [name, mismatch] of Object.entries({
  token: { token: address('4') }, alıcı: { to: address('4') },
  gönderen: { from: address('4') }, tutar: { amount: 5n },
  geç: { blockTime: 200 }, eski: { blockTime: 109 }, başarısız: { success: false }
})) {
  test('İncelemeye ayrılır — ' + name, () => {
    const book = submitted()
    assert.equal(book.observe('A', { ...proof, ...mismatch }, 250).state, 'REVIEW')
    assert.throws(() => book.observe('A', proof, 251))
  })
}
test('Eksik, farklı ağdaki veya ilişkisiz kanıt kabul edilmez', () => {
  const book = submitted()
  assert.throws(() => book.observe('A', null, 130))
  for (const change of [
    { chain: 8453 }, { logIndex: -1 }, { event: 'Approval' }, { amount: '1250000' },
    { finalized: 1 }, { success: undefined }, { txHash: '0x' + 'cd'.repeat(32) }
  ]) {
    assert.throws(() => book.observe('A', { ...proof, ...change }, 130))
    assert.equal(book.get('A').state, 'SUBMITTED')
  }
})
test('Kesinleşme öncesi değişen kanıt otomatik kabul edilmez', () => {
  const book = submitted()
  book.observe('A', { ...proof, finalized: false }, 130)
  assert.equal(book.observe('A', { ...proof, logIndex: 1 }, 131).state, 'REVIEW')
})
