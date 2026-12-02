// @aliens-syndicate/utilities: the utility names of Aliens .style files. Aliens reads plain CSS declarations by default;
// a project that installs this package and declares it in .config (utilities: from: @aliens-syndicate/utilities) can also
// write lines that list utilities with the same names as Tailwind CSS v4, such as "flex items-center gap-4
// md:flex-row hover:bg-brand". The scales, the color palette and the variants follow the Tailwind defaults (Tailwind
// CSS is MIT licensed, © Tailwind Labs, Inc.). Colors declared as --color-<name> in the global styles become utilities
// too, like bg-surface or text-muted.

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const palette = {
  red: ['97.1% 0.013 17.38', '93.6% 0.032 17.717', '88.5% 0.062 18.334', '80.8% 0.114 19.571', '70.4% 0.191 22.216', '63.7% 0.237 25.331', '57.7% 0.245 27.325', '50.5% 0.213 27.518', '44.4% 0.177 26.899', '39.6% 0.141 25.723', '25.8% 0.092 26.042'],
  orange: ['98% 0.016 73.684', '95.4% 0.038 75.164', '90.1% 0.076 70.697', '83.7% 0.128 66.29', '75% 0.183 55.934', '70.5% 0.213 47.604', '64.6% 0.222 41.116', '55.3% 0.195 38.402', '47% 0.157 37.304', '40.8% 0.123 38.172', '26.6% 0.079 36.259'],
  amber: ['98.7% 0.022 95.277', '96.2% 0.059 95.617', '92.4% 0.12 95.746', '87.9% 0.169 91.605', '82.8% 0.189 84.429', '76.9% 0.188 70.08', '66.6% 0.179 58.318', '55.5% 0.163 48.998', '47.3% 0.137 46.201', '41.4% 0.112 45.904', '27.9% 0.077 45.635'],
  yellow: ['98.7% 0.026 102.212', '97.3% 0.071 103.193', '94.5% 0.129 101.54', '90.5% 0.182 98.111', '85.2% 0.199 91.936', '79.5% 0.184 86.047', '68.1% 0.162 75.834', '55.4% 0.135 66.442', '47.6% 0.114 61.907', '42.1% 0.095 57.708', '28.6% 0.066 53.813'],
  lime: ['98.6% 0.031 120.757', '96.7% 0.067 122.328', '93.8% 0.127 124.321', '89.7% 0.196 126.665', '84.1% 0.238 128.85', '76.8% 0.233 130.85', '64.8% 0.2 131.684', '53.2% 0.157 131.589', '45.3% 0.124 130.933', '40.5% 0.101 131.063', '27.4% 0.072 132.109'],
  green: ['98.2% 0.018 155.826', '96.2% 0.044 156.743', '92.5% 0.084 155.995', '87.1% 0.15 154.449', '79.2% 0.209 151.711', '72.3% 0.219 149.579', '62.7% 0.194 149.214', '52.7% 0.154 150.069', '44.8% 0.119 151.328', '39.3% 0.095 152.535', '26.6% 0.065 152.934'],
  emerald: ['97.9% 0.021 166.113', '95% 0.052 163.051', '90.5% 0.093 164.15', '84.5% 0.143 164.978', '76.5% 0.177 163.223', '69.6% 0.17 162.48', '59.6% 0.145 163.225', '50.8% 0.118 165.612', '43.2% 0.095 166.913', '37.8% 0.077 168.94', '26.2% 0.051 172.552'],
  teal: ['98.4% 0.014 180.72', '95.3% 0.051 180.801', '91% 0.096 180.426', '85.5% 0.138 181.071', '77.7% 0.152 181.912', '70.4% 0.14 182.503', '60% 0.118 184.704', '51.1% 0.096 186.391', '43.7% 0.078 188.216', '38.6% 0.063 188.416', '27.7% 0.046 192.524'],
  cyan: ['98.4% 0.019 200.873', '95.6% 0.045 203.388', '91.7% 0.08 205.041', '86.5% 0.127 207.078', '78.9% 0.154 211.53', '71.5% 0.143 215.221', '60.9% 0.126 221.723', '52% 0.105 223.128', '45% 0.085 224.283', '39.8% 0.07 227.392', '30.2% 0.056 229.695'],
  sky: ['97.7% 0.013 236.62', '95.1% 0.026 236.824', '90.1% 0.058 230.902', '82.8% 0.111 230.318', '74.6% 0.16 232.661', '68.5% 0.169 237.323', '58.8% 0.158 241.966', '50% 0.134 242.749', '44.3% 0.11 240.79', '39.1% 0.09 240.876', '29.3% 0.066 243.157'],
  blue: ['97% 0.014 254.604', '93.2% 0.032 255.585', '88.2% 0.059 254.128', '80.9% 0.105 251.813', '70.7% 0.165 254.624', '62.3% 0.214 259.815', '54.6% 0.245 262.881', '48.8% 0.243 264.376', '42.4% 0.199 265.638', '37.9% 0.146 265.522', '28.2% 0.091 267.935'],
  indigo: ['96.2% 0.018 272.314', '93% 0.034 272.788', '87% 0.065 274.039', '78.5% 0.115 274.713', '67.3% 0.182 276.935', '58.5% 0.233 277.117', '51.1% 0.262 276.966', '45.7% 0.24 277.023', '39.8% 0.195 277.366', '35.9% 0.144 278.697', '25.7% 0.09 281.288'],
  violet: ['96.9% 0.016 293.756', '94.3% 0.029 294.588', '89.4% 0.057 293.283', '81.1% 0.111 293.571', '70.2% 0.183 293.541', '60.6% 0.25 292.717', '54.1% 0.281 293.009', '49.1% 0.27 292.581', '43.2% 0.232 292.759', '38% 0.189 293.745', '28.3% 0.141 291.089'],
  purple: ['97.7% 0.014 308.299', '94.6% 0.033 307.174', '90.2% 0.063 306.703', '82.7% 0.119 306.383', '71.4% 0.203 305.504', '62.7% 0.265 303.9', '55.8% 0.288 302.321', '49.6% 0.265 301.924', '43.8% 0.218 303.724', '38.1% 0.176 304.987', '29.1% 0.149 302.717'],
  fuchsia: ['97.7% 0.017 320.058', '95.2% 0.037 318.852', '90.3% 0.076 319.62', '83.3% 0.145 321.434', '74% 0.238 322.16', '66.7% 0.295 322.15', '59.1% 0.293 322.896', '51.8% 0.253 323.949', '45.2% 0.211 324.591', '40.1% 0.17 325.612', '29.3% 0.136 325.661'],
  pink: ['97.1% 0.014 343.198', '94.8% 0.028 342.258', '89.9% 0.061 343.231', '82.3% 0.12 346.018', '71.8% 0.202 349.761', '65.6% 0.241 354.308', '59.2% 0.249 0.584', '52.5% 0.223 3.958', '45.9% 0.187 3.815', '40.8% 0.153 2.432', '28.4% 0.109 3.907'],
  rose: ['96.9% 0.015 12.422', '94.1% 0.03 12.58', '89.2% 0.058 10.001', '81% 0.117 11.638', '71.2% 0.194 13.428', '64.5% 0.246 16.439', '58.6% 0.253 17.585', '51.4% 0.222 16.935', '45.5% 0.188 13.697', '41% 0.159 10.272', '27.1% 0.105 12.094'],
  slate: ['98.4% 0.003 247.858', '96.8% 0.007 247.896', '92.9% 0.013 255.508', '86.9% 0.022 252.894', '70.4% 0.04 256.788', '55.4% 0.046 257.417', '44.6% 0.043 257.281', '37.2% 0.044 257.287', '27.9% 0.041 260.031', '20.8% 0.042 265.755', '12.9% 0.042 264.695'],
  gray: ['98.5% 0.002 247.839', '96.7% 0.003 264.542', '92.8% 0.006 264.531', '87.2% 0.01 258.338', '70.7% 0.022 261.325', '55.1% 0.027 264.364', '44.6% 0.03 256.802', '37.3% 0.034 259.733', '27.8% 0.033 256.848', '21% 0.034 264.665', '13% 0.028 261.692'],
  zinc: ['98.5% 0 none', '96.7% 0.001 286.375', '92% 0.004 286.32', '87.1% 0.006 286.286', '70.5% 0.015 286.067', '55.2% 0.016 285.938', '44.2% 0.017 285.786', '37% 0.013 285.805', '27.4% 0.006 286.033', '21% 0.006 285.885', '14.1% 0.005 285.823'],
  neutral: ['98.5% 0 none', '97% 0 none', '92.2% 0 none', '87% 0 none', '70.8% 0 none', '55.6% 0 none', '43.9% 0 none', '37.1% 0 none', '26.9% 0 none', '20.5% 0 none', '14.5% 0 none'],
  stone: ['98.5% 0.001 106.423', '97% 0.001 106.424', '92.3% 0.003 48.717', '86.9% 0.005 56.366', '70.9% 0.01 56.259', '55.3% 0.013 58.071', '44.4% 0.011 73.639', '37.4% 0.01 67.558', '26.8% 0.007 34.298', '21.6% 0.006 56.043', '14.7% 0.004 49.25'],
  mauve: ['98.5% 0 none', '96% 0.003 325.6', '92.2% 0.005 325.62', '86.5% 0.012 325.68', '71.1% 0.019 323.02', '54.2% 0.034 322.5', '43.5% 0.029 321.78', '36.4% 0.029 323.89', '26.3% 0.024 320.12', '21.2% 0.019 322.12', '14.5% 0.008 326'],
  olive: ['98.8% 0.003 106.5', '96.6% 0.005 106.5', '93% 0.007 106.5', '88% 0.011 106.6', '73.7% 0.021 106.9', '58% 0.031 107.3', '46.6% 0.025 107.3', '39.4% 0.023 107.4', '28.6% 0.016 107.4', '22.8% 0.013 107.4', '15.3% 0.006 107.1'],
  mist: ['98.7% 0.002 197.1', '96.3% 0.002 197.1', '92.5% 0.005 214.3', '87.2% 0.007 219.6', '72.3% 0.014 214.4', '56% 0.021 213.5', '45% 0.017 213.2', '37.8% 0.015 216', '27.5% 0.011 216.9', '21.8% 0.008 223.9', '14.8% 0.004 228.8'],
  taupe: ['98.6% 0.002 67.8', '96% 0.002 17.2', '92.2% 0.005 34.3', '86.8% 0.007 39.5', '71.4% 0.014 41.2', '54.7% 0.021 43.1', '43.8% 0.017 39.3', '36.7% 0.016 35.7', '26.8% 0.011 36.5', '21.4% 0.009 43.1', '14.7% 0.004 49.3']
};

