import type { DemoKind, Level, RawTopic } from '../../types';

interface Opts {
  group?: string;
  demo?: DemoKind;
  previewHtml?: string;
  noPreview?: boolean;
}

/** Compact, strongly typed factory used by every topic data file. */
export function t(
  title: string,
  level: Level,
  definition: string,
  explanation: string[],
  syntax: [string, string],
  example: [string, string],
  output: string,
  mistakes: string[],
  practices: string[],
  takeaways: string[],
  opts: Opts = {},
): RawTopic {
  return {
    title,
    level,
    definition,
    explanation,
    syntax: { lang: syntax[0], code: syntax[1] },
    example: { lang: example[0], code: example[1] },
    output,
    mistakes,
    practices,
    takeaways,
    ...opts,
  };
}
