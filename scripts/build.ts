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

const DEFAULTS: OptionalProperties<DiamondDefinition> = {
  gap: 10,
  backgroundColor: '#fff',
  lineColor: '#000',
};

const DEFS = 'defs';
const BUILD = 'build';

async function getDefs() {
  return await readdir(DEFS);
}

function indent(line: string): string {
  return `  ${line}`;
}

function group(lines: string[]): string[] {
  return [
    '<g>',
    ...lines.map(indent),
    '</g>',
  ];
}

function createDiamond(diamond: Diamond, gap: number): string[] {
  const { x, y, radius } = diamond;

  const results: string[][] = [[], [], [], []];
  const [tl, tr, bl, br] = results;

  for (let i = 0; i < radius; i++) {
    tl.push(`<line x1='${(x + i) * gap}' y1='${(y + radius) * gap}' x2='${(x + radius) * gap}' y2='${(y + radius - i - 1) * gap}' />`);
    bl.push(`<line x1='${(x + i) * gap}' y1='${(y + radius) * gap}' x2='${(x + radius) * gap}' y2='${(y + radius + i + 1) * gap}' />`);
    tr.push(`<line x1='${(x + radius) * gap}' y1='${(y + i) * gap}' x2='${(x + radius + i + 1) * gap}' y2='${(y + radius) * gap}' />`);
    br.push(`<line x1='${(x + radius) * gap}' y1='${(y + radius * 2 - i) * gap}' x2='${(x + radius + i + 1) * gap}' y2='${(y + radius) * gap}' />`);
  }

  const result = [
    `<line x1='${x * gap}' y1='${(y + radius) * gap}' x2='${(x + radius * 2) * gap}' y2='${(y + radius) * gap}' />`,
    `<line x1='${(x + radius) * gap}' y1='${y * gap}' x2='${(x + radius) * gap}' y2='${(y + 2 * radius) * gap}' />`,
    ...group(tl),
    ...group(tr),
    ...group(bl),
    ...group(br),
  ];

  return group(result);
}

async function processDef(fileName: string) {
  console.log('Processing definition file:', fileName);

  const fileRoot = fileName.replace('.ts', '');

  const defFile = await import(path.join('..', DEFS, fileRoot)) as DiamondDefinitionFile;
  const def = { ...DEFAULTS, ...defFile.default };
  const dest = path.join('.', BUILD, `${fileRoot}.svg`);

  const { width, height, gap, backgroundColor, lineColor, shapes} = def;

  const imageWidth = width * gap;
  const imageHeight = height * gap;

  const output = [
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${imageWidth}" height="${imageHeight}" stroke="${lineColor}" version="1.1" xml:space="preserve" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:1.41421;">`,
    `  <rect x='0' y='0' width='${imageWidth}' height='${imageHeight}' fill='${backgroundColor}' stroke='transparent' />`,
  ]

  shapes.forEach(shape => {
    const lines = createDiamond(shape, gap)
      .map(line => `  ${line}`);

    output.push(...lines);
  });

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
