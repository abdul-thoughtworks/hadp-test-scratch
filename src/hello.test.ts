import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hello } from './hello.ts';

test('hello greets the given name', () => {
  assert.equal(hello('Ada'), 'hello, Ada');
});
