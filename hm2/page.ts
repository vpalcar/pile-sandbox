export function page(title: string): string {
  return `
    <html>
      <head>
        <title>${title}</title>
      </head>
      <body>
        <h1>${title}</h1>
      </body>
    </html>
  `;
}

export function count(items: string[]): number {
  return items.filter(Boolean).length;
}

/**
 * Explains what comes next, at some length,
 * over several lines, so the hunk below starts
 * inside this comment.
 */
export const LIMIT = 20;
