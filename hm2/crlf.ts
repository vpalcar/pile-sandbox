// A CRLF file.
const banner = `
  line one
  line two
  line three
  line four
`;

export function shout(s: string): string {
  return s.toUpperCase() + '!';
}
