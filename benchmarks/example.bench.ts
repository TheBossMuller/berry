import { bench, describe } from 'vitest';

describe('String Operations', () => {
  bench('string concatenation', () => {
    let result = '';
    for (let i = 0; i < 1000; i++) {
      result += 'test';
    }
    return result;
  });

  bench('array join', () => {
    const parts = [];
    for (let i = 0; i < 1000; i++) {
      parts.push('test');
    }
    return parts.join('');
  });
});

describe('Object Operations', () => {
  bench('object creation', () => {
    const objects = [];
    for (let i = 0; i < 1000; i++) {
      objects.push({ id: i, name: `test${i}`, value: i * 2 });
    }
    return objects;
  });

  bench('object destructuring', () => {
    const obj = { a: 1, b: 2, c: 3, d: 4, e: 5 };
    let sum = 0;
    for (let i = 0; i < 1000; i++) {
      const { a, b, c, d, e } = obj;
      sum += a + b + c + d + e;
    }
    return sum;
  });
});
