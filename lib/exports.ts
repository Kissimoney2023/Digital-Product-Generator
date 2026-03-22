import { Product } from '@prisma/client';

function markdownToHtml(markdown: string) {
  return markdown
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    .replace(/^- (.*$)/gim, '<li>$1</li>')
    .replace(/\n\n/gim, '</p><p>');
}

export function buildMarkdownExport(product: Product) {
  const outline = JSON.parse(JSON.stringify(product.outline)) as Array<{ title: string; bullets: string[] }>;
  const upsells = JSON.parse(JSON.stringify(product.upsells)) as string[];
  const titleOptions = JSON.parse(JSON.stringify(product.titleOptions)) as string[];
  const subtitleOptions = JSON.parse(JSON.stringify(product.subtitleOptions)) as string[];

  return [
    `# ${titleOptions[0]}`,
    '',
    '## Subtitle Options',
    ...subtitleOptions.map((item) => `- ${item}`),
    '',
    '## Promise Statement',
    product.promiseStatement,
    '',
    '## Outline',
    ...outline.flatMap((section) => [`### ${section.title}`, ...section.bullets.map((bullet) => `- ${bullet}`), '']),
    '## Full Content',
    product.contentMarkdown,
    '',
    '## Gumroad Description',
    product.gumroadDescription,
    '',
    '## FAQ',
    product.faq,
    '',
    '## Cover Prompt',
    product.coverImagePrompt,
    '',
    '## Upsells',
    ...upsells.map((item) => `- ${item}`),
  ].join('\n');
}

export function buildJsonExport(product: Product) {
  return JSON.stringify(product, null, 2);
}

export function buildHtmlExport(product: Product) {
  const markdown = buildMarkdownExport(product);
  const content = markdownToHtml(markdown);

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${product.niche} export</title>
    <style>
      body { font-family: Inter, Arial, sans-serif; max-width: 840px; margin: 40px auto; color: #111827; }
      h1, h2, h3 { color: #0f172a; }
      p { line-height: 1.7; }
      li { margin: 8px 0; }
    </style>
  </head>
  <body>
    <p>${content}</p>
  </body>
</html>`;
}

export function buildCsvExport(product: Product) {
  const outline = JSON.parse(JSON.stringify(product.outline)) as Array<{ title: string; bullets: string[] }>;
  const rows = [['section', 'item']];

  outline.forEach((section) => {
    section.bullets.forEach((bullet) => rows.push([section.title, bullet]));
  });

  return rows
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
    .join('\n');
}