export const breakpoints = { sm: '40rem', md: '48rem', lg: '64rem', xl: '80rem', '2xl': '96rem' };
const containers = {
  '3xs': '16rem', '2xs': '18rem', xs: '20rem', sm: '24rem', md: '28rem', lg: '32rem', xl: '36rem', '2xl': '42rem',
  '3xl': '48rem', '4xl': '56rem', '5xl': '64rem', '6xl': '72rem', '7xl': '80rem'
};
const textSizes = {
  xs: ['0.75rem', 'calc(1 / 0.75)'], sm: ['0.875rem', 'calc(1.25 / 0.875)'], base: ['1rem', '1.5'],
  lg: ['1.125rem', 'calc(1.75 / 1.125)'], xl: ['1.25rem', 'calc(1.75 / 1.25)'], '2xl': ['1.5rem', 'calc(2 / 1.5)'],
  '3xl': ['1.875rem', 'calc(2.25 / 1.875)'], '4xl': ['2.25rem', 'calc(2.5 / 2.25)'], '5xl': ['3rem', '1'],
  '6xl': ['3.75rem', '1'], '7xl': ['4.5rem', '1'], '8xl': ['6rem', '1'], '9xl': ['8rem', '1']
};
const weights = {
  thin: 100, extralight: 200, light: 300, normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900
};
const fonts = {
  sans: 'var(--font-sans, ui-sans-serif, system-ui, sans-serif)',
  serif: 'var(--font-serif, ui-serif, Georgia, Cambria, "Times New Roman", Times, serif)',
  mono: 'var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace)'
};
const tracking = { tighter: '-0.05em', tight: '-0.025em', normal: '0em', wide: '0.025em', wider: '0.05em', widest: '0.1em' };
const leading = { none: '1', tight: '1.25', snug: '1.375', normal: '1.5', relaxed: '1.625', loose: '2' };
const radii = {
  none: '0', xs: '0.125rem', sm: '0.25rem', md: '0.375rem', lg: '0.5rem', xl: '0.75rem', '2xl': '1rem', '3xl': '1.5rem',
  '4xl': '2rem', full: '9999px'
};
const shadow = color => ({
  '2xs': `0 1px ${color('0.05')}`,
  xs: `0 1px 2px 0 ${color('0.05')}`,
  sm: `0 1px 3px 0 ${color('0.1')}, 0 1px 2px -1px ${color('0.1')}`,
  md: `0 4px 6px -1px ${color('0.1')}, 0 2px 4px -2px ${color('0.1')}`,
  lg: `0 10px 15px -3px ${color('0.1')}, 0 4px 6px -4px ${color('0.1')}`,
  xl: `0 20px 25px -5px ${color('0.1')}, 0 8px 10px -6px ${color('0.1')}`,
  '2xl': `0 25px 50px -12px ${color('0.25')}`
});
const shadows = shadow(alpha => `var(--tw-shadow-color, rgb(0 0 0 / ${alpha}))`);
const dropShadows = {
  xs: '0 1px 1px rgb(0 0 0 / 0.05)', sm: '0 1px 2px rgb(0 0 0 / 0.15)', md: '0 3px 3px rgb(0 0 0 / 0.12)',
  lg: '0 4px 4px rgb(0 0 0 / 0.15)', xl: '0 9px 7px rgb(0 0 0 / 0.1)', '2xl': '0 25px 25px rgb(0 0 0 / 0.15)'
};
const blurs = { xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '24px', '2xl': '40px', '3xl': '64px' };
const eases = {
  linear: 'linear', in: 'cubic-bezier(0.4, 0, 1, 1)', out: 'cubic-bezier(0, 0, 0.2, 1)',
  'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)', initial: 'initial'
};
const defaultEase = 'cubic-bezier(0.4, 0, 0.2, 1)';
const animations = {
  spin: ['spin 1s linear infinite', '@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}'],
  ping: ['ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
    '@keyframes ping {\n  75%, 100% {\n    transform: scale(2);\n    opacity: 0;\n  }\n}'],
  pulse: ['pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite', '@keyframes pulse {\n  50% {\n    opacity: 0.5;\n  }\n}'],
  bounce: ['bounce 1s infinite', '@keyframes bounce {\n  0%, 100% {\n    transform: translateY(-25%);\n' +
    '    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n  }\n  50% {\n    transform: none;\n' +
    '    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n}']
};
const filterValue = 'var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) ' +
  'var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)';
const backdropValue = 'var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) ' +
  'var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) ' +
  'var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)';
const shadowValue = 'var(--tw-ring-shadow), var(--tw-shadow)';
const colorTransition = 'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, ' +
  '--tw-gradient-from, --tw-gradient-via, --tw-gradient-to';
// Custom properties that must not reach the children, as Tailwind registers them.
const registered = {
  '--tw-shadow': '0 0 #0000', '--tw-ring-shadow': '0 0 #0000', '--tw-border-style': 'solid',
  '--tw-outline-style': 'solid', '--tw-translate-x': '0', '--tw-translate-y': '0', '--tw-scale-x': '1',
  '--tw-scale-y': '1', '--tw-content': '""'
};
for (const name of ['blur', 'brightness', 'contrast', 'grayscale', 'hue-rotate', 'invert', 'saturate', 'sepia',
  'drop-shadow']) registered[`--tw-${name}`] = null;
for (const name of ['blur', 'brightness', 'contrast', 'grayscale', 'hue-rotate', 'invert', 'opacity', 'saturate',
  'sepia']) registered[`--tw-backdrop-${name}`] = null;
for (const name of ['skew-x', 'skew-y', 'gradient-from', 'gradient-via-stop', 'gradient-to', 'shadow-color',
  'ring-color', 'duration', 'ease', 'scroll-snap-strictness']) registered[`--tw-${name}`] = null;

// Values ------------------------------------------------------------------------------------------------------------

const isNumber = value => /^\d+(?:\.\d+)?$/.test(value);
const isInteger = value => /^\d+$/.test(value);
const trim = number => String(Number(number.toFixed(4)));
const rem = steps => steps === 0 ? '0' : `${trim(steps * 0.25)}rem`;
function spacing(value) {
  if (value === 'px') return '1px';
  if (isNumber(value) && Number(value) * 4 % 1 === 0) return rem(Number(value));
  return null;
}
function fraction(value) {
  const match = /^(\d+)\/(\d+)$/.exec(value);
  if (!match || Number(match[2]) === 0) return null;
  return `${trim(Number(match[1]) / Number(match[2]) * 100)}%`;
}
const hints = new Set(['length', 'color', 'number', 'percentage', 'url', 'image', 'position', 'family-name',
  'weight', 'size', 'angle', 'line-width', 'bg-size', 'any']);
