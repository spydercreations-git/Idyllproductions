// Sends the Contact and Apply forms by email through Resend.
// The key lives only in Netlify (RESEND_API_KEY) and never reaches the visitor's browser.

// Addresses follow the Idyll Email Guide: automatic mails come from noreply, contact messages go to
// contact (hello inbox) and applications go to careers (team inbox)
const DEFAULT_FROM = 'Idyll Productions <noreply@idyllproductions.com>'; // the domain must be verified in Resend

// field -> [label in the email, required, max length]
const FORMS = {
  contact: {
    to: 'contact@idyllproductions.com',
    fields: {
      firstName: ['First name', true, 100],
      lastName: ['Last name', false, 100],
      email: ['Email', true, 200],
      projectType: ['Project type', false, 100],
      message: ['Message', true, 5000],
    },
    subject: (d) => `New website message from ${d.firstName} ${d.lastName}`.trim(),
    heading: 'New website message',
    reply: {
      subject: 'We got your message | Idyll Productions',
      title: 'We got your message',
      lines: ['Thank you for writing to Idyll Productions. Our team will read it and get back to you soon.', 'Want to add something, like a video you love or a link to your footage? Just reply to this email.'],
      link: { label: 'See our work', href: 'https://idyllproductions.com/work' },
    },
  },
  format: {
    to: 'contact@idyllproductions.com',
    fields: {
      name: ['Name', true, 150],
      email: ['Email', true, 200],
      link: ['Video they like', true, 500],
      note: ['What they like about it', false, 2000],
    },
    subject: (d) => `New format request from ${d.name}`,
    heading: 'New format request',
    reply: {
      subject: 'We got your format request | Idyll Productions',
      title: 'We got your format request',
      lines: ['Thank you for sending us a video you like. Our team will watch it and get back to you soon.', 'Want to add more examples? Just reply to this email.'],
      link: { label: 'See our formats', href: 'https://idyllproductions.com/formats' },
    },
  },
  apply: {
    to: 'careers@idyllproductions.com',
    fields: {
      name: ['Name', true, 150],
      email: ['Email', true, 200],
      phone: ['Phone', true, 50],
      age: ['Age', true, 3],
      gender: ['Gender', false, 50],
      country: ['Country', false, 100],
      location: ['Lives in', false, 150],
      whatYouDo: ['Role wanted', false, 200],
      howYouKnow: ['How they found Idyll', false, 300],
      workPreference: ['Hiring preference', false, 100],
      experience: ['Experience', true, 5000],
    },
    subject: (d) => `New work application from ${d.name}`,
    heading: 'New work application',
    reply: {
      subject: 'We got your application | Idyll Productions',
      title: 'We got your application',
      lines: ['Thank you for applying to Idyll Productions. We will review it and contact you if there is a match with the work we have.', 'Want to add something, like more of your work? Just reply to this email.'],
      link: { label: 'See our work', href: 'https://idyllproductions.com/work' },
    },
  },
};

const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Made of tables with the styles written in place, because Gmail and Outlook ignore modern CSS.
// The logo picture has its own dark background, so it also shows in dark mode.
const SITE = 'https://idyllproductions.com';
const FONT = 'font-family:Figtree,Helvetica,Arial,sans-serif;';

// The same thin grid lines as on the website. Every part of an email is one or two cells of it.
const LINE = '1px solid #dbe2ea';
const cell = (content, { wide = true, pad = '20px 18px' } = {}) =>
  `<td${wide ? ' colspan="2"' : ' width="50%"'} valign="top" style="border:${LINE};padding:${pad};word-break:break-word;">${content}</td>`;
const row = (...cells) => `<tr>${cells.join('')}</tr>`;

const layout = (preview, rows) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#ffffff;">
<div style="display:none;max-height:0;overflow:hidden;">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;table-layout:fixed;border-collapse:collapse;border:${LINE};${FONT}font-size:16px;line-height:1.6;color:#111111;">
<tr><td colspan="2" bgcolor="#111111" style="background:#111111;border:1px solid #111111;padding:24px 18px;"><a href="${SITE}" style="color:#ffffff;font-size:24px;text-decoration:none;"><img src="${SITE}/email-logo.png" width="84" alt="Idyll" style="display:block;border:0;color:#ffffff;font-size:24px;"></a></td></tr>
${rows.join('\n')}
</table></td></tr></table></body></html>`;

const title = (text) => `<h1 style="margin:0;font-size:28px;line-height:1.25;font-weight:500;">${text}</h1>`;
const label = (text) => `<div style="font-size:14px;color:#64748b;">${text}</div>`;
const button = (href, text) =>
  `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#FF8156" style="border-radius:4px;"><a href="${href}" style="display:inline-block;padding:13px 24px;font-size:16px;font-weight:500;color:#ffffff;text-decoration:none;">${text}</a></td></tr></table>`;
