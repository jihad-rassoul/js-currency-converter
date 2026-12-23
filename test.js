'use strict';
const assert = require('assert');
const { converter, formatarMoeda } = require('./app.js');
const taxas = { BRL: 1, USD: 5, EUR: 6 };

assert.strictEqual(converter(100, 'BRL', 'USD', taxas), 20);
assert.strictEqual(converter(10, 'USD', 'BRL', taxas), 50);
assert.strictEqual(converter(60, 'EUR', 'USD', taxas), 72); // 60*6/5, via real
assert.strictEqual(converter(0, 'BRL', 'EUR', taxas), 0);
assert.strictEqual(converter(-5, 'BRL', 'USD', taxas), null);
assert.strictEqual(converter('abc', 'BRL', 'USD', taxas), null);
assert.strictEqual(converter(10, 'GBP', 'BRL', taxas), null); // moeda sem taxa
assert.ok(formatarMoeda(1234.5, 'BRL').includes('1.234,50'));
console.log('test.js: todos os testes passaram');
