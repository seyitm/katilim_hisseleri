const nodemailer = require('nodemailer');
const config = require('../config');

let transporter;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: config.smtp.auth.user
        ? { user: config.smtp.auth.user, pass: config.smtp.auth.pass }
        : undefined,
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 5000,
    });
  }
  return transporter;
}

async function sendMagicLink(to, link) {
  const mail = getTransporter();

  await mail.sendMail({
    from: config.smtp.from,
    to,
    subject: 'Katılım Hisseleri — Giriş Bağlantınız',
    text: `Giriş yapmak için bu bağlantıya tıklayın:\n\n${link}\n\nBu bağlantı 15 dakika geçerlidir.`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;">
        <h2 style="color:#059669;">Katılım Hisseleri</h2>
        <p>Giriş yapmak için aşağıdaki butona tıklayın:</p>
        <a href="${link}" style="display:inline-block;background:#059669;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">
          Giriş Yap
        </a>
        <p style="margin-top:16px;color:#6b7280;font-size:14px;">Bu bağlantı 15 dakika geçerlidir. Eğer giriş isteği siz yapmadıysanız bu e-postayı görmezden gelebilirsiniz.</p>
      </div>
    `,
  });
}

module.exports = { sendMagicLink };
