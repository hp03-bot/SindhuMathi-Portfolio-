import { stripHeaderInjection } from './security.mjs';

/**
 * Sends admin notification and visitor confirmation emails via Resend API
 * when `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are configured on the server.
 * Gracefully skips without crashing when credentials are omitted in local dev.
 */
export async function sendContactEmails(inquiry) {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
  const ownerName = process.env.PORTFOLIO_OWNER_NAME || 'Sindhumathi K';

  if (!apiKey || !fromEmail) {
    return {
      adminNotified: false,
      visitorConfirmed: false,
      skipped: true,
      reason: 'Email provider credentials are not configured in server environment.',
    };
  }

  const safeSubject = stripHeaderInjection(inquiry.subject);
  const safeName = stripHeaderInjection(inquiry.name);
  const safeEmail = stripHeaderInjection(inquiry.email);

  const sendViaResend = async (body) => {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      throw new Error(`Email provider responded with HTTP ${response.status}`);
    }
  };

  let adminNotified = false;
  let visitorConfirmed = false;

  if (adminEmail) {
    try {
      await sendViaResend({
        from: fromEmail,
        to: [adminEmail],
        reply_to: safeEmail,
        subject: `[Portfolio Inquiry] ${safeSubject}`,
        text: [
          `New inquiry submitted on your portfolio.`,
          ``,
          `Name: ${safeName}`,
          `Email: ${safeEmail}`,
          inquiry.phone ? `Phone: ${stripHeaderInjection(inquiry.phone)}` : null,
          `Subject: ${safeSubject}`,
          `Submitted: ${inquiry.created_at}`,
          ``,
          `Message:`,
          inquiry.message,
        ]
          .filter((line) => line !== null)
          .join('\n'),
      });
      adminNotified = true;
    } catch (err) {
      console.error('[email] Admin notification failed:', err.message);
    }
  }

  try {
    await sendViaResend({
      from: fromEmail,
      to: [safeEmail],
      subject: `Thank you for contacting ${ownerName}`,
      text: [
        `Hi ${safeName},`,
        ``,
        `Thank you for contacting ${ownerName}. Your message ("${safeSubject}") has been received. I will get back to you as soon as possible.`,
        ``,
        `Best regards,`,
        ownerName,
      ].join('\n'),
    });
    visitorConfirmed = true;
  } catch (err) {
    console.error('[email] Visitor confirmation failed:', err.message);
  }

  return { adminNotified, visitorConfirmed, skipped: false };
}
