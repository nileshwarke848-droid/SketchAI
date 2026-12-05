import assert from 'node:assert/strict';
import { getRecognitionScope, replaceSketchMarks } from '../src/lib/sketch-replacement.js';
import { EditorHistory } from '../src/lib/editor-history.js';

const objects = [
  { id: 'ink-a', isSketchStroke: true },
  { id: 'shape', type: 'shape' },
  { id: 'ink-b', isSketchStroke: true },
  { id: 'text', type: 'text' },
];
const artwork = { id: 'art', type: 'artwork' };
const all = getRecognitionScope(objects, ['shape']);
assert.deepEqual(all.marks.map((item) => item.id), ['ink-a', 'ink-b']);
assert.equal(all.selectedOnly, false);
const selected = getRecognitionScope(objects, ['ink-b', 'shape']);
assert.deepEqual(selected.marks.map((item) => item.id), ['ink-b']);
assert.equal(selected.selectedOnly, true);
const result = replaceSketchMarks(objects, selected.marks, artwork);
assert.deepEqual(result.map((item) => item.id), ['ink-a', 'shape', 'art', 'text']);
assert.deepEqual(result.map((item) => item.zIndex), [0, 1, 2, 3]);
assert.deepEqual(replaceSketchMarks(objects, all.marks, artwork).map((item) => item.id), ['shape', 'art', 'text']);
assert.deepEqual(replaceSketchMarks(objects, [], artwork).map((item) => item.id), ['ink-a', 'shape', 'ink-b', 'text', 'art']);
const history = new EditorHistory();
history.push({ objects });
history.push({ objects: result, selectedObjectIds: ['art'] });
assert.deepEqual(history.undo().objects.map((item) => item.id), objects.map((item) => item.id));
assert.deepEqual(history.redo().objects.map((item) => item.id), result.map((item) => item.id));
console.log('Sketch replacement scope, stacking, and undo/redo tests passed.');
