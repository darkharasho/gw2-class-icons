'use strict';

const fs = require('node:fs');
const path = require('node:path');

const PACKAGE_ROOT = __dirname;
const DEFAULT_SIZE = '40px';

const ICON_SETS = Object.freeze({
  '20px': { folder: path.join(PACKAGE_ROOT, 'wiki', '20px'), extension: '.png' },
  '40px': { folder: path.join(PACKAGE_ROOT, 'wiki', '40px'), extension: '.png' },
  '150px': { folder: path.join(PACKAGE_ROOT, 'wiki', '150px'), extension: '.png' },
  'high-res': { folder: path.join(PACKAGE_ROOT, 'wiki', 'high-res'), extension: '.png' },
  optimized: { folder: path.join(PACKAGE_ROOT, 'wiki', 'optimized'), extension: '.png' },
  raw: { folder: path.join(PACKAGE_ROOT, 'wiki', 'raw'), extension: '.png' },
  svg: { folder: path.join(PACKAGE_ROOT, 'wiki', 'svg'), extension: '.svg' }
});

const iconSizes = Object.freeze(Object.keys(ICON_SETS));

const toPosixPath = (input) => input.split(path.sep).join('/');

const listIconNames = (size) => {
  const { folder, extension } = ICON_SETS[size];
  if (!fs.existsSync(folder)) {
    return [];
  }

  return fs
    .readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(extension))
    .map((entry) => entry.name.slice(0, -extension.length));
};

const iconNames = Object.freeze(
  Array.from(new Set(iconSizes.flatMap((size) => listIconNames(size)))).sort((a, b) =>
    a.localeCompare(b)
  )
);

const iconNameByLowercase = new Map(iconNames.map((name) => [name.toLowerCase(), name]));

const icons = Object.freeze(
  iconNames.reduce((result, name) => {
    const pathsBySize = {};
    for (const size of iconSizes) {
      const { folder, extension } = ICON_SETS[size];
      const absolutePath = path.join(folder, `${name}${extension}`);
      if (fs.existsSync(absolutePath)) {
        pathsBySize[size] = toPosixPath(path.relative(PACKAGE_ROOT, absolutePath));
      }
    }

    result[name] = Object.freeze(pathsBySize);
    return result;
  }, {})
);

const normalizeSize = (size = DEFAULT_SIZE) => {
  if (typeof size !== 'string' || !ICON_SETS[size]) {
    throw new RangeError(
      `Invalid icon size "${size}". Expected one of: ${iconSizes.join(', ')}`
    );
  }
  return size;
};

const normalizeName = (name) => {
  if (typeof name !== 'string' || name.trim().length === 0) {
    return null;
  }
  return icons[name] ? name : iconNameByLowercase.get(name.toLowerCase()) || null;
};

const hasIcon = (name, size = DEFAULT_SIZE) => {
  const normalizedName = normalizeName(name);
  if (!normalizedName) {
    return false;
  }

  const normalizedSize = normalizeSize(size);
  return Boolean(icons[normalizedName][normalizedSize]);
};

const getIconPath = (name, size = DEFAULT_SIZE, options = {}) => {
  const normalizedName = normalizeName(name);
  if (!normalizedName) {
    throw new Error(`Unknown icon "${name}".`);
  }

  const normalizedSize = normalizeSize(size);
  const relativePath = icons[normalizedName][normalizedSize];
  if (!relativePath) {
    throw new Error(
      `Icon "${normalizedName}" is not available in size "${normalizedSize}".`
    );
  }

  return options.absolute
    ? path.join(PACKAGE_ROOT, relativePath)
    : relativePath;
};

const FONT_DIR = path.join(PACKAGE_ROOT, 'wiki', 'font');
const FONT_FILES = Object.freeze({
  ttf: path.join(FONT_DIR, 'gw2-classes.ttf'),
  woff: path.join(FONT_DIR, 'gw2-classes.woff'),
  woff2: path.join(FONT_DIR, 'gw2-classes.woff2'),
});

