import path from 'path';
import { existsSync } from 'fs';
import { readdir, rm, mkdir, appendFile, writeFile } from 'fs/promises';

import { Diamond, DiamondDefinition } from '../DiamondDefinition';

type DiamondDefinitionFile = {
  default: DiamondDefinition;
}

type OptionalKeys<T extends object> = {
  [K in keyof T]: undefined extends T[K] ? K : never;
}[keyof T];

type OptionalProperties<T extends object> = Required<Pick<T, OptionalKeys<T>>>;

type GroupConfig = {
  transform?: string;
  stroke?: string;
  style?: string;
}

const DEFAULTS: OptionalProperties<DiamondDefinition> = {
  gap: 10,
  backgroundColor: '#fff',
  lineColor: '#000',
  showGrid: false,
};

const DEFS = 'defs';
const BUILD = 'build';

async function getDefs() {
  return await readdir(DEFS);
}

function indent(line: string): string {
  return `  ${line}`;
}

function group(lines: string[], config: GroupConfig = {}): string[] {
  const { transform = '', stroke = '', style = '' } = config;

  return [
    `<g transform='${transform}' stroke='${stroke}' style='${style}'>`,
    ...lines.map(indent),
    '</g>',
  ];
}

function toRadians(degrees: number): number {
  return degrees * Math.PI / 180;
}

function scaleGapToSquare(gap: number, angle: number): number {
  const radians = toRadians(angle);

  const scale = Math.max(
    Math.abs(Math.sin(radians)),
    Math.abs(Math.cos(radians)),
  );

  return gap / scale;
}

function line(x1: number, y1: number, x2: number, y2: number): string {
  return `<line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}' />`;
}

function triangle(x1: number, y1: number, x2: number, y2: number, color: string): string {
  return `<polygon points='0,0 ${x1},${y1} ${x2},${y2}' fill='${color}' stroke='${color}' />`;
}

function createAngle(x: number, y: number, radius: number, angle: number, definition: Required<DiamondDefinition>): string[] {
  const { gap, backgroundColor } = definition;

  const result: string[] = [];

  const scaledGap = scaleGapToSquare(gap, angle);

  for (let i = 0; i < radius; i++) {
    result.push(triangle(0, (-radius + i) * scaledGap, (i + 1) * scaledGap, 0, backgroundColor));
  }

  for (let i = 0; i < radius; i++) {
    result.push(line(0, (-radius + i) * scaledGap, (i + 1) * scaledGap, 0));
  }

  result.push(line(0, 0, radius * scaledGap, 0));
  result.push(line(0, -radius * scaledGap, 0, 0));

  return group(result, { transform: `translate(${x * gap}, ${y * gap}) rotate(${angle})` });
}

function createDiamond(diamond: Diamond, definition: Required<DiamondDefinition>): string[] {
  const { x, y, radius, angle = 0 } = diamond;

  const result: string[] = [];

  const tr = createAngle(x, y, radius, angle + 0, definition);
  const br = createAngle(x, y, radius, angle + 90, definition);
  const bl = createAngle(x, y, radius, angle + 180, definition);
  const tl = createAngle(x, y, radius, angle + -90, definition);

  result.push(...tr, ...br, ...bl, ...tl);

  return group(result);
}

function createGrid(width: number, height: number, gap: number): string[] {
  const result: string[] = [];

  for (let x = 0; x <= width; x += gap) {
    result.push(line(x, 0, x, height));
  }

  for (let y = 0; y <= height; y += gap) {
    result.push(line(0, y, width, y));
  }

  return group(result, { style: 'opacity: .1; stroke: blue' });
}

async function processDef(fileName: string) {
  console.log('Processing definition file:', fileName);

  const fileRoot = fileName.replace('.ts', '');

  const defFile = await import(path.join('..', DEFS, fileRoot)) as DiamondDefinitionFile;
  const def = { ...DEFAULTS, ...defFile.default };
  const dest = path.join('.', BUILD, `${fileRoot}.svg`);

  const { width, height, gap, backgroundColor, lineColor, shapes, showGrid} = def;

  const imageWidth = width * gap;
  const imageHeight = height * gap;

  const strokeWidth = gap * .08;

  const output = [
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${imageWidth}" height="${imageHeight}" stroke="${lineColor}" stroke-width="${strokeWidth}" version="1.1" xml:space="preserve" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:1.41421;">`,
    `  <rect x='0' y='0' width='${imageWidth}' height='${imageHeight}' fill='${backgroundColor}' stroke='transparent' />`,
  ];

  shapes.forEach(shape => {
    const lines = createDiamond(shape, def)
      .map(line => `  ${line}`);

    output.push(...lines);
  });

  if (showGrid) {
    output.push(...createGrid(imageWidth, imageHeight, gap));
  }

  output.push('</svg>');

  await writeFile(dest, output.join('\n'));
}

async function buildAll() {
  if (existsSync(BUILD)) {
    console.log('Cleaning up build folder.');
    await rm(BUILD, { force: true, recursive: true });
  }

  await mkdir(BUILD);

  const defs = await getDefs();
  defs.forEach(processDef);
}

buildAll();
