import { DiamondDefinition } from '../DiamondDefinition';

const BasicDiamond: DiamondDefinition = {
  width: 20,
  height: 20,

  shapes: [
    { x: 0, y: 0, radius: 10 },
    { x: -10, y: -10, radius: 10 },
    { x: 10, y: -10, radius: 10 },
    { x: -10, y: 10, radius: 10 },
    { x: 10, y: 10, radius: 10 },
  ],
};

export default BasicDiamond;
