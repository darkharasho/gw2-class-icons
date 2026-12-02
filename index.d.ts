export type IconSize =
  | '20px'
  | '40px'
  | '150px'
  | 'high-res'
  | 'optimized'
  | 'raw'
  | 'svg';

export interface IconPathOptions {
  absolute?: boolean;
}

export declare const iconSizes: readonly IconSize[];
export declare const iconNames: readonly string[];
export declare const icons: Readonly<
  Record<string, Readonly<Partial<Record<IconSize, string>>>>
>;

export declare function hasIcon(name: string, size?: IconSize): boolean;
export declare function getIconPath(
  name: string,
  size?: IconSize,
  options?: IconPathOptions
): string;

export type FontFormat = 'ttf' | 'woff' | 'woff2';

export interface FontPathOptions {
  absolute?: boolean;
}

/**
 * Unicode codepoint (integer) for each icon name in the bundled font.
 * Empty object until `npm run build:font` has been run.
 */
export declare const codepoints: Readonly<Record<string, number>>;

export declare const fontFormats: readonly FontFormat[];

export declare function getFontPath(
  format?: FontFormat,
  options?: FontPathOptions
): string;

export declare function getCodepoint(name: string): number | null;
