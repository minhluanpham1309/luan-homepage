import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: true, typographer: true });

export const markdown = (text?: string | null) => md.render(text ?? '');
export const markdownInline = (text?: string | null) => md.renderInline((text ?? '').trim());

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Tách "YYYY-MM-DD" thành ngày hiển thị cho tiếng Anh và tiếng Việt. */
export function formatDate(iso: string, longMonth = false) {
  const [y, m, d] = iso.slice(0, 10).split('-');
  const month = MONTHS[Number(m) - 1] ?? '';
  return {
    en: `${longMonth ? month : month.slice(0, 3)} ${Number(d)}, ${y}`,
    vi: `${d}/${m}/${y}`,
  };
}

/** Nhúng JSON vào thẻ <script> mà không làm đóng thẻ sớm. */
export const jsonForScript = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
