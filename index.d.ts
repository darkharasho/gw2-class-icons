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

export type EffectFormat = 'svg' | 'png';

export type BoonName =
  | 'aegis' | 'alacrity' | 'fury' | 'might' | 'protection' | 'quickness'
  | 'regeneration' | 'resistance' | 'resolution' | 'stability' | 'swiftness' | 'vigor';

export type ConditionName =
  | 'bleeding' | 'blind' | 'burning' | 'chilled' | 'confusion' | 'crippled' | 'fear'
  | 'immobile' | 'poison' | 'slow' | 'taunt' | 'torment' | 'vulnerability' | 'weakness';

export declare const effectFormats: readonly EffectFormat[];

export declare const boonNames: readonly BoonName[];
export declare const boons: Readonly<Record<BoonName, Readonly<Partial<Record<EffectFormat, string>>>>>;
/** Names are case-insensitive. */
export declare function hasBoon(name: string, format?: EffectFormat): boolean;
/** Defaults to SVG. Names are case-insensitive. Throws for unknown names. */
export declare function getBoonPath(name: string, format?: EffectFormat, options?: IconPathOptions): string;

export declare const conditionNames: readonly ConditionName[];
export declare const conditions: Readonly<Record<ConditionName, Readonly<Partial<Record<EffectFormat, string>>>>>;
/** Names are case-insensitive. */
export declare function hasCondition(name: string, format?: EffectFormat): boolean;
/** Defaults to SVG. Names are case-insensitive. Throws for unknown names. */
export declare function getConditionPath(name: string, format?: EffectFormat, options?: IconPathOptions): string;
