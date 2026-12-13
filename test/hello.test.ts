import { expect, test } from 'bun:test';
import { hello } from '../src/hello.ts';

test('hello greets the given name', () => {
  expect(hello('ada')).toBe('hello, ada');
});
