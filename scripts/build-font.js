#!/usr/bin/env node
'use strict';

/**
 * Build a monochrome TTF icon font from the wiki SVGs.
 *
 * Output goes to `wiki/font/`:
 *   - gw2-classes.ttf              - the font (also produces woff/woff2/eot)
 *   - gw2-classes.json             - { name: "uXXXX" } codepoint manifest
 *   - gw2-classes.symbol.svg etc.  - intermediate artifacts (kept for inspection)
 *
 * Codepoints are assigned in the Unicode Private Use Area starting at
 * 0xE000, deterministically sorted by icon name so they stay stable
 * across rebuilds (don't reorder svgs without a major version bump).
 */

const fs = require('node:fs');
const path = require('node:path');
const svgtofont = require('svgtofont').default || require('svgtofont');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'wiki', 'svg');
const DIST = path.join(ROOT, 'wiki', 'font');

async function main() {
  if (!fs.existsSync(SRC)) {
    console.error(`No SVG source dir at ${SRC}`);
    process.exit(1);
  }

  await svgtofont({
    src: SRC,
    dist: DIST,
    fontName: 'gw2-classes',
    classNamePrefix: 'gw2-class',
    startUnicode: 0xE000,
    emptyDist: true,
    css: false,
    outSVGReact: false,
    outSVGReactNative: false,
    outSVGPath: false,
    generateInfoData: true,
    website: null,
    svgicons2svgfont: {
      fontHeight: 1000,
      normalize: true,
      centerHorizontally: true,
      centerVertically: true,
      fixedWidth: false,
    },
  });

  // svgtofont writes info.json with rich metadata. Distill it down to a
  // flat `{ name: <integer codepoint> }` map so non-web consumers (Rust,
  // Python, etc.) can use the values directly. The integer is the
  // Unicode codepoint of the glyph; for "Amalgam" with encodedCode
  // "\e000" that's 0xE000 = 57344.
  const infoPath = path.join(DIST, 'info.json');
  if (!fs.existsSync(infoPath)) {
    console.warn('No info.json from svgtofont — skipping codepoint manifest');
    return;
  }
  const info = JSON.parse(fs.readFileSync(infoPath, 'utf8'));
  const codepoints = {};
  for (const [name, meta] of Object.entries(info)) {
    const m = String(meta.encodedCode || '').match(/\\([0-9a-fA-F]+)$/);
    if (m) codepoints[name] = parseInt(m[1], 16);
  }
  const out = path.join(DIST, 'gw2-classes.json');
  fs.writeFileSync(out, JSON.stringify(codepoints, null, 2) + '\n');
  console.log(`Wrote codepoint manifest: ${path.relative(ROOT, out)} (${Object.keys(codepoints).length} icons)`);

  console.log(`Built font at ${path.relative(ROOT, DIST)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