const cellLink = (href, text) => `<a href="${href}" style="color:#111111;text-decoration:none;">${text} &rarr;</a>`;

const filled = (form, data) => Object.entries(form.fields).filter(([key]) => data[key]).map(([key, [name]]) => [name, data[key]]);

// Short answers sit two in a row, the long text gets the full width below them
const adminHtml = (form, data) => {
  const isLong = ([name]) => ['Message', 'Experience', 'Video they like', 'What they like about it'].includes(name);
  const all = filled(form, data);
  const short = all.filter((item) => !isLong(item));
  const show = ([name, value]) => label(name) + `<div style="margin-top:2px;">${escapeHtml(value)}</div>`;
  const rows = [];
  for (let i = 0; i < short.length; i += 2) {
    const pair = short.slice(i, i + 2);
    rows.push(row(...pair.map((item) => cell(show(item), { wide: pair.length === 1, pad: '16px 18px' }))));
  }
  const first = escapeHtml(data.firstName || data.name);
  return layout(`From ${first}, ${escapeHtml(data.email)}`, [
    row(cell(title(form.heading), { pad: '36px 18px' })),
    ...rows,
    ...all.filter(isLong).map(([name, value]) => row(cell(label(name) + `<div style="margin-top:6px;white-space:pre-wrap;">${escapeHtml(value)}</div>`, { pad: '24px 18px' }))),
    row(cell(button(`mailto:${escapeHtml(encodeURIComponent(data.email).replace('%40', '@'))}`, `Reply to ${first}`), { pad: '24px 18px' })),
  ]);
};
const adminText = (form, data) => [form.heading, ...filled(form, data).map(([name, value]) => `${name}: ${value}`)].join('\n\n');

// Holds nothing the visitor typed, so the form can't be used to send someone else's text to strangers
const replyHtml = ({ title: heading, lines, link }) =>
  layout(lines[0], [
    row(cell(title(heading), { pad: '36px 18px' })),
    row(cell(lines.map((text, i) => `<p style="margin:${i ? '14px' : '0'} 0 0;">${text}</p>`).join('') + `<div style="margin-top:28px;">${button(link.href, link.label)}</div>`, { pad: '28px 18px' })),
    row(cell(cellLink(`${SITE}/services`, 'Services'), { wide: false }), cell(cellLink(`${SITE}/about`, 'Our team'), { wide: false })),
    row(cell(`<a href="${SITE}" style="font-size:14px;color:#64748b;">idyllproductions.com</a>`, { pad: '16px 18px' })),
  ]);
const replyText = ({ title: heading, lines, link }) => [heading, ...lines, `${link.label}: ${link.href}`, 'Idyll Productions\nidyllproductions.com'].join('\n\n');

const answer = (status, body) => Response.json(body, { status });

export default async (request) => {
  if (request.method !== 'POST') return answer(405, { ok: false });

  let input;
  try {
    input = await request.json();
  } catch {
    return answer(400, { ok: false });
  }

  const form = Object.hasOwn(FORMS, input?.form) ? FORMS[input.form] : null;
  if (!form || typeof input.data !== 'object' || !input.data) return answer(400, { ok: false });

  // Hidden box that people never see. Only bots fill it in, so nothing is sent.
  if (input.data.website) return answer(200, { ok: true });

  const data = {};
  for (const [key, [, required, max]] of Object.entries(form.fields)) {
    const value = String(input.data[key] ?? '').trim();
    if ((required && !value) || value.length > max) return answer(400, { ok: false, field: key });
    data[key] = value;
  }
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(data.email)) return answer(400, { ok: false, field: 'email' });
  if (input.form === 'format' && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(data.link)) return answer(400, { ok: false, field: 'link' });
  if (input.form === 'apply' && !(Number(data.age) >= 15)) return answer(400, { ok: false, field: 'age' });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('RESEND_API_KEY is not set');
    return answer(500, { ok: false });
  }

  const send = async (email) => {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.FORM_FROM || DEFAULT_FROM, ...email }),
    });
    if (!response.ok) throw new Error(`Resend ${response.status}: ${await response.text()}`);
  };

  try {
    await send({
      to: [form.to],
      reply_to: data.email,
      subject: form.subject(data).replace(/\s+/g, ' ').slice(0, 200),
      html: adminHtml(form, data),
      text: adminText(form, data),
    });
  } catch (error) {
    console.error('Form email to Idyll failed:', error);
    return answer(502, { ok: false });
  }

  // The message has reached us, so a failed thank-you email must not look like a failed form
  try {
    await send({ to: [data.email], reply_to: form.to, subject: form.reply.subject, html: replyHtml(form.reply), text: replyText(form.reply) });
  } catch (error) {
    console.error('Thank-you email failed:', error);
  }

  return answer(200, { ok: true });
};

export const config = {
  path: '/api/send-form',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
