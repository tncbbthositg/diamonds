/**
 * Referencing the quadrant of the diamond.
 *
 *     tl = Top Left
 *     tr = Top Right
 *     bl = Bottom Left
 *     br = Bottom Right
 *
 */
type DiamondPart = 'tl' | 'tr' | 'bl' | 'br';

/**
 * The definition of the basic building block of a diamond design.
 */
export type Diamond = {
  /**
   * The x position of the center of the diamond
   */
  x: number;

  /**
   * The y position of the center of the diamond
   */
  y: number;

  /**
   * The radius of the diamond (how many points from the center will have lines)
   */
  radius: number;

  /**
   * This is the angle the diamond should be rotated by (it will scale automatically to fit the grid)
   */
  angle?: number;

  /**
   * The thickness of the lines between the points
   */
  stroke?: string;

  /**
   * Which parts of the diamonds should be rendered (this allows you to create overlaps
   * that wouldn't otherwise be possible)
   *
   * Valid Values: 'tl' | 'tr' | 'bl' | 'br'
   */
  parts?: DiamondPart[];
};

export type DiamondDefinition = {
  /**
   * The number of gridlines in the grid along the x axis
   */
  width: number;

  /**
   * The number of gridlines in the grid along the y axis
   */
  height: number;

  /**
   * The collection of shapes that define the design
   */
  shapes: Diamond[];

  /**
   * render a frame around whole grid area
   */
  hasFrame?: boolean;

  /**
   * Defines the space in pixels between nodes
   *
   * This is really mostly useful for creating a general scale of the resulting image, particularly
   * with respect to the scale of the lines.  Otherwise, the image typically looks about the same
   * regardless of the gap setting.  Typically you can leave this setting out.
   */
  gap?: number;

  /**
   * The background color for the design area
   */
  backgroundColor?: string;

  /**
   * The color of the lines.
   *
   * At some point, we may move these to the Diamond type
   */
  lineColor?: string;

  /**
   * The color of the grid lines
   */
  gridColor?: string;

  /**
   * Should the grid be shown
   */
  showGrid?: boolean;
};
