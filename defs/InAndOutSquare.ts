import { DiamondDefinition } from '../DiamondDefinition';

const BASIS = 14;
const HALF_BASIS = BASIS / 2;
const CENTER = BASIS * 2;

const InAndOut: DiamondDefinition = {
  width: BASIS * 4,
  height: BASIS * 4,
  gap: 30,

  showGrid: true,

  shapes: [
    // top background diamonds
    { x: HALF_BASIS, y: HALF_BASIS, radius:HALF_BASIS, angle: 45 },
    { x: HALF_BASIS * 3, y: HALF_BASIS, radius:HALF_BASIS, angle: 45 },
    { x: HALF_BASIS * 3, y: HALF_BASIS * 3, radius:HALF_BASIS, angle: 45 },
    { x: HALF_BASIS, y: HALF_BASIS * 3, radius:HALF_BASIS, angle: 45 },

    // big diamonds
    { x: BASIS, y: BASIS, radius: BASIS },
    { x: BASIS, y: BASIS * 3, radius: BASIS },

    // corner diamonds
    { x: 0, y: 0, radius: BASIS },
    { x: BASIS * 2, y: 0, radius: BASIS },
    { x: 0, y: BASIS * 4, radius: BASIS },
    { x: BASIS * 2, y: BASIS * 4, radius: BASIS },

    // edge diamonds
    { x: 0, y: BASIS * 2, radius: BASIS },
    { x: BASIS * 2, y: BASIS * 2, radius: BASIS },

    // bottom foreground diamonds
    { x: HALF_BASIS, y: CENTER + HALF_BASIS, radius:HALF_BASIS, angle: 45 },
    { x: HALF_BASIS * 3, y: CENTER + HALF_BASIS, radius:HALF_BASIS, angle: 45 },
    { x: HALF_BASIS * 3, y: CENTER + HALF_BASIS * 3, radius:HALF_BASIS, angle: 45 },
    { x: HALF_BASIS, y: CENTER + HALF_BASIS * 3, radius:HALF_BASIS, angle: 45 },


    // right bottom background diamonds
    { x: CENTER + HALF_BASIS, y: CENTER + HALF_BASIS, radius:HALF_BASIS, angle: 45 },
    { x: CENTER + HALF_BASIS * 3, y: CENTER + HALF_BASIS, radius:HALF_BASIS, angle: 45 },
    { x: CENTER + HALF_BASIS * 3, y: CENTER + HALF_BASIS * 3, radius:HALF_BASIS, angle: 45 },
    { x: CENTER + HALF_BASIS, y: CENTER + HALF_BASIS * 3, radius:HALF_BASIS, angle: 45 },

    // right half big diamonds
    { x: BASIS * 3, y: BASIS, radius: BASIS },
    { x: BASIS * 3, y: BASIS * 3, radius: BASIS },

    // right edge diamonds
    { x: BASIS * 4, y: 0, radius: BASIS },
    { x: BASIS * 4, y: BASIS * 2, radius: BASIS },
    { x: BASIS * 4, y: BASIS * 4, radius: BASIS },

    // right top foreground diamonds
    { x: CENTER + HALF_BASIS, y: HALF_BASIS, radius:HALF_BASIS, angle: 45 },
    { x: CENTER + HALF_BASIS * 3, y: HALF_BASIS, radius:HALF_BASIS, angle: 45 },
    { x: CENTER + HALF_BASIS * 3, y: HALF_BASIS * 3, radius:HALF_BASIS, angle: 45 },
    { x: CENTER + HALF_BASIS, y: HALF_BASIS * 3, radius:HALF_BASIS, angle: 45 },

    // correction of bottom right backgrounds
    { x: BASIS * 2, y: BASIS * 2, radius: BASIS, parts: ['br'] },
    { x: BASIS * 2, y: BASIS * 4, radius: BASIS, parts: ['tr'] },
  ],
};

export default InAndOut;
