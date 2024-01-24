export type Diamond = {
  x: number;
  y: number;
  radius: number;
  angle?: number;
};

export type DiamondDefinition = {
  width: number;
  height: number;

  shapes: Diamond[];

  hasFrame?: boolean;
  gap?: number;
  backgroundColor?: string;
  lineColor?: string;
  showGrid?: boolean;
};
