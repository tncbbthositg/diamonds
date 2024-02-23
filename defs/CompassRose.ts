import { DiamondDefinition } from '../DiamondDefinition';

const CompassRose: DiamondDefinition = {
  width: 20,
  height: 20,

  showGrid: true,
  gridColor: '#ff000020',

  shapes: [
    { x: 10, y: 10, radius: 10, angle: 45 },
    { x: 10, y: 10, radius: 10, },
  ],
};

export default CompassRose;
