import { test } from 'node:test'
import assert from 'node:assert/strict'
import { RULES, validate } from '../rules.js'
test('입력 검증: 문자열·공백·경계·trim', () => {
  for (const x of [null,42,{},[], '   ']) assert.ok(validate(x).error)
  assert.equal(validate(' 가나 ').text,'가나')
  assert.ok(validate('a'.repeat(RULES.maxLength+1)).error)
  assert.equal(validate('a'.repeat(RULES.maxLength)).text.length,RULES.maxLength)
  assert.ok(validate('a'.repeat(RULES.minLength-1)).error)
})
test('003 최소 길이 2자: 1자 거절·2자 성공·20자 성공·21자 거절', () => {
  assert.deepEqual(RULES, { minLength: 2, maxLength: 20 })
  for (const x of ['a', '가', ' 가 ', '  a  ']) assert.ok(validate(x).error, x)
  assert.equal(validate('ab').text, 'ab')
  assert.equal(validate(' 가나 ').text, '가나')
  assert.equal(validate('가'.repeat(20)).text.length, 20)
  assert.ok(validate('가'.repeat(21)).error)
  assert.ok(validate('a'.repeat(21)).error)
})
