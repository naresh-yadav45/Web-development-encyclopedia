export type Level = 'Beginner' | 'Intermediate' | 'Advanced';
export type DemoKind = 'flexbox' | 'grid' | 'counter' | 'toggle' | 'form';

export interface CodeSample {
  lang: string;
  code: string;
}

export interface RawTopic {
  title: string;
  level: Level;
  definition: string;
  explanation: string[];
  syntax: CodeSample;
  example: CodeSample;
  output: string;
  mistakes: string[];
  practices: string[];
  takeaways: string[];
  group?: string;
  demo?: DemoKind;
  /** Extra HTML paired with a CSS example to render a live preview. */
  previewHtml?: string;
  /** Disable the automatic live preview for HTML examples. */
  noPreview?: boolean;
}

export interface Topic extends RawTopic {
  id: string;
  moduleId: string;
  readingMinutes: number;
}

export interface Module {
  id: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  level: Level;
  topics: Topic[];
  groups: string[];
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}
