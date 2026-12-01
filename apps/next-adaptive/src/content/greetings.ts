import { z } from 'zod';

const spokenGreetingSchema = z.object({
  kind: z.literal('spoken'),
  /** The greeting itself, in its own script */
  text: z.string().min(1),
  /** The language's name in English, shown under the greeting */
  language: z.string().min(1),
  /** BCP 47 tag, so browsers pick the right font and screen readers the right voice */
  lang: z.string().regex(/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/),
  dir: z.enum(['ltr', 'rtl']).default('ltr'),
});

const codeGreetingSchema = z.object({
  kind: z.literal('code'),
  /** One of the languages I write every working day */
  language: z.enum(['TypeScript', 'JavaScript', 'CSS', 'HTML']),
  /** Shown in the title bar of the little editor window */
  fileName: z.string().regex(/^hello\.[a-z]+$/),
  /** A few short lines: the phone's screen fits about 36 characters per line */
  code: z
    .string()
    .min(1)
    .refine((code) => code.split('\n').every((line) => line.length <= 36), {
      message: 'Keep every line of a code greeting to 36 characters or fewer',
    }),
});

export const greetingSchema = z.discriminatedUnion('kind', [
  spokenGreetingSchema,
  codeGreetingSchema,
]);
export type Greeting = z.infer<typeof greetingSchema>;

/** The whole rotation. It opens in English: that greeting is what shows before or without JavaScript. */
export const greetingsSchema = greetingSchema
  .array()
  .min(2)
  .refine((items) => items[0]?.kind === 'spoken' && items[0].lang === 'en', {
    message: 'The first greeting must be the English one',
  });

/**
 * "Hello" on the phone's screen, one at a time, forever: in languages people speak, and in the
 * four I write for a living. The code ones are spread out so that one comes up every few words.
 */
export const greetings = greetingsSchema.parse([
  { kind: 'spoken', text: 'Hello', language: 'English', lang: 'en' },
  { kind: 'spoken', text: 'Halo', language: 'Indonesian', lang: 'id' },
  { kind: 'spoken', text: 'こんにちは', language: 'Japanese', lang: 'ja' },
  {
    kind: 'code',
    language: 'TypeScript',
    fileName: 'hello.ts',
    code: "const greet = (name: string) =>\n  `Hello, ${name}!`;\n\ngreet('visitor');",
  },
  { kind: 'spoken', text: 'Horas', language: 'Batak', lang: 'bbc' },
  { kind: 'spoken', text: 'Hola', language: 'Spanish', lang: 'es' },
  { kind: 'spoken', text: '안녕하세요', language: 'Korean', lang: 'ko' },
  { kind: 'spoken', text: 'Bonjour', language: 'French', lang: 'fr' },
  {
    kind: 'code',
    language: 'JavaScript',
    fileName: 'hello.js',
    code: "console.log('Hello, world!');",
  },
  { kind: 'spoken', text: '你好', language: 'Chinese', lang: 'zh-Hans' },
  { kind: 'spoken', text: 'Hallo', language: 'German', lang: 'de' },
  { kind: 'spoken', text: 'नमस्ते', language: 'Hindi', lang: 'hi' },
  { kind: 'spoken', text: 'Ciao', language: 'Italian', lang: 'it' },
  {
    kind: 'code',
    language: 'CSS',
    fileName: 'hello.css',
    code: ".visitor::before {\n  content: 'Hello!';\n}",
  },
  { kind: 'spoken', text: 'مرحبا', language: 'Arabic', lang: 'ar', dir: 'rtl' },
  { kind: 'spoken', text: 'Olá', language: 'Portuguese', lang: 'pt' },
  { kind: 'spoken', text: 'Привет', language: 'Russian', lang: 'ru' },
  { kind: 'spoken', text: 'สวัสดี', language: 'Thai', lang: 'th' },
  {
    kind: 'code',
    language: 'HTML',
    fileName: 'hello.html',
    code: '<h1>Hello, visitor!</h1>',
  },
  { kind: 'spoken', text: 'Xin chào', language: 'Vietnamese', lang: 'vi' },
  { kind: 'spoken', text: 'Merhaba', language: 'Turkish', lang: 'tr' },
  { kind: 'spoken', text: 'Kumusta', language: 'Filipino', lang: 'fil' },
]);
