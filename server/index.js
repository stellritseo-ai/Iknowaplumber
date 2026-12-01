import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');

const app = express();
const PORT = Number(process.env.PORT || 3055);

app.use(express.json({ limit: '50kb' }));

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createTransporter() {
  const host = process.env.SMTP_HOST || 'smtppro.zoho.com';
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = String(process.env.SMTP_SECURE ?? 'true').toLowerCase() === 'true';
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error('Missing SMTP_USER or SMTP_PASS in .env');
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

const FORM_SOURCES = {
  '1c1e3c2': 'Home Page — Request a Quote',
  '37be2de': 'Contact Us Page — Get In Touch',
  '04dae3b': 'Free Estimate Page — Request Free Estimate',
};

const FIELD_LABELS = {
  name: 'First Name / Name',
  field_0a23c5f: 'Last Name',
  field_f178d61: 'Last Name',
  email: 'Email Address',
  field_46c1de4: 'Phone Number',
  field_dc934c2: 'Phone Number',
  field_c8f5fbb: 'Address',
  field_3340c8e: 'Selected Service',
  field_78bd0ac: 'Selected Service',
  field_83ae026: 'Selected Service',
  message: 'Message',
  field_271707c: 'Message',
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/contact', async (req, res) => {
  try {
    const body = req.body || {};
    const formId = String(body.form_id || '').trim();
    const formName =
      FORM_SOURCES[formId] ||
      (body.referer_title ? `${body.referer_title} Form` : 'Website Contact Form');

    // Collect normalized fields from form_fields[...] keys or direct keys
    const entries = [];
    let visitorEmail = '';
    let visitorName = '';

    for (const [rawKey, rawVal] of Object.entries(body)) {
      if (['post_id', 'form_id', 'referer_title', 'queried_id', 'page_url'].includes(rawKey)) {
        continue;
      }
      const match = rawKey.match(/^form_fields\[(.+)\]$/);
      const fieldKey = match ? match[1] : rawKey;
      const value = String(rawVal ?? '').trim();
      if (!value) continue;

      const label = FIELD_LABELS[fieldKey] || fieldKey;
      if (fieldKey === 'email') visitorEmail = value;
      if (fieldKey === 'name') visitorName = value;
      entries.push({ label, value });
    }

    if (!visitorEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitorEmail)) {
      return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
    }

    if (entries.length === 0) {
      return res.status(400).json({ ok: false, error: 'Form submission is empty.' });
    }

    const transporter = createTransporter();
    const mailTo = process.env.MAIL_TO || process.env.SMTP_USER;
    const fromName = process.env.MAIL_FROM_NAME || 'I Know A Plumber, INC Website';
    const subject = `New Submission: ${formName}${visitorName ? ` — ${visitorName}` : ''}`;

    const textLines = [
      `New form submission from I Know A Plumber, INC`,
      `Form: ${formName}`,
      body.page_url ? `Page: ${body.page_url}` : null,
      `Submitted: ${new Date().toISOString()}`,
      '',
      ...entries.map((e) => `${e.label}: ${e.value}`),
    ].filter((line) => line !== null);

    const htmlRows = entries
      .map(
        (e) => `
          <tr>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ebf5;font-weight:600;color:#103E4E;width:180px;vertical-align:top;">${escapeHtml(e.label)}</td>
            <td style="padding:10px 14px;border-bottom:1px solid #e6ebf5;color:#02002A;white-space:pre-wrap;">${escapeHtml(e.value)}</td>
          </tr>`
      )
      .join('');

    const htmlBody = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
        <div style="background:#0B72B9;color:#ffffff;padding:18px 22px;">
          <h2 style="margin:0;font-size:18px;">I Know A Plumber, INC — New Website Inquiry</h2>
          <p style="margin:6px 0 0;font-size:13px;opacity:0.9;">${escapeHtml(formName)}</p>
        </div>
        <div style="padding:18px 22px;background:#ffffff;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            ${htmlRows}
          </table>
          ${
            body.page_url
              ? `<p style="margin:16px 0 0;font-size:12px;color:#64748b;">Submitted from: ${escapeHtml(body.page_url)}</p>`
              : ''
          }
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${fromName}" <${process.env.SMTP_USER}>`,
      to: mailTo,
      replyTo: visitorEmail,
      subject,
      text: textLines.join('\n'),
      html: htmlBody,
    });

    return res.json({ ok: true, message: 'Message sent successfully.' });
  } catch (err) {
    console.error('[mail-error]', err?.message || err);
    return res.status(500).json({
      ok: false,
      error: 'Unable to send your message right now. Please call us at (832) 427-1674.',
    });
  }
});

// Serve built React app in production
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
    return res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Mail API server listening on http://localhost:${PORT}`);
});
