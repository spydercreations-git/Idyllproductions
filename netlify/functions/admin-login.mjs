import { cell, hasMailKey, label, layout, row, sendMail, title } from '../lib/mail.mjs';
import { MINUTES, answer, cleanEmail, codeMatches, fromOurSite, loginCookies, logoutCookies, mayLogIn, newCode } from '../lib/session.mjs';

const html = (code) =>
  layout(`Works for ${MINUTES} minutes`, [
    row(cell(title('Your admin code'), { pad: '36px 18px' })),
    row(cell(
      label('Copy this code and paste it on the admin page') +
        `<div style="margin-top:8px;font-family:Menlo,Consolas,monospace;font-size:32px;line-height:1.3;font-weight:600;user-select:all;-webkit-user-select:all;">${code}</div>`,
      { pad: '28px 18px' }
    )),
    row(cell(`It works for ${MINUTES} minutes, only in the browser that asked for it. Never send it to anyone. If you did not ask for it, you can ignore this email.`)),
  ]);

export default async (request) => {
  if (!fromOurSite(request)) return answer(403, { ok: false });
  if (request.method === 'DELETE') return answer(200, { ok: true }, {}, logoutCookies());
  if (request.method !== 'POST') return answer(405, { ok: false });
  if (!hasMailKey()) return answer(503, { ok: false });

  const input = await request.json().catch(() => null);
  const email = cleanEmail(input?.email);

  // Second step: the code from the email
  if (input?.code !== undefined) return codeMatches(request, email, input.code) ? answer(200, { ok: true }, {}, loginCookies(email)) : answer(401, { ok: false });

  // First step: send a code. Other addresses get the same answer, but no email.
  const { code, cookie } = newCode(email);
  if (mayLogIn(email)) {
    try {
      await sendMail({ to: [email], subject: 'Your Idyll admin code', html: html(code), text: `Your Idyll admin code: ${code}\n\nIt works for ${MINUTES} minutes. Never send it to anyone. If you did not ask for it, you can ignore this email.` });
    } catch (error) {
      console.error('Admin code email failed:', error);
      return answer(502, { ok: false });
    }
  }
  return answer(200, { ok: true }, {}, [cookie]);
};

export const config = {
  path: '/api/admin/login',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
