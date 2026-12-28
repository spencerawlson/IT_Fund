// The teacher page's CSV download, built in the browser from the same rows.

/** Names are typed by students: a leading = + - @ would run as a formula in Excel. */
const cell = (value) => {
  const text = String(value ?? '');
  const safe = typeof value === 'string' && /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
};

/** Excel in French and Spanish expects ";" between columns. The BOM keeps accents readable. */
export const toCsv = (rows, lang) => `\uFEFF${rows.map((row) => row.map(cell).join(lang === 'en' ? ',' : ';')).join('\r\n')}\r\n`;
