import { validateContactPayload } from '../src/utils/contactValidation.ts';

const DEFAULT_TO_EMAIL = 'mahirashab40@gmail.com';
const DEFAULT_FROM_EMAIL = 'Portfolio Contact <onboarding@resend.dev>';

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON request payload.' }, { status: 400 });
  }

  const validation = validateContactPayload(
    (typeof body === 'object' && body !== null ? body : {}) as Record<string, unknown>
  );

  if (!validation.ok) {
    return Response.json(
      { error: validation.error, fieldErrors: validation.fieldErrors },
      { status: 400 }
    );
  }

  if (validation.honeypot) {
    return Response.json({ message: 'Message received.' }, { status: 200 });
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  if (!resendApiKey) {
    return Response.json(
      {
        error: `Automated email delivery is not configured on this server yet. Please reach out directly at ${toEmail}.`,
      },
      { status: 503 }
    );
  }

  try {
    const { name, email, subject, message } = validation.data;
    const upstream = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: [`Name: ${name}`, `Email: ${email}`, `Subject: ${subject}`, '', 'Message:', message].join('\n'),
      }),
    });

    if (!upstream.ok) {
      return Response.json(
        { error: `Email delivery provider rejected the request. Please write directly to ${toEmail}.` },
        { status: 502 }
      );
    }

    return Response.json(
      { message: 'Thank you. Your message has been sent successfully.' },
      { status: 200 }
    );
  } catch {
    return Response.json(
      { error: `Unexpected server error while sending message. Please email ${toEmail} directly.` },
      { status: 500 }
    );
  }
}
