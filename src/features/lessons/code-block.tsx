import { createHighlighter } from 'shiki';
import { CopyCode } from './copy-code';
import type { CodeExample } from './material';

let highlighter: ReturnType<typeof createHighlighter> | undefined;
function loadHighlighter() {
  return highlighter ??= createHighlighter({
    themes: ['github-light', 'github-dark'],
    langs: ['dart', 'tsx', 'bash', 'yaml', 'kotlin', 'swift'],
  });
}

async function highlight(code: string, language: CodeExample['language']) {
  'use cache';
  const tokenizer = await loadHighlighter();
  return tokenizer.codeToHtml(code, {
    lang: language, themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false,
  });
}

export async function CodeBlock({ example }: { example: CodeExample }) {
  const html = await highlight(example.code, example.language);
  return <figure className="code-panel">
    <figcaption className="code-bar"><span>{example.file} · {example.language}</span><CopyCode code={example.code} /></figcaption>
    <div tabIndex={0} aria-label={`Mã nguồn ${example.file}`} dangerouslySetInnerHTML={{ __html: html }} />
  </figure>;
}
