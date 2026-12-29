// The look of every email the website sends, and the sending itself through Resend.
// The key lives only in Netlify (RESEND_API_KEY) and never reaches the visitor's browser.

const DEFAULT_FROM = 'Idyll Productions <noreply@idyllproductions.com>'; // the domain must be verified in Resend

export const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Made of tables with the styles written in place, because Gmail and Outlook ignore modern CSS.
// The logo picture has its own dark background, so it also shows in dark mode.
export const SITE = 'https://idyllproductions.com';
const FONT = 'font-family:Figtree,Helvetica,Arial,sans-serif;';

// The same thin grid lines as on the website. Every part of an email is one or two cells of it.
const LINE = '1px solid #dbe2ea';
export const cell = (content, { wide = true, pad = '20px 18px' } = {}) =>
  `<td${wide ? ' colspan="2"' : ' width="50%"'} valign="top" style="border:${LINE};padding:${pad};word-break:break-word;">${content}</td>`;
export const row = (...cells) => `<tr>${cells.join('')}</tr>`;

export const layout = (preview, rows) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#ffffff;">
<div style="display:none;max-height:0;overflow:hidden;">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;table-layout:fixed;border-collapse:collapse;border:${LINE};${FONT}font-size:16px;line-height:1.6;color:#111111;">
<tr><td colspan="2" bgcolor="#111111" style="background:#111111;border:1px solid #111111;padding:24px 18px;"><a href="${SITE}" style="color:#ffffff;font-size:24px;text-decoration:none;"><img src="${SITE}/email-logo.png" width="84" alt="Idyll" style="display:block;border:0;color:#ffffff;font-size:24px;"></a></td></tr>
${rows.join('\n')}
</table></td></tr></table></body></html>`;

export const title = (text) => `<h1 style="margin:0;font-size:28px;line-height:1.25;font-weight:500;">${text}</h1>`;
export const label = (text) => `<div style="font-size:14px;color:#64748b;">${text}</div>`;
export const button = (href, text) =>
  `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#FF8156" style="border-radius:4px;"><a href="${href}" style="display:inline-block;padding:13px 24px;font-size:16px;font-weight:500;color:#ffffff;text-decoration:none;">${text}</a></td></tr></table>`;
export const cellLink = (href, text) => `<a href="${href}" style="color:#111111;text-decoration:none;">${text} &rarr;</a>`;

export const hasMailKey = () => Boolean(process.env.RESEND_API_KEY);

export async function sendMail(email) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.FORM_FROM || DEFAULT_FROM, ...email }),
  });
  if (!response.ok) throw new Error(`Resend ${response.status}: ${await response.text()}`);
}