// [value] is an arbitrary value: "_" stands for a space and "\_" for an underscore. (--name) reads a custom property.
function decode(raw) {
  return raw.replace(/\\_|_/g, match => match === '_' ? ' ' : '_');
}
function anyValue(value) {
  let match = /^\[(.+)\]$/.exec(value);
  if (match) {
    const typed = /^([a-z-]+):(.+)$/.exec(match[1]);
    if (typed && hints.has(typed[1])) return { hint: typed[1], value: decode(typed[2]), arbitrary: true };
    return { hint: null, value: decode(match[1]), arbitrary: true };
  }
  match = /^\((?:([a-z-]+):)?(--[\w-]+)\)$/.exec(value);
  if (match && (!match[1] || hints.has(match[1]))) return { hint: match[1] ?? null, value: `var(${match[2]})`, arbitrary: false };
  return null;
}
const colorFunction = /^(?:#[\da-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark)\()/i;
const colorWords = new Set(['transparent', 'currentcolor', 'inherit', 'black', 'white', 'red', 'green', 'blue', 'gray',
  'grey', 'orange', 'yellow', 'purple', 'pink', 'brown', 'cyan', 'magenta']);
function kindOf(value) {
  if (colorFunction.test(value) || colorWords.has(value.toLowerCase())) return 'color';
  if (/^var\(/.test(value)) return 'any';
  if (/^(?:url\(|(?:repeating-)?(?:linear|radial|conic)-gradient\(|image-set\()/.test(value)) return 'image';
  if (/^-?(?:\d*\.)?\d+$/.test(value)) return 'number';
  if (/^-?(?:\d*\.)?\d+(?:px|r?em|%|ch|ex|lh|vh|vw|vmin|vmax|[sdl]v[hw]|cq[whib]|pt|cm|mm|in)$/.test(value) ||
      /^(?:calc|clamp|min|max)\(/.test(value)) return 'length';
  return 'other';
}
function splitModifier(value) {
  let depth = 0;
  for (let index = value.length - 1; index >= 0; index--) {
    const character = value[index];
    if (character === ']' || character === ')') depth++;
    else if (character === '[' || character === '(') depth--;
    else if (character === '/' && depth === 0) return [value.slice(0, index), value.slice(index + 1)];
  }
  return [value, null];
}
function alpha(modifier) {
  if (isNumber(modifier)) return `${modifier}%`;
  const custom = anyValue(modifier);
  if (!custom) return null;
  return isNumber(custom.value) && Number(custom.value) <= 1 ? `${trim(Number(custom.value) * 100)}%` : custom.value;
}
const negate = value => /^\d/.test(value) ? (value === '0' ? '0' : `-${value}`) : `calc(${value} * -1)`;

// Catalog -----------------------------------------------------------------------------------------------------------

export const groups = [];
const staticUtilities = new Map();
const functionalUtilities = new Map();
let currentSection;
function group(id) {
  groups.push({ id, sections: [] });
}
function section(id, title, examples = []) {
  currentSection = { id, title, statics: [], examples };
  groups.at(-1).sections.push(currentSection);
}
const declarationsOf = css => css.split(/;\s*/).filter(Boolean).map(entry => {
  const colon = entry.indexOf(':');
  return [entry.slice(0, colon).trim(), entry.slice(colon + 1).trim()];
});
function statics(map) {
  for (const [name, css] of Object.entries(map)) {
    staticUtilities.set(name, typeof css === 'string' ? { declarations: declarationsOf(css) } : css);
    currentSection.statics.push(name);
  }
}
function functional(root, handler, { negative = false } = {}) {
  functionalUtilities.set(root, { handler, negative });
}
const keyed = (prefix, values, property) => Object.fromEntries(values.map(value => [`${prefix}${value}`, `${property}: ${value}`]));

// A scale value: spacing steps, fractions, keywords and arbitrary values.
function scale(value, { keywords = {}, steps = true, fractions = false, sizes = null } = {}) {
  if (Object.hasOwn(keywords, value)) return keywords[value];
  if (sizes && Object.hasOwn(sizes, value)) return sizes[value];
  if (steps) {
    const step = spacing(value);
    if (step) return step;
  }
  if (fractions) {
    const share = fraction(value);
    if (share) return share;
  }
  return anyValue(value)?.value ?? null;
}
const properties = (...names) => resolved => resolved === null ? null : names.map(name => [name, resolved]);

let themeColors = new Set();
function color(raw) {
  const [value, modifier] = splitModifier(raw);
  let resolved = null;
  const custom = anyValue(value);
  if (custom) {
    if (custom.hint && custom.hint !== 'color') return null;
    if (custom.arbitrary && !custom.hint && !['color', 'any'].includes(kindOf(custom.value))) return null;
    resolved = custom.value;
  } else if (value === 'current') resolved = 'currentColor';
  else if (value === 'inherit' || value === 'transparent') resolved = value;
  else if (value === 'black') resolved = '#000';
  else if (value === 'white') resolved = '#fff';
  else if (themeColors.has(value)) resolved = `var(--color-${value})`;
  else {
    const match = /^([a-z]+)-(\d+)$/.exec(value);
    const index = match && palette[match[1]] ? shades.indexOf(Number(match[2])) : -1;
    if (index >= 0) resolved = `oklch(${palette[match[1]][index]})`;
  }
  if (resolved === null) return null;
  if (modifier === null) return resolved;
  const amount = alpha(modifier);
  return amount && `color-mix(in oklab, ${resolved} ${amount}, transparent)`;
}
// For roots shared by colors and other values (text, bg, border...), a custom property means a color unless a hint
// names another type, as in text-(length:--size).
function colorOr(value, other) {
  const resolved = color(value);
  if (resolved !== null) return resolved;
  return other();
}

const sides = {
  '': [''], x: ['-inline'], y: ['-block'], s: ['-inline-start'], e: ['-inline-end'], t: ['-top'], r: ['-right'],
  b: ['-bottom'], l: ['-left']
};
const spacingKeywords = { auto: 'auto' };
const sizeKeywords = {
  auto: 'auto', full: '100%', min: 'min-content', max: 'max-content', fit: 'fit-content'
};

// Layout
group('layout');
section('aspect-ratio', 'Aspect Ratio', ['aspect-3/2', 'aspect-[4/3]', 'aspect-(--ratio)']);
statics({ 'aspect-auto': 'aspect-ratio: auto', 'aspect-square': 'aspect-ratio: 1 / 1', 'aspect-video': 'aspect-ratio: 16 / 9' });
functional('aspect', value => {
  const match = /^(\d+)\/(\d+)$/.exec(value);
  return [['aspect-ratio', match ? `${match[1]} / ${match[2]}` : anyValue(value)?.value ?? null]];
});
section('columns', 'Columns', ['columns-2', 'columns-3', 'columns-sm', 'columns-[18rem]']);
statics({ 'columns-auto': 'columns: auto' });
functional('columns', value => [['columns', isInteger(value) ? value : containers[value] ?? anyValue(value)?.value ?? null]]);
section('box-sizing', 'Box Sizing');
statics({ 'box-border': 'box-sizing: border-box', 'box-content': 'box-sizing: content-box' });
section('display', 'Display');
statics({
  ...keyed('', ['block', 'inline-block', 'inline', 'flex', 'inline-flex', 'table', 'inline-table', 'table-caption',
    'table-cell', 'table-column', 'table-column-group', 'table-footer-group', 'table-header-group', 'table-row-group',
    'table-row', 'flow-root', 'grid', 'inline-grid', 'contents', 'list-item'], 'display'),
  hidden: 'display: none'
});
section('float', 'Float');
statics({
  'float-right': 'float: right', 'float-left': 'float: left', 'float-start': 'float: inline-start',
  'float-end': 'float: inline-end', 'float-none': 'float: none'
});
section('clear', 'Clear');
statics({
  'clear-left': 'clear: left', 'clear-right': 'clear: right', 'clear-both': 'clear: both',
  'clear-start': 'clear: inline-start', 'clear-end': 'clear: inline-end', 'clear-none': 'clear: none'
});
section('isolation', 'Isolation');
statics({ isolate: 'isolation: isolate', 'isolation-auto': 'isolation: auto' });
section('object-fit', 'Object Fit');
statics(keyed('object-', ['contain', 'cover', 'fill', 'none', 'scale-down'], 'object-fit'));
section('object-position', 'Object Position', ['object-[25%_75%]']);
statics(Object.fromEntries(['top-left', 'top', 'top-right', 'left', 'center', 'right', 'bottom-left', 'bottom',
  'bottom-right'].map(place => [`object-${place}`, `object-position: ${place.replace('-', ' ')}`])));
functional('object', value => [['object-position', anyValue(value)?.value ?? null]]);
section('overflow', 'Overflow');
statics(Object.fromEntries(['', '-x', '-y'].flatMap(axis => ['auto', 'hidden', 'clip', 'visible', 'scroll']
  .map(value => [`overflow${axis}-${value}`, `overflow${axis}: ${value}`]))));
section('overscroll-behavior', 'Overscroll Behavior');
statics(Object.fromEntries(['', '-x', '-y'].flatMap(axis => ['auto', 'contain', 'none']
  .map(value => [`overscroll${axis}-${value}`, `overscroll-behavior${axis}: ${value}`]))));
section('position', 'Position');
statics(keyed('', ['static', 'fixed', 'absolute', 'relative', 'sticky'], 'position'));
section('inset', 'Top / Right / Bottom / Left', ['inset-0', 'inset-x-0', 'top-0', 'top-4', '-top-2', 'left-1/2',
  'right-full', 'bottom-auto', 'start-0', 'top-[3px]', 'top-(--offset)']);
for (const [root, names] of Object.entries({
  inset: ['inset'], 'inset-x': ['inset-inline'], 'inset-y': ['inset-block'], start: ['inset-inline-start'],
  end: ['inset-inline-end'], top: ['top'], right: ['right'], bottom: ['bottom'], left: ['left']
})) {
  functional(root, value => properties(...names)(scale(value, { keywords: { auto: 'auto', full: '100%' }, fractions: true })),
    { negative: true });
}
section('visibility', 'Visibility');
statics({ visible: 'visibility: visible', invisible: 'visibility: hidden', collapse: 'visibility: collapse' });
section('z-index', 'Z-Index', ['z-0', 'z-10', 'z-50', '-z-1', 'z-[100]']);
statics({ 'z-auto': 'z-index: auto' });
functional('z', value => [['z-index', isInteger(value) ? value : anyValue(value)?.value ?? null]], { negative: true });

// Flexbox and grid
group('flexbox-grid');
section('flex-basis', 'Flex Basis', ['basis-64', 'basis-1/2', 'basis-full', 'basis-xs', 'basis-[30%]']);
functional('basis', value => [['flex-basis', scale(value, { keywords: { auto: 'auto', full: '100%' }, fractions: true, sizes: containers })]]);
section('flex-direction', 'Flex Direction');
statics({
  'flex-row': 'flex-direction: row', 'flex-row-reverse': 'flex-direction: row-reverse',
  'flex-col': 'flex-direction: column', 'flex-col-reverse': 'flex-direction: column-reverse'
});
section('flex-wrap', 'Flex Wrap');
statics({ 'flex-wrap': 'flex-wrap: wrap', 'flex-wrap-reverse': 'flex-wrap: wrap-reverse', 'flex-nowrap': 'flex-wrap: nowrap' });
section('flex', 'Flex', ['flex-1', 'flex-2', 'flex-[1_1_200px]']);
statics({ 'flex-auto': 'flex: 1 1 auto', 'flex-initial': 'flex: 0 1 auto', 'flex-none': 'flex: none' });
functional('flex', value => [['flex', isInteger(value) ? value : fraction(value) ?? anyValue(value)?.value ?? null]]);
section('flex-grow', 'Flex Grow', ['grow-3', 'grow-[2]']);
statics({ grow: 'flex-grow: 1' });
functional('grow', value => [['flex-grow', isInteger(value) ? value : anyValue(value)?.value ?? null]]);
section('flex-shrink', 'Flex Shrink', ['shrink-0', 'shrink-[2]']);
statics({ shrink: 'flex-shrink: 1' });
functional('shrink', value => [['flex-shrink', isInteger(value) ? value : anyValue(value)?.value ?? null]]);
section('order', 'Order', ['order-1', 'order-2', '-order-1', 'order-[13]']);
statics({ 'order-first': 'order: -9999', 'order-last': 'order: 9999', 'order-none': 'order: 0' });
functional('order', value => [['order', isInteger(value) ? value : anyValue(value)?.value ?? null]], { negative: true });
section('grid-template-columns', 'Grid Template Columns', ['grid-cols-1', 'grid-cols-2', 'grid-cols-3', 'grid-cols-12',
  'grid-cols-[1fr]', 'grid-cols-[200px_minmax(0,1fr)]', 'grid-cols-(--columns)']);
statics({ 'grid-cols-none': 'grid-template-columns: none', 'grid-cols-subgrid': 'grid-template-columns: subgrid' });
functional('grid-cols', value => [['grid-template-columns', isInteger(value) ? `repeat(${value}, minmax(0, 1fr))` : anyValue(value)?.value ?? null]]);
section('grid-column', 'Grid Column', ['col-span-2', 'col-start-2', 'col-end-3', '-col-start-1', 'col-[1/-1]']);
statics({ 'col-auto': 'grid-column: auto', 'col-span-full': 'grid-column: 1 / -1' });
functional('col-span', value => [['grid-column', isInteger(value) ? `span ${value} / span ${value}` : anyValue(value)?.value ?? null]]);
functional('col-start', value => [['grid-column-start', isInteger(value) ? value : anyValue(value)?.value ?? null]], { negative: true });
functional('col-end', value => [['grid-column-end', isInteger(value) ? value : anyValue(value)?.value ?? null]], { negative: true });
functional('col', value => [['grid-column', isInteger(value) ? value : anyValue(value)?.value ?? null]], { negative: true });
section('grid-template-rows', 'Grid Template Rows', ['grid-rows-2', 'grid-rows-[auto_1fr_auto]']);
statics({ 'grid-rows-none': 'grid-template-rows: none', 'grid-rows-subgrid': 'grid-template-rows: subgrid' });
functional('grid-rows', value => [['grid-template-rows', isInteger(value) ? `repeat(${value}, minmax(0, 1fr))` : anyValue(value)?.value ?? null]]);
section('grid-row', 'Grid Row', ['row-span-2', 'row-start-1', 'row-end-3', 'row-[span_2/span_2]']);
statics({ 'row-auto': 'grid-row: auto', 'row-span-full': 'grid-row: 1 / -1' });
functional('row-span', value => [['grid-row', isInteger(value) ? `span ${value} / span ${value}` : anyValue(value)?.value ?? null]]);
functional('row-start', value => [['grid-row-start', isInteger(value) ? value : anyValue(value)?.value ?? null]], { negative: true });
functional('row-end', value => [['grid-row-end', isInteger(value) ? value : anyValue(value)?.value ?? null]], { negative: true });
functional('row', value => [['grid-row', isInteger(value) ? value : anyValue(value)?.value ?? null]], { negative: true });
section('grid-auto-flow', 'Grid Auto Flow');
statics({
  'grid-flow-row': 'grid-auto-flow: row', 'grid-flow-col': 'grid-auto-flow: column', 'grid-flow-dense': 'grid-auto-flow: dense',
  'grid-flow-row-dense': 'grid-auto-flow: row dense', 'grid-flow-col-dense': 'grid-auto-flow: column dense'
});
section('grid-auto-columns', 'Grid Auto Columns', ['auto-cols-[minmax(0,2fr)]']);
statics({
  'auto-cols-auto': 'grid-auto-columns: auto', 'auto-cols-min': 'grid-auto-columns: min-content',
  'auto-cols-max': 'grid-auto-columns: max-content', 'auto-cols-fr': 'grid-auto-columns: minmax(0, 1fr)'
});
functional('auto-cols', value => [['grid-auto-columns', anyValue(value)?.value ?? null]]);
section('grid-auto-rows', 'Grid Auto Rows', ['auto-rows-[minmax(0,2fr)]']);
statics({
  'auto-rows-auto': 'grid-auto-rows: auto', 'auto-rows-min': 'grid-auto-rows: min-content',
  'auto-rows-max': 'grid-auto-rows: max-content', 'auto-rows-fr': 'grid-auto-rows: minmax(0, 1fr)'
});
functional('auto-rows', value => [['grid-auto-rows', anyValue(value)?.value ?? null]]);
section('gap', 'Gap', ['gap-0', 'gap-px', 'gap-2', 'gap-4', 'gap-x-6', 'gap-y-1.5', 'gap-[18px]', 'gap-(--space-4)']);
functional('gap', value => properties('gap')(scale(value)));
functional('gap-x', value => properties('column-gap')(scale(value)));
functional('gap-y', value => properties('row-gap')(scale(value)));
section('justify-content', 'Justify Content');
statics({
  'justify-start': 'justify-content: flex-start', 'justify-end': 'justify-content: flex-end',
  'justify-center': 'justify-content: center', 'justify-between': 'justify-content: space-between',
  'justify-around': 'justify-content: space-around', 'justify-evenly': 'justify-content: space-evenly',
  'justify-stretch': 'justify-content: stretch', 'justify-baseline': 'justify-content: baseline',
  'justify-normal': 'justify-content: normal'
});
section('justify-items', 'Justify Items');
statics(keyed('justify-items-', ['start', 'end', 'center', 'stretch', 'normal'], 'justify-items'));
section('justify-self', 'Justify Self');
statics(keyed('justify-self-', ['auto', 'start', 'end', 'center', 'stretch'], 'justify-self'));
section('align-content', 'Align Content');
statics({
  'content-normal': 'align-content: normal', 'content-center': 'align-content: center',
  'content-start': 'align-content: flex-start', 'content-end': 'align-content: flex-end',
  'content-between': 'align-content: space-between', 'content-around': 'align-content: space-around',
  'content-evenly': 'align-content: space-evenly', 'content-baseline': 'align-content: baseline',
  'content-stretch': 'align-content: stretch'
});
section('align-items', 'Align Items');
statics({
  'items-start': 'align-items: flex-start', 'items-end': 'align-items: flex-end', 'items-center': 'align-items: center',
  'items-baseline': 'align-items: baseline', 'items-stretch': 'align-items: stretch'
});
section('align-self', 'Align Self');
statics({
  'self-auto': 'align-self: auto', 'self-start': 'align-self: flex-start', 'self-end': 'align-self: flex-end',
  'self-center': 'align-self: center', 'self-stretch': 'align-self: stretch', 'self-baseline': 'align-self: baseline'
});
section('place-content', 'Place Content');
statics({
  ...keyed('place-content-', ['center', 'start', 'end', 'baseline', 'stretch'], 'place-content'),
  'place-content-between': 'place-content: space-between', 'place-content-around': 'place-content: space-around',
  'place-content-evenly': 'place-content: space-evenly'
});
section('place-items', 'Place Items');
statics(keyed('place-items-', ['start', 'end', 'center', 'baseline', 'stretch'], 'place-items'));
section('place-self', 'Place Self');
statics(keyed('place-self-', ['auto', 'start', 'end', 'center', 'stretch'], 'place-self'));

// Spacing
group('spacing');
section('padding', 'Padding', ['p-0', 'p-px', 'p-4', 'px-2.5', 'py-1', 'pt-6', 'pr-3', 'pb-2', 'pl-7', 'ps-4', 'pe-4',
  'p-[13px]', 'px-[clamp(24px,4vw,64px)]', 'p-(--space-4)']);
for (const [side, [suffix]] of Object.entries(sides)) {
  functional(`p${side}`, value => properties(`padding${suffix}`)(scale(value)));
}
section('margin', 'Margin', ['m-0', 'm-4', 'mx-auto', 'my-2', 'mt-7', 'mr-1', 'mb-4', 'ml-auto', 'ms-2', 'me-2',
  '-mt-2', 'mt-[22px]', 'm-(--space-2)']);
for (const [side, [suffix]] of Object.entries(sides)) {
  functional(`m${side}`, value => properties(`margin${suffix}`)(scale(value, { keywords: spacingKeywords })), { negative: true });
}
section('space-between', 'Space Between', ['space-x-4', 'space-y-2', 'space-y-[18px]']);
functional('space-x', value => {
  const resolved = scale(value);
  return resolved && { child: ' > :not(:last-child)', declarations: [['margin-inline-end', resolved]] };
}, { negative: true });
functional('space-y', value => {
  const resolved = scale(value);
  return resolved && { child: ' > :not(:last-child)', declarations: [['margin-block-end', resolved]] };
}, { negative: true });

// Sizing
group('sizing');
const widthKeywords = { ...sizeKeywords, screen: '100vw', dvw: '100dvw', svw: '100svw', lvw: '100lvw' };
const heightKeywords = { ...sizeKeywords, screen: '100vh', dvh: '100dvh', svh: '100svh', lvh: '100lvh', lh: '1lh' };
section('width', 'Width', ['w-9', 'w-64', 'w-1/2', 'w-full', 'w-screen', 'w-auto', 'w-fit', 'w-md', 'w-[1240px]', 'w-(--width)']);
functional('w', value => properties('width')(scale(value, { keywords: widthKeywords, fractions: true, sizes: containers })));
section('min-width', 'Min-Width', ['min-w-0', 'min-w-40', 'min-w-full', 'min-w-[220px]']);
functional('min-w', value => properties('min-width')(scale(value, { keywords: widthKeywords, fractions: true, sizes: containers })));
section('max-width', 'Max-Width', ['max-w-none', 'max-w-full', 'max-w-prose', 'max-w-md', 'max-w-3xl', 'max-w-7xl',
  'max-w-1/2', 'max-w-[1240px]', 'max-w-[67ch]']);
functional('max-w', value => properties('max-width')(scale(value, {
  keywords: { ...widthKeywords, none: 'none', prose: '65ch' }, fractions: true, sizes: containers
})));
section('height', 'Height', ['h-9', 'h-64', 'h-1/2', 'h-full', 'h-screen', 'h-dvh', 'h-auto', 'h-[5rem]']);
functional('h', value => properties('height')(scale(value, { keywords: heightKeywords, fractions: true })));
section('min-height', 'Min-Height', ['min-h-0', 'min-h-16', 'min-h-full', 'min-h-screen', 'min-h-[64px]']);
functional('min-h', value => properties('min-height')(scale(value, { keywords: heightKeywords, fractions: true })));
section('max-height', 'Max-Height', ['max-h-none', 'max-h-96', 'max-h-full', 'max-h-screen', 'max-h-[30rem]']);
functional('max-h', value => properties('max-height')(scale(value, { keywords: { ...heightKeywords, none: 'none' }, fractions: true })));
section('size', 'Size', ['size-4', 'size-10', 'size-full', 'size-[18px]']);
functional('size', value => properties('width', 'height')(scale(value, { keywords: sizeKeywords, fractions: true })));

// Typography
group('typography');
section('font-family', 'Font Family', ['font-(--mono)', 'font-[Inter,sans-serif]']);
statics(Object.fromEntries(Object.entries(fonts).map(([name, value]) => [`font-${name}`, `font-family: ${value}`])));
section('font-size', 'Font Size', ['text-sm/6', 'text-lg/[1.3]', 'text-[0.875rem]', 'text-[clamp(1rem,2vw,1.18rem)]',
  'text-(length:--text-small)']);
statics(Object.fromEntries(Object.entries(textSizes).map(([name, [size, height]]) =>
  [`text-${name}`, `font-size: ${size}; line-height: var(--tw-leading, ${height})`])));
section('font-smoothing', 'Font Smoothing');
statics({
  antialiased: '-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale',
  'subpixel-antialiased': '-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto'
});
section('font-style', 'Font Style');
statics({ italic: 'font-style: italic', 'not-italic': 'font-style: normal' });
section('font-weight', 'Font Weight', ['font-[650]', 'font-(weight:--weight-bold)']);
statics(Object.fromEntries(Object.entries(weights).map(([name, weight]) => [`font-${name}`, `font-weight: ${weight}`])));
functional('font', value => {
  const custom = anyValue(value);
  if (!custom) return null;
  const weight = custom.hint === 'weight' || custom.hint === 'number' || (!custom.hint && custom.arbitrary && kindOf(custom.value) === 'number');
  return [[weight ? 'font-weight' : 'font-family', custom.value]];
});
section('font-variant-numeric', 'Font Variant Numeric');
statics({
  'normal-nums': 'font-variant-numeric: normal', ...keyed('', ['ordinal', 'slashed-zero', 'lining-nums', 'oldstyle-nums',
    'proportional-nums', 'tabular-nums', 'diagonal-fractions', 'stacked-fractions'], 'font-variant-numeric')
});
section('letter-spacing', 'Letter Spacing', ['tracking-[-0.045em]', '-tracking-[0.01em]']);
statics(Object.fromEntries(Object.entries(tracking).map(([name, value]) => [`tracking-${name}`, `letter-spacing: ${value}`])));
functional('tracking', value => [['letter-spacing', anyValue(value)?.value ?? null]], { negative: true });
section('line-clamp', 'Line Clamp', ['line-clamp-2', 'line-clamp-3']);
statics({ 'line-clamp-none': 'overflow: visible; display: block; -webkit-box-orient: horizontal; -webkit-line-clamp: unset' });
functional('line-clamp', value => {
  const lines = isInteger(value) ? value : anyValue(value)?.value;
  return lines ? [['overflow', 'hidden'], ['display', '-webkit-box'], ['-webkit-box-orient', 'vertical'], ['-webkit-line-clamp', lines]] : null;
});
section('line-height', 'Line Height', ['leading-6', 'leading-[1.08]', 'leading-(--line-body)']);
statics(Object.fromEntries(Object.entries(leading).map(([name, value]) => [`leading-${name}`, `--tw-leading: ${value}; line-height: ${value}`])));
functional('leading', value => {
  const resolved = scale(value);
  return resolved && [['--tw-leading', resolved], ['line-height', resolved]];
});
section('list-style', 'List Style', ['list-[square]']);
statics({
  'list-inside': 'list-style-position: inside', 'list-outside': 'list-style-position: outside',
  'list-disc': 'list-style-type: disc', 'list-decimal': 'list-style-type: decimal', 'list-none': 'list-style-type: none'
});
functional('list', value => [['list-style-type', anyValue(value)?.value ?? null]]);
section('text-align', 'Text Align');
statics(keyed('text-', ['left', 'center', 'right', 'justify', 'start', 'end'], 'text-align'));
section('color', 'Color', ['text-white', 'text-black', 'text-current', 'text-red-500', 'text-emerald-700', 'text-muted',
  'text-brand', 'text-brand/70', 'text-(--ink)', 'text-[#151515]']);
functional('text', value => {
  const resolved = colorOr(value, () => null);
  if (resolved !== null) return [['color', resolved]];
  const [size, modifier] = splitModifier(value);
  let declarations = null;
  if (Object.hasOwn(textSizes, size)) {
    declarations = [['font-size', textSizes[size][0]], ['line-height', `var(--tw-leading, ${textSizes[size][1]})`]];
  } else {
    const custom = anyValue(size);
    if (custom && (custom.hint === 'length' || custom.hint === 'size' || (custom.arbitrary && !custom.hint && ['length', 'any'].includes(kindOf(custom.value))))) {
      declarations = [['font-size', custom.value]];
    }
  }
  if (!declarations) return null;
  if (modifier !== null) {
    const height = Object.hasOwn(leading, modifier) ? leading[modifier] : scale(modifier, { steps: true });
    if (!height) return null;
    declarations = [...declarations.filter(([property]) => property !== 'line-height'), ['line-height', height]];
  }
  return declarations;
});
section('text-decoration-line', 'Text Decoration Line');
statics({
  underline: 'text-decoration-line: underline', overline: 'text-decoration-line: overline',
  'line-through': 'text-decoration-line: line-through', 'no-underline': 'text-decoration-line: none'
});
section('text-decoration-color', 'Text Decoration Color', ['decoration-sky-500', 'decoration-brand', 'decoration-(--accent)']);
section('text-decoration-style', 'Text Decoration Style');
statics(keyed('decoration-', ['solid', 'double', 'dotted', 'dashed', 'wavy'], 'text-decoration-style'));
section('text-decoration-thickness', 'Text Decoration Thickness', ['decoration-1', 'decoration-2', 'decoration-[3px]']);
statics({ 'decoration-auto': 'text-decoration-thickness: auto', 'decoration-from-font': 'text-decoration-thickness: from-font' });
functional('decoration', value => {
  const resolved = color(value);
  if (resolved !== null) return [['text-decoration-color', resolved]];
  return [['text-decoration-thickness', isInteger(value) ? `${value}px` : anyValue(value)?.value ?? null]];
});
section('text-underline-offset', 'Text Underline Offset', ['underline-offset-2', 'underline-offset-4', 'underline-offset-[3px]']);
statics({ 'underline-offset-auto': 'text-underline-offset: auto' });
functional('underline-offset', value => [['text-underline-offset', isInteger(value) ? `${value}px` : anyValue(value)?.value ?? null]], { negative: true });
section('text-transform', 'Text Transform');
statics({
  uppercase: 'text-transform: uppercase', lowercase: 'text-transform: lowercase',
  capitalize: 'text-transform: capitalize', 'normal-case': 'text-transform: none'
});
section('text-overflow', 'Text Overflow');
statics({
  truncate: 'overflow: hidden; text-overflow: ellipsis; white-space: nowrap',
  'text-ellipsis': 'text-overflow: ellipsis', 'text-clip': 'text-overflow: clip'
});
section('text-wrap', 'Text Wrap');
statics(keyed('text-', ['wrap', 'nowrap', 'balance', 'pretty'], 'text-wrap'));
section('text-indent', 'Text Indent', ['indent-4', '-indent-2', 'indent-[2ch]']);
functional('indent', value => properties('text-indent')(scale(value)), { negative: true });
section('vertical-align', 'Vertical Align', ['align-[4px]']);
statics(keyed('align-', ['baseline', 'top', 'middle', 'bottom', 'text-top', 'text-bottom', 'sub', 'super'], 'vertical-align'));
functional('align', value => [['vertical-align', anyValue(value)?.value ?? null]]);
section('white-space', 'White Space');
statics(keyed('whitespace-', ['normal', 'nowrap', 'pre', 'pre-line', 'pre-wrap', 'break-spaces'], 'white-space'));
section('word-break', 'Word Break and Overflow Wrap');
statics({
  'break-normal': 'word-break: normal', 'break-all': 'word-break: break-all', 'break-keep': 'word-break: keep-all',
  'wrap-break-word': 'overflow-wrap: break-word', 'wrap-anywhere': 'overflow-wrap: anywhere', 'wrap-normal': 'overflow-wrap: normal'
});
section('hyphens', 'Hyphens');
statics(keyed('hyphens-', ['none', 'manual', 'auto'], 'hyphens'));
section('content', 'Content', ["content-['✓']", 'content-(--icon)']);
statics({ 'content-none': '--tw-content: none; content: none' });
functional('content', value => {
  const custom = anyValue(value);
  return custom && [['--tw-content', custom.value], ['content', 'var(--tw-content)']];
});

// Backgrounds
group('backgrounds');
section('background-attachment', 'Background Attachment');
statics(keyed('bg-', ['fixed', 'local', 'scroll'], 'background-attachment'));
section('background-clip', 'Background Clip');
statics({
  'bg-clip-border': 'background-clip: border-box', 'bg-clip-padding': 'background-clip: padding-box',
  'bg-clip-content': 'background-clip: content-box', 'bg-clip-text': '-webkit-background-clip: text; background-clip: text'
});
section('background-color', 'Background Color', ['bg-white', 'bg-transparent', 'bg-red-500', 'bg-slate-100',
  'bg-surface', 'bg-accent', 'bg-brand/10', 'bg-(--surface)', 'bg-(--page)/82', 'bg-[#f5f5f5]']);
section('background-image', 'Background Image', ['bg-linear-to-r', 'bg-linear-to-b', 'bg-linear-45', 'bg-radial',
  'from-brand', 'via-white', 'to-transparent', 'bg-[url(/assets/orbital.jpg)]']);
statics({
  'bg-none': 'background-image: none',
  ...Object.fromEntries(Object.entries({ t: 'top', tr: 'top right', r: 'right', br: 'bottom right', b: 'bottom',
    bl: 'bottom left', l: 'left', tl: 'top left' }).map(([short, side]) => [`bg-linear-to-${short}`,
    `background-image: linear-gradient(to ${side}, var(--tw-gradient-from, transparent), var(--tw-gradient-via-stop,) var(--tw-gradient-to, transparent))`])),
  'bg-radial': 'background-image: radial-gradient(var(--tw-gradient-from, transparent), var(--tw-gradient-via-stop,) var(--tw-gradient-to, transparent))'
});
functional('bg-linear', value => {
  const angle = isInteger(value) ? `${value}deg` : anyValue(value)?.value;
  return angle ? [['background-image', `linear-gradient(${angle}, var(--tw-gradient-from, transparent), var(--tw-gradient-via-stop,) var(--tw-gradient-to, transparent))`]] : null;
}, { negative: true });
functional('from', value => properties('--tw-gradient-from')(color(value)));
functional('via', value => {
  const resolved = color(value);
  return resolved && [['--tw-gradient-via-stop', `${resolved},`]];
});
functional('to', value => properties('--tw-gradient-to')(color(value)));
section('background-origin', 'Background Origin');
statics({
  'bg-origin-border': 'background-origin: border-box', 'bg-origin-padding': 'background-origin: padding-box',
  'bg-origin-content': 'background-origin: content-box'
});
section('background-position', 'Background Position', ['bg-position-[center_top_1rem]']);
statics(Object.fromEntries(['top-left', 'top', 'top-right', 'left', 'center', 'right', 'bottom-left', 'bottom',
  'bottom-right'].map(place => [`bg-${place}`, `background-position: ${place.replace('-', ' ')}`])));
functional('bg-position', value => [['background-position', anyValue(value)?.value ?? null]]);
section('background-repeat', 'Background Repeat');
statics({
  'bg-repeat': 'background-repeat: repeat', 'bg-repeat-x': 'background-repeat: repeat-x',
  'bg-repeat-y': 'background-repeat: repeat-y', 'bg-repeat-space': 'background-repeat: space',
  'bg-repeat-round': 'background-repeat: round', 'bg-no-repeat': 'background-repeat: no-repeat'
});
section('background-size', 'Background Size', ['bg-size-[200%_auto]']);
statics(keyed('bg-', ['auto', 'cover', 'contain'], 'background-size'));
functional('bg-size', value => [['background-size', anyValue(value)?.value ?? null]]);
functional('bg', value => {
  const resolved = color(value);
  if (resolved !== null) return [['background-color', resolved]];
  const custom = anyValue(value);
  if (!custom) return null;
  if (custom.hint === 'url' || custom.hint === 'image' || kindOf(custom.value) === 'image') return [['background-image', custom.value]];
  if (custom.hint === 'length' || custom.hint === 'size' || custom.hint === 'bg-size') return [['background-size', custom.value]];
  if (custom.hint === 'position') return [['background-position', custom.value]];
  return null;
});

// Borders
group('borders');
section('border-radius', 'Border Radius', ['rounded-t-lg', 'rounded-r-md', 'rounded-b-none', 'rounded-l-xl', 'rounded-tl-2xl',
  'rounded-s-lg', 'rounded-[7px]', 'rounded-(--radius-md)']);
statics({
  rounded: 'border-radius: 0.25rem',
  ...Object.fromEntries(Object.entries(radii).map(([name, value]) => [`rounded-${name}`, `border-radius: ${value}`]))
});
const corners = {
  rounded: ['border-radius'], 'rounded-t': ['border-top-left-radius', 'border-top-right-radius'],
  'rounded-r': ['border-top-right-radius', 'border-bottom-right-radius'],
  'rounded-b': ['border-bottom-right-radius', 'border-bottom-left-radius'],
  'rounded-l': ['border-top-left-radius', 'border-bottom-left-radius'],
  'rounded-s': ['border-start-start-radius', 'border-end-start-radius'],
  'rounded-e': ['border-start-end-radius', 'border-end-end-radius'],
  'rounded-tl': ['border-top-left-radius'], 'rounded-tr': ['border-top-right-radius'],
  'rounded-br': ['border-bottom-right-radius'], 'rounded-bl': ['border-bottom-left-radius'],
  'rounded-ss': ['border-start-start-radius'], 'rounded-se': ['border-start-end-radius'],
  'rounded-ee': ['border-end-end-radius'], 'rounded-es': ['border-end-start-radius']
};
for (const [root, names] of Object.entries(corners)) {
  functional(root, value => properties(...names)(radii[value] ?? anyValue(value)?.value ?? null));
  if (root !== 'rounded') {
    staticUtilities.set(root, { declarations: names.map(name => [name, '0.25rem']) });
  }
}
section('border-width', 'Border Width', ['border', 'border-0', 'border-2', 'border-4', 'border-x', 'border-y-2', 'border-t',
  'border-r-4', 'border-b', 'border-l-2', 'border-s', 'border-e', 'border-[3px]', 'border-(length:--border-width)']);
section('border-color', 'Border Color', ['border-red-500', 'border-outline', 'border-brand/40', 'border-(--line)',
  'border-t-(--line)', 'border-[#e5e5e5]']);
const borderSides = {
  border: '', 'border-x': '-inline', 'border-y': '-block', 'border-s': '-inline-start', 'border-e': '-inline-end',
  'border-t': '-top', 'border-r': '-right', 'border-b': '-bottom', 'border-l': '-left'
};
for (const [root, suffix] of Object.entries(borderSides)) {
  const width = size => [[`border${suffix}-style`, 'var(--tw-border-style)'], [`border${suffix}-width`, size]];
  staticUtilities.set(root, { declarations: width('1px') });
  functional(root, value => {
    if (isInteger(value)) return width(`${value}px`);
    const resolved = color(value);
    if (resolved !== null) return [[`border${suffix}-color`, resolved]];
    const custom = anyValue(value);
    if (custom && (custom.hint === 'length' || custom.hint === 'line-width' || (custom.arbitrary && kindOf(custom.value) === 'length'))) {
      return width(custom.value);
    }
    return null;
  });
}
section('border-style', 'Border Style');
statics(Object.fromEntries(['solid', 'dashed', 'dotted', 'double', 'hidden', 'none'].map(style =>
  [`border-${style}`, `--tw-border-style: ${style}; border-style: ${style}`])));
section('divide-width', 'Divide Width', ['divide-x', 'divide-y', 'divide-y-2', 'divide-(--line)']);
for (const [root, side] of [['divide-x', 'inline-end'], ['divide-y', 'bottom']]) {
  const width = size => ({
    child: ' > :not(:last-child)',
    declarations: [[`border-${side}-style`, 'var(--tw-border-style)'], [`border-${side}-width`, size]]
  });
  staticUtilities.set(root, width('1px'));
  functional(root, value => isInteger(value) ? width(`${value}px`) : null);
}
functional('divide', value => {
  const resolved = color(value);
  return resolved && { child: ' > :not(:last-child)', declarations: [['border-color', resolved]] };
});
section('outline-width', 'Outline Width', ['outline', 'outline-2', 'outline-[3px]']);
statics({ outline: 'outline-style: var(--tw-outline-style); outline-width: 1px' });
section('outline-color', 'Outline Color', ['outline-brand', 'outline-(--accent-stroke)', 'outline-blue-500/50']);
functional('outline', value => {
  if (isInteger(value)) return [['outline-style', 'var(--tw-outline-style)'], ['outline-width', `${value}px`]];
  const resolved = color(value);
  if (resolved !== null) return [['outline-color', resolved]];
  const custom = anyValue(value);
  return custom && kindOf(custom.value) === 'length' ? [['outline-style', 'var(--tw-outline-style)'], ['outline-width', custom.value]] : null;
});
section('outline-style', 'Outline Style');
statics({
  'outline-hidden': 'outline: 2px solid transparent; outline-offset: 2px',
  'outline-none': '--tw-outline-style: none; outline-style: none',
  ...Object.fromEntries(['solid', 'dashed', 'dotted', 'double'].map(style =>
    [`outline-${style}`, `--tw-outline-style: ${style}; outline-style: ${style}`]))
});
section('outline-offset', 'Outline Offset', ['outline-offset-0', 'outline-offset-2', 'outline-offset-4', '-outline-offset-1']);
functional('outline-offset', value => [['outline-offset', isInteger(value) ? `${value}px` : anyValue(value)?.value ?? null]], { negative: true });
section('ring', 'Ring', ['ring', 'ring-2', 'ring-brand', 'ring-(--accent-stroke)']);
statics({ ring: `--tw-ring-shadow: 0 0 0 1px var(--tw-ring-color, currentcolor); box-shadow: ${shadowValue}` });
functional('ring', value => {
  if (isInteger(value)) return [['--tw-ring-shadow', `0 0 0 ${value}px var(--tw-ring-color, currentcolor)`], ['box-shadow', shadowValue]];
  return properties('--tw-ring-color')(color(value));
});

// Effects
group('effects');
section('box-shadow', 'Box Shadow', ['shadow-[0_18px_30px_var(--shadow)]', 'shadow-(--shadow-md)', 'shadow-brand/20']);
statics({
  ...Object.fromEntries(Object.entries(shadows).map(([name, value]) => [`shadow-${name}`, `--tw-shadow: ${value}; box-shadow: ${shadowValue}`])),
  'shadow-none': `--tw-shadow: 0 0 #0000; box-shadow: ${shadowValue}`
});
functional('shadow', value => {
  const custom = anyValue(value);
  if (custom && !custom.arbitrary && !custom.hint) return [['--tw-shadow', custom.value], ['box-shadow', shadowValue]];
  const resolved = color(value);
  if (resolved !== null) return [['--tw-shadow-color', resolved]];
  return custom && [['--tw-shadow', custom.value], ['box-shadow', shadowValue]];
});
section('opacity', 'Opacity', ['opacity-0', 'opacity-50', 'opacity-75', 'opacity-100', 'opacity-[.67]']);
functional('opacity', value => [['opacity', isNumber(value) ? `${value}%` : anyValue(value)?.value ?? null]]);
section('mix-blend-mode', 'Mix Blend Mode');
const blendModes = ['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn',
  'hard-light', 'soft-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity'];
statics({ ...keyed('mix-blend-', [...blendModes, 'plus-darker', 'plus-lighter'], 'mix-blend-mode') });
section('background-blend-mode', 'Background Blend Mode');
statics(keyed('bg-blend-', blendModes, 'background-blend-mode'));
section('mask-image', 'Mask Image', ['mask-[radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_100%)]']);
statics({
  'mask-none': '-webkit-mask-image: none; mask-image: none',
  ...Object.fromEntries(['repeat', 'no-repeat', 'repeat-x', 'repeat-y', 'repeat-space', 'repeat-round'].map(value =>
    [`mask-${value}`, `-webkit-mask-repeat: ${value.replace('repeat-space', 'space').replace('repeat-round', 'round')}; ` +
      `mask-repeat: ${value.replace('repeat-space', 'space').replace('repeat-round', 'round')}`])),
  ...Object.fromEntries(['auto', 'cover', 'contain'].map(value => [`mask-${value}`, `-webkit-mask-size: ${value}; mask-size: ${value}`])),
  ...Object.fromEntries(['top-left', 'top', 'top-right', 'left', 'center', 'right', 'bottom-left', 'bottom', 'bottom-right']
    .map(place => [`mask-${place}`, `-webkit-mask-position: ${place.replace('-', ' ')}; mask-position: ${place.replace('-', ' ')}`]))
});
functional('mask', value => {
  const custom = anyValue(value);
  return custom && [['-webkit-mask-image', custom.value], ['mask-image', custom.value]];
});

// Filters
group('filters');
const filterDeclarations = (name, value, backdrop = false) => backdrop
  ? [[`--tw-backdrop-${name}`, value], ['-webkit-backdrop-filter', backdropValue], ['backdrop-filter', backdropValue]]
  : [[`--tw-${name}`, value], ['filter', filterValue]];
function filterUtilities(prefix, backdrop) {
  const root = name => `${prefix}${name}`;
  functional(root('blur'), value => {
    const size = blurs[value] ?? anyValue(value)?.value;
    return size ? filterDeclarations('blur', `blur(${size})`, backdrop) : null;
  });
  staticUtilities.set(root('blur-none'), { declarations: filterDeclarations('blur', ' ', backdrop) });
  for (const [name, unit] of [['brightness', '%'], ['contrast', '%'], ['saturate', '%']]) {
    functional(root(name), value => {
      const amount = isNumber(value) ? `${value}${unit}` : anyValue(value)?.value;
      return amount ? filterDeclarations(name, `${name}(${amount})`, backdrop) : null;
    });
  }
  for (const name of ['grayscale', 'invert', 'sepia']) {
    staticUtilities.set(root(name), { declarations: filterDeclarations(name, `${name}(100%)`, backdrop) });
    functional(root(name), value => {
      const amount = isNumber(value) ? `${value}%` : anyValue(value)?.value;
      return amount ? filterDeclarations(name, `${name}(${amount})`, backdrop) : null;
    });
  }
  functional(root('hue-rotate'), value => {
    const amount = isNumber(value) ? `${value}deg` : anyValue(value)?.value;
    return amount ? filterDeclarations('hue-rotate', `hue-rotate(${amount})`, backdrop) : null;
  }, { negative: true });
}
section('blur', 'Blur', ['blur-xs', 'blur-sm', 'blur-md', 'blur-lg', 'blur-2xl', 'blur-none', 'blur-[2px]']);
filterUtilities('', false);
section('brightness', 'Brightness', ['brightness-50', 'brightness-67', 'brightness-125', 'brightness-[1.75]']);
section('contrast', 'Contrast', ['contrast-50', 'contrast-125']);
section('drop-shadow', 'Drop Shadow', ['drop-shadow-sm', 'drop-shadow-lg', 'drop-shadow-[0_4px_8px_#0003]']);
statics({ 'drop-shadow-none': '--tw-drop-shadow: ; filter: ' + filterValue });
functional('drop-shadow', value => {
  const shadowSize = dropShadows[value] ?? anyValue(value)?.value;
  return shadowSize ? filterDeclarations('drop-shadow', `drop-shadow(${shadowSize})`) : null;
});
section('grayscale', 'Grayscale', ['grayscale', 'grayscale-50']);
section('hue-rotate', 'Hue Rotate', ['hue-rotate-90', '-hue-rotate-15']);
section('invert', 'Invert', ['invert', 'invert-20']);
section('saturate', 'Saturate', ['saturate-50', 'saturate-125', 'saturate-180']);
section('sepia', 'Sepia', ['sepia', 'sepia-50']);
section('filter', 'Filter');
statics({ 'filter-none': 'filter: none' });
section('backdrop-filter', 'Backdrop Filter', ['backdrop-blur-sm', 'backdrop-blur-md', 'backdrop-saturate-180',
  'backdrop-brightness-50', 'backdrop-grayscale', 'backdrop-opacity-50', 'backdrop-blur-[2px]']);
filterUtilities('backdrop-', true);
functional('backdrop-opacity', value => {
  const amount = isNumber(value) ? `${value}%` : anyValue(value)?.value;
  return amount ? filterDeclarations('opacity', `opacity(${amount})`, true) : null;
});
statics({ 'backdrop-filter-none': '-webkit-backdrop-filter: none; backdrop-filter: none' });

// Tables
group('tables');
section('border-collapse', 'Border Collapse');
statics({ 'border-collapse': 'border-collapse: collapse', 'border-separate': 'border-collapse: separate' });
section('border-spacing', 'Border Spacing', ['border-spacing-2', 'border-spacing-x-4', 'border-spacing-[3px]']);
functional('border-spacing', value => properties('border-spacing')(scale(value)));
functional('border-spacing-x', value => {
  const resolved = scale(value);
  return resolved && [['border-spacing', `${resolved} 0`]];
});
functional('border-spacing-y', value => {
  const resolved = scale(value);
  return resolved && [['border-spacing', `0 ${resolved}`]];
});
section('table-layout', 'Table Layout');
statics({ 'table-auto': 'table-layout: auto', 'table-fixed': 'table-layout: fixed' });
section('caption-side', 'Caption Side');
statics({ 'caption-top': 'caption-side: top', 'caption-bottom': 'caption-side: bottom' });

// Transitions and animation
group('transitions');
const transition = property => `transition-property: ${property}; transition-timing-function: var(--tw-ease, ${defaultEase}); ` +
  'transition-duration: var(--tw-duration, 150ms)';
section('transition-property', 'Transition Property', ['transition-[color,background-color]']);
statics({
  transition: transition(`${colorTransition}, opacity, box-shadow, transform, translate, scale, rotate, filter, ` +
    '-webkit-backdrop-filter, backdrop-filter'),
  'transition-all': transition('all'), 'transition-colors': transition(colorTransition),
  'transition-opacity': transition('opacity'), 'transition-shadow': transition('box-shadow'),
  'transition-transform': transition('transform, translate, scale, rotate'), 'transition-none': 'transition-property: none'
});
functional('transition', value => {
  const custom = anyValue(value);
  return custom && declarationsOf(transition(custom.value));
});
section('transition-behavior', 'Transition Behavior');
statics({ 'transition-normal': 'transition-behavior: normal', 'transition-discrete': 'transition-behavior: allow-discrete' });
section('transition-duration', 'Transition Duration', ['duration-75', 'duration-150', 'duration-300', 'duration-[1.2s]']);
statics({ 'duration-initial': '--tw-duration: initial; transition-duration: initial' });
functional('duration', value => {
  const time = isInteger(value) ? `${value}ms` : anyValue(value)?.value;
  return time && [['--tw-duration', time], ['transition-duration', time]];
});
section('transition-timing-function', 'Transition Timing Function', ['ease-[cubic-bezier(0.95,0.05,0.8,0.04)]']);
statics(Object.fromEntries(Object.entries(eases).map(([name, value]) => [`ease-${name}`, `--tw-ease: ${value}; transition-timing-function: ${value}`])));
functional('ease', value => {
  const timing = anyValue(value)?.value;
  return timing && [['--tw-ease', timing], ['transition-timing-function', timing]];
});
section('transition-delay', 'Transition Delay', ['delay-75', 'delay-150', 'delay-300', 'delay-[1s]']);
functional('delay', value => [['transition-delay', isInteger(value) ? `${value}ms` : anyValue(value)?.value ?? null]]);
section('animation', 'Animation', ['animate-[wiggle_1s_ease-in-out_infinite]']);
statics({
  ...Object.fromEntries(Object.entries(animations).map(([name, [value, keyframes]]) =>
    [`animate-${name}`, { declarations: [['animation', value]], keyframes }])),
  'animate-none': 'animation: none'
});
functional('animate', value => [['animation', anyValue(value)?.value ?? null]]);

// Transforms
group('transforms');
section('rotate', 'Rotate', ['rotate-45', 'rotate-90', '-rotate-12', 'rotate-[17deg]']);
statics({ 'rotate-none': 'rotate: none' });
functional('rotate', value => [['rotate', isNumber(value) ? `${value}deg` : anyValue(value)?.value ?? null]], { negative: true });
section('scale', 'Scale', ['scale-95', 'scale-105', 'scale-x-50', 'scale-y-150', '-scale-x-100', 'scale-[1.7]']);
statics({ 'scale-none': 'scale: none' });
const scaleValue = value => isNumber(value) ? `${value}%` : anyValue(value)?.value ?? null;
functional('scale', value => {
  const amount = scaleValue(value);
  return amount && [['--tw-scale-x', amount], ['--tw-scale-y', amount], ['scale', 'var(--tw-scale-x) var(--tw-scale-y)']];
}, { negative: true });
for (const axis of ['x', 'y']) {
  functional(`scale-${axis}`, value => {
    const amount = scaleValue(value);
    return amount && [[`--tw-scale-${axis}`, amount], ['scale', 'var(--tw-scale-x) var(--tw-scale-y)']];
  }, { negative: true });
}
section('skew', 'Skew', ['skew-3', 'skew-x-6', '-skew-y-3', 'skew-x-[17deg]']);
const skewValue = value => isNumber(value) ? `${value}deg` : anyValue(value)?.value ?? null;
const skewTransform = 'var(--tw-skew-x,) var(--tw-skew-y,)';
functional('skew', value => {
  const amount = skewValue(value);
  return amount && [['--tw-skew-x', `skewX(${amount})`], ['--tw-skew-y', `skewY(${amount})`], ['transform', skewTransform]];
}, { negative: true });
for (const axis of ['x', 'y']) {
  functional(`skew-${axis}`, value => {
    const amount = skewValue(value);
    return amount && [[`--tw-skew-${axis}`, `skew${axis.toUpperCase()}(${amount})`], ['transform', skewTransform]];
  }, { negative: true });
}
section('translate', 'Translate', ['translate-x-4', '-translate-x-1/2', 'translate-y-full', 'translate-y-px',
  'translate-x-[3px]', 'translate-2']);
statics({ 'translate-none': 'translate: none' });
const translateValue = value => scale(value, { keywords: { full: '100%' }, fractions: true });
functional('translate', value => {
  const amount = translateValue(value);
  return amount && [['--tw-translate-x', amount], ['--tw-translate-y', amount], ['translate', 'var(--tw-translate-x) var(--tw-translate-y)']];
}, { negative: true });
for (const axis of ['x', 'y']) {
  functional(`translate-${axis}`, value => {
    const amount = translateValue(value);
    return amount && [[`--tw-translate-${axis}`, amount], ['translate', 'var(--tw-translate-x) var(--tw-translate-y)']];
  }, { negative: true });
}
section('transform', 'Transform', ['transform-[rotate(45deg)]']);
statics({ 'transform-none': 'transform: none' });
functional('transform', value => [['transform', anyValue(value)?.value ?? null]]);
section('transform-origin', 'Transform Origin', ['origin-[33%_75%]']);
statics(Object.fromEntries(['center', 'top', 'top-right', 'right', 'bottom-right', 'bottom', 'bottom-left', 'left',
  'top-left'].map(place => [`origin-${place}`, `transform-origin: ${place.replace('-', ' ')}`])));
functional('origin', value => [['transform-origin', anyValue(value)?.value ?? null]]);

// Interactivity
group('interactivity');
section('accent-color', 'Accent Color', ['accent-brand', 'accent-pink-500', 'accent-(--accent)']);
statics({ 'accent-auto': 'accent-color: auto' });
functional('accent', value => properties('accent-color')(color(value)));
section('appearance', 'Appearance');
statics({ 'appearance-none': 'appearance: none', 'appearance-auto': 'appearance: auto' });
section('caret-color', 'Caret Color', ['caret-brand', 'caret-(--accent)']);
functional('caret', value => properties('caret-color')(color(value)));
section('color-scheme', 'Color Scheme');
statics({
  'scheme-normal': 'color-scheme: normal', 'scheme-dark': 'color-scheme: dark', 'scheme-light': 'color-scheme: light',
  'scheme-light-dark': 'color-scheme: light dark', 'scheme-only-dark': 'color-scheme: only dark',
  'scheme-only-light': 'color-scheme: only light'
});
section('cursor', 'Cursor', ['cursor-[url(hand.cur),_pointer]']);
statics(keyed('cursor-', ['auto', 'default', 'pointer', 'wait', 'text', 'move', 'help', 'not-allowed', 'none',
  'context-menu', 'progress', 'cell', 'crosshair', 'vertical-text', 'alias', 'copy', 'no-drop', 'grab', 'grabbing',
  'all-scroll', 'col-resize', 'row-resize', 'zoom-in', 'zoom-out'], 'cursor'));
functional('cursor', value => [['cursor', anyValue(value)?.value ?? null]]);
section('field-sizing', 'Field Sizing');
statics({ 'field-sizing-fixed': 'field-sizing: fixed', 'field-sizing-content': 'field-sizing: content' });
section('pointer-events', 'Pointer Events');
statics({ 'pointer-events-none': 'pointer-events: none', 'pointer-events-auto': 'pointer-events: auto' });
section('resize', 'Resize');
statics({ 'resize-none': 'resize: none', resize: 'resize: both', 'resize-x': 'resize: horizontal', 'resize-y': 'resize: vertical' });
section('scroll-behavior', 'Scroll Behavior');
statics({ 'scroll-auto': 'scroll-behavior: auto', 'scroll-smooth': 'scroll-behavior: smooth' });
section('scroll-margin', 'Scroll Margin', ['scroll-m-4', 'scroll-mt-20', '-scroll-ml-2', 'scroll-mt-[5.2rem]']);
section('scroll-padding', 'Scroll Padding', ['scroll-p-4', 'scroll-pt-16', 'scroll-px-[2rem]']);
for (const [side, [suffix]] of Object.entries(sides)) {
  functional(`scroll-m${side}`, value => properties(`scroll-margin${suffix}`)(scale(value)), { negative: true });
  functional(`scroll-p${side}`, value => properties(`scroll-padding${suffix}`)(scale(value)));
}
section('scroll-snap', 'Scroll Snap');
statics({
  'snap-start': 'scroll-snap-align: start', 'snap-end': 'scroll-snap-align: end', 'snap-center': 'scroll-snap-align: center',
  'snap-align-none': 'scroll-snap-align: none', 'snap-normal': 'scroll-snap-stop: normal', 'snap-always': 'scroll-snap-stop: always',
  'snap-none': 'scroll-snap-type: none',
  'snap-x': 'scroll-snap-type: x var(--tw-scroll-snap-strictness, proximity)',
  'snap-y': 'scroll-snap-type: y var(--tw-scroll-snap-strictness, proximity)',
  'snap-both': 'scroll-snap-type: both var(--tw-scroll-snap-strictness, proximity)',
  'snap-mandatory': '--tw-scroll-snap-strictness: mandatory', 'snap-proximity': '--tw-scroll-snap-strictness: proximity'
});
section('touch-action', 'Touch Action');
statics(keyed('touch-', ['auto', 'none', 'pan-x', 'pan-y', 'pinch-zoom', 'manipulation'], 'touch-action'));
section('user-select', 'User Select');
statics(Object.fromEntries(['none', 'text', 'all', 'auto'].map(value =>
  [`select-${value}`, `-webkit-user-select: ${value}; user-select: ${value}`])));
section('will-change', 'Will Change', ['will-change-[top,left]']);
statics({
  'will-change-auto': 'will-change: auto', 'will-change-scroll': 'will-change: scroll-position',
  'will-change-contents': 'will-change: contents', 'will-change-transform': 'will-change: transform'
});
functional('will-change', value => [['will-change', anyValue(value)?.value ?? null]]);

// SVG
group('svg');
section('fill', 'Fill', ['fill-current', 'fill-brand', 'fill-red-500', 'fill-(--accent)']);
statics({ 'fill-none': 'fill: none' });
functional('fill', value => properties('fill')(color(value)));
section('stroke', 'Stroke', ['stroke-current', 'stroke-brand', 'stroke-(--line)']);
statics({ 'stroke-none': 'stroke: none' });
section('stroke-width', 'Stroke Width', ['stroke-1', 'stroke-2', 'stroke-[1.5]']);
functional('stroke', value => {
  if (isInteger(value)) return [['stroke-width', value]];
  const resolved = color(value);
  if (resolved !== null) return [['stroke', resolved]];
  const custom = anyValue(value);
  return custom && ['number', 'length'].includes(kindOf(custom.value)) ? [['stroke-width', custom.value]] : null;
});

// Accessibility
group('accessibility');
section('screen-readers', 'Screen Readers');
statics({
  'sr-only': 'position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; ' +
    'clip-path: inset(50%); white-space: nowrap; border-width: 0',
  'not-sr-only': 'position: static; width: auto; height: auto; padding: 0; margin: 0; overflow: visible; ' +
    'clip-path: none; white-space: normal'
});
section('forced-color-adjust', 'Forced Color Adjust');
statics({ 'forced-color-adjust-auto': 'forced-color-adjust: auto', 'forced-color-adjust-none': 'forced-color-adjust: none' });

// Variants -----------------------------------------------------------------------------------------------------------

const pseudoClasses = {
  hover: ':hover', focus: ':focus', 'focus-visible': ':focus-visible', 'focus-within': ':focus-within', active: ':active',
  visited: ':visited', target: ':target', first: ':first-child', last: ':last-child', only: ':only-child',
  odd: ':nth-child(odd)', even: ':nth-child(even)', 'first-of-type': ':first-of-type', 'last-of-type': ':last-of-type',
  'only-of-type': ':only-of-type', empty: ':empty', disabled: ':disabled', enabled: ':enabled', checked: ':checked',
  indeterminate: ':indeterminate', default: ':default', required: ':required', optional: ':optional', valid: ':valid',
  invalid: ':invalid', 'user-valid': ':user-valid', 'user-invalid': ':user-invalid', 'in-range': ':in-range',
  'out-of-range': ':out-of-range', 'placeholder-shown': ':placeholder-shown', autofill: ':autofill',
  'read-only': ':read-only', open: ':is([open], :popover-open)', inert: ':is([inert], [inert] *)'
};
const pseudoElements = {
  before: '::before', after: '::after', placeholder: '::placeholder', file: '::file-selector-button',
  marker: '::marker', selection: '::selection', 'first-line': '::first-line', 'first-letter': '::first-letter',
  backdrop: '::backdrop'
};
const ariaStates = ['busy', 'checked', 'disabled', 'expanded', 'hidden', 'pressed', 'readonly', 'required', 'selected'];
const mediaVariants = {
  'motion-safe': '(prefers-reduced-motion: no-preference)', 'motion-reduce': '(prefers-reduced-motion: reduce)',
  'contrast-more': '(prefers-contrast: more)', 'contrast-less': '(prefers-contrast: less)',
  'forced-colors': '(forced-colors: active)', portrait: '(orientation: portrait)', landscape: '(orientation: landscape)',
  print: 'print', 'pointer-fine': '(pointer: fine)', 'pointer-coarse': '(pointer: coarse)', 'any-hover': '(any-hover: hover)'
};
const attribute = raw => {
  const [name, value] = decode(raw).split('=');
  return value === undefined ? `[${name}]` : `[${name}="${value.replace(/^["']|["']$/g, '')}"]`;
};
// Each variant either wraps the rule in a media or supports query, or rewrites each selector of the rule.
function variant(name) {
  if (Object.hasOwn(breakpoints, name)) return { media: `(width >= ${breakpoints[name]})`, order: [1, Number.parseFloat(breakpoints[name])] };
  let match = /^max-(.+)$/.exec(name);
  if (match && Object.hasOwn(breakpoints, match[1])) return { media: `(width < ${breakpoints[match[1]]})`, order: [0, -Number.parseFloat(breakpoints[match[1]])] };
  match = /^(min|max)-\[(.+)\]$/.exec(name);
  if (match) {
    const size = match[2];
    const pixels = Number.parseFloat(size) * (size.endsWith('rem') ? 16 : 1);
    return match[1] === 'min' ? { media: `(width >= ${size})`, order: [1, pixels / 16] } : { media: `(width < ${size})`, order: [0, -pixels / 16] };
  }
  if (Object.hasOwn(mediaVariants, name)) return { media: mediaVariants[name], order: [2, 0] };
  match = /^supports-\[(.+)\]$/.exec(name);
  if (match) {
    const condition = decode(match[1]);
    return { supports: condition.includes(':') || condition.includes('(') ? `(${condition})` : `(${condition}: var(--tw))`, order: [3, 0] };
  }
  if (name === 'dark') return { selector: selector => `:root[data-theme="dark"] ${selector}` };
  if (Object.hasOwn(pseudoClasses, name)) return { selector: selector => selector + pseudoClasses[name] };
  if (Object.hasOwn(pseudoElements, name)) {
    return { selector: selector => selector + pseudoElements[name], content: name === 'before' || name === 'after' };
  }
  match = /^aria-(.+)$/.exec(name);
  if (match) {
    const arbitrary = /^\[(.+)\]$/.exec(match[1]);
    if (arbitrary) return { selector: selector => selector + attribute(`aria-${arbitrary[1]}`) };
    if (ariaStates.includes(match[1])) return { selector: selector => `${selector}[aria-${match[1]}="true"]` };
  }
  match = /^data-(.+)$/.exec(name);
  if (match) {
    const arbitrary = /^\[(.+)\]$/.exec(match[1]);
    return { selector: selector => selector + (arbitrary ? attribute(`data-${arbitrary[1]}`) : `[data-${match[1]}]`) };
  }
  match = /^has-\[(.+)\]$/.exec(name);
  if (match) return { selector: selector => `${selector}:has(${decode(match[1])})` };
  match = /^not-\[(.+)\]$/.exec(name);
  if (match) return { selector: selector => `${selector}:not(${decode(match[1])})` };
  if (name === '*') return { selector: selector => `:where(${selector} > *)` };
  return null;
}
export const variantCatalog = {
  responsive: [...Object.keys(breakpoints), ...Object.keys(breakpoints).map(name => `max-${name}`), 'min-[900px]', 'max-[420px]'],
  states: [...Object.keys(pseudoClasses), 'dark', ...ariaStates.map(state => `aria-${state}`), 'aria-[current=page]',
    'data-[state=open]', 'has-[img]', 'not-[:first-child]', '*'],
  elements: Object.keys(pseudoElements),
  media: [...Object.keys(mediaVariants), 'supports-[display:grid]']
};
export function describeVariant(name) {
  const found = variant(name);
  if (!found) return null;
  if (found.media) return `@media ${found.media}`;
  if (found.supports) return `@supports ${found.supports}`;
  return found.selector('&');
}

// Parsing ------------------------------------------------------------------------------------------------------------

function splitTop(value, separator) {
  const parts = [];
  let depth = 0;
  let quote = null;
  let start = 0;
  for (let index = 0; index < value.length; index++) {
    const character = value[index];
    if (quote) {
      if (character === quote && value[index - 1] !== '\\') quote = null;
    } else if (character === '"' || character === "'") quote = character;
    else if ('[('.includes(character)) depth++;
    else if ('])'.includes(character)) depth--;
    else if (character === separator && depth === 0) {
      parts.push(value.slice(start, index));
      start = index + 1;
    }
  }
  parts.push(value.slice(start));
  return parts;
}
export const splitSelectors = selector => splitTop(selector, ',').map(part => part.trim());

function resolveBase(candidate) {
  const arbitraryProperty = /^\[([a-z-]+):(.+)\]$/.exec(candidate);
  if (arbitraryProperty) return { declarations: [[arbitraryProperty[1], decode(arbitraryProperty[2])]] };
  if (staticUtilities.has(candidate)) return staticUtilities.get(candidate);
  let negative = false;
  let name = candidate;
  if (name.startsWith('-')) {
    negative = true;
    name = name.slice(1);
  }
  const roots = [...functionalUtilities.keys()].filter(root => name.startsWith(root + '-')).sort((left, right) => right.length - left.length);
  for (const root of roots) {
    const { handler, negative: negatable } = functionalUtilities.get(root);
    if (negative && !negatable) continue;
    const result = handler(name.slice(root.length + 1));
    if (!result) continue;
    const normalized = Array.isArray(result) ? { declarations: result } : result;
    if (normalized.declarations.some(([, value]) => value === null || value === undefined)) continue;
    if (!negative) return normalized;
    return {
      ...normalized,
      declarations: normalized.declarations.map(([property, value]) => [property,
        property.startsWith('--tw-') && /^(?:skew|hue)/.test(value) ? value.replace(/\(([^)]*)\)/, (_, inner) => `(${negate(inner)})`)
          : property === 'background-image' ? value.replace(/\(([^,]+),/, (_, angle) => `(${negate(angle)},`)
          : property === 'translate' || property === 'scale' || property === 'transform' || property === 'filter' ||
            property.endsWith('filter') ? value : negate(value)])
    };
  }
  return null;
}

// Turns one utility, like md:hover:bg-brand/50, into declarations plus the variants that wrap them.
export function resolveUtility(token, { colors = [] } = {}) {
  themeColors = colors instanceof Set ? colors : new Set(colors);
  const parts = splitTop(token, ':');
  let base = parts.pop();
  let important = false;
  if (base.startsWith('!')) {
    important = true;
    base = base.slice(1);
  } else if (base.endsWith('!')) {
    important = true;
    base = base.slice(0, -1);
  }
  const variants = [];
  for (const name of parts) {
    const found = variant(name);
    if (!found) return { error: `unknown variant "${name}:"` };
    variants.push(found);
  }
  const resolved = resolveBase(base);
  if (!resolved) return { error: `unknown utility "${base}"` };
  let declarations = resolved.declarations;
  if (variants.some(found => found.content) && !declarations.some(([property]) => property === 'content')) {
    declarations = [['content', 'var(--tw-content)'], ...declarations];
  }
  if (important) declarations = declarations.map(([property, value]) => [property, `${value} !important`]);
  const used = new Set();
  for (const [property, value] of declarations) {
    if (Object.hasOwn(registered, property)) used.add(property);
    for (const match of value.matchAll(/var\((--tw-[\w-]+)/g)) if (Object.hasOwn(registered, match[1])) used.add(match[1]);
  }
  return {
    key: `${parts.join(':')}|${resolved.child ?? ''}`, variants, declarations, child: resolved.child ?? '',
    keyframes: resolved.keyframes ?? null, properties: [...used]
  };
}

export function propertyRule(name) {
  const initial = registered[name];
  return `@property ${name} {\n  syntax: "*";\n  inherits: false;${initial === null ? '' : `\n  initial-value: ${initial};`}\n}`;
}

export const paletteNames = Object.keys(palette);
export const shadeSteps = shades;
export const registeredDefaults = registered;
