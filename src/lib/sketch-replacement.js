import { renumberSceneObjects } from './scene.js';

// Recognition uses the selected pencil marks when there are any, otherwise all
// pencil marks and the temporary raster layer. Replacement must use that same scope.
export function getRecognitionScope(objects, selectedIds) {
  const selected = new Set(selectedIds);
  const marks = objects.filter((object) => object.isSketchStroke);
  const selectedMarks = marks.filter((object) => selected.has(object.id));
  return { marks: selectedMarks.length ? selectedMarks : marks, selectedOnly: selectedMarks.length > 0 };
}

export function replaceSketchMarks(objects, marks, artwork) {
  const ids = new Set(marks.map((mark) => mark.id));
  // Put the replacement at the topmost replaced stroke's position, preserving
  // the relative stacking of all unrelated scene objects.
  let lastIndex = -1;
  objects.forEach((object, index) => { if (ids.has(object.id)) lastIndex = index; });
  if (lastIndex < 0) return renumberSceneObjects([...objects, artwork]);
  const next = [];
  objects.forEach((object, index) => {
    if (!ids.has(object.id)) next.push(object);
    if (index === lastIndex) next.push(artwork);
  });
  return renumberSceneObjects(next);
}