const codepoints = (() => {
  const manifest = path.join(FONT_DIR, 'gw2-classes.json');
  if (!fs.existsSync(manifest)) return Object.freeze({});
  return Object.freeze(JSON.parse(fs.readFileSync(manifest, 'utf8')));
})();

const fontFormats = Object.freeze(Object.keys(FONT_FILES));

const getFontPath = (format = 'ttf', options = {}) => {
  if (!FONT_FILES[format]) {
    throw new RangeError(
      `Invalid font format "${format}". Expected one of: ${fontFormats.join(', ')}`
    );
  }
  const absolute = FONT_FILES[format];
  if (!fs.existsSync(absolute)) {
    throw new Error(
      `Font file "${format}" not built yet. Run \`npm run build:font\`.`
    );
  }
  return options.absolute
    ? absolute
    : toPosixPath(path.relative(PACKAGE_ROOT, absolute));
};

const getCodepoint = (name) => {
  const normalized = normalizeName(name);
  if (!normalized) return null;
  return codepoints[normalized] ?? null;
};

const EFFECT_FORMATS = Object.freeze(['svg', 'png']);

const buildEffectGroup = (group) => {
  const svgFolder = path.join(PACKAGE_ROOT, group, 'svg');
  const names = fs.existsSync(svgFolder)
    ? fs
        .readdirSync(svgFolder)
        .filter((file) => file.endsWith('.svg'))
        .map((file) => file.slice(0, -4))
        .sort((a, b) => a.localeCompare(b))
    : [];

  const entries = names.reduce((result, name) => {
    const paths = {};
    for (const format of EFFECT_FORMATS) {
      const relative = `${group}/${format}/${name}.${format}`;
      if (fs.existsSync(path.join(PACKAGE_ROOT, relative))) {
        paths[format] = relative;
      }
    }
    result[name] = Object.freeze(paths);
    return result;
  }, {});

  return { names: Object.freeze(names), entries: Object.freeze(entries) };
};

const normalizeEffectFormat = (format = 'svg') => {
  if (!EFFECT_FORMATS.includes(format)) {
    throw new RangeError(
      `Invalid format "${format}". Expected one of: ${EFFECT_FORMATS.join(', ')}`
    );
  }
  return format;
};

const makeEffectHelpers = (label, { entries }) => {
  const resolve = (name) =>
    typeof name === 'string' ? entries[name.trim().toLowerCase()] : undefined;

  const has = (name, format = 'svg') =>
    Boolean(resolve(name)?.[normalizeEffectFormat(format)]);

  const getPath = (name, format = 'svg', options = {}) => {
    const entry = resolve(name);
    if (!entry) {
      throw new Error(`Unknown ${label} "${name}".`);
    }
    const relativePath = entry[normalizeEffectFormat(format)];
    if (!relativePath) {
      throw new Error(`${label} "${name}" is not available as ${format}.`);
    }
    return options.absolute ? path.join(PACKAGE_ROOT, relativePath) : relativePath;
  };

  return { has, getPath };
};

const boonGroup = buildEffectGroup('boons');
const conditionGroup = buildEffectGroup('conditions');
const boonHelpers = makeEffectHelpers('boon', boonGroup);
const conditionHelpers = makeEffectHelpers('condition', conditionGroup);

const boonNames = boonGroup.names;
const boons = boonGroup.entries;
const hasBoon = boonHelpers.has;
const getBoonPath = boonHelpers.getPath;

const conditionNames = conditionGroup.names;
const conditions = conditionGroup.entries;
const hasCondition = conditionHelpers.has;
const getConditionPath = conditionHelpers.getPath;

module.exports = {
  iconNames,
  iconSizes,
  icons,
  hasIcon,
  getIconPath,
  codepoints,
  fontFormats,
  getFontPath,
  getCodepoint,
  effectFormats: EFFECT_FORMATS,
  boonNames,
  boons,
  hasBoon,
  getBoonPath,
  conditionNames,
  conditions,
  hasCondition,
  getConditionPath,
};
