import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeTerm, uniqueTerms } from '../src/vocabulary.ts';

test('normalizes a term by trimming and lowercasing', () => {
  assert.equal(normalizeTerm('  Hola  '), 'hola');
});

test('returns unique sorted terms and ignores empty terms', () => {
  const terms = uniqueTerms([
    { term: ' Perro ', translation: 'dog' },
    { term: 'gato', translation: 'cat' },
    { term: 'perro', translation: 'dog' },
    { term: '   ', translation: 'blank' },
  ]);

  assert.deepEqual(terms, ['gato', 'perro']);
});
