type DiamondPart = 'tl' | 'tr' | 'bl' | 'br';

export type Diamond = {
  x: number;
  y: number;
  radius: number;
  angle?: number;
  stroke?: string;
  parts?: DiamondPart[];
};

export type DiamondDefinition = {
  width: number;
  height: number;

  shapes: Diamond[];

  hasFrame?: boolean;
  gap?: number;
  backgroundColor?: string;
  lineColor?: string;
  gridColor?: string;
  showGrid?: boolean;
};
