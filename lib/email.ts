import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface TicketEmailData {
  to: string;
  buyerName: string;
  eventTitle: string;
  eventDate: string;
  eventLocation: string;
  ticketNumber: string;
  qrCode: string;
}

export async function sendTicketEmail(data: TicketEmailData): Promise<void> {
  const { to, buyerName, eventTitle, eventDate, eventLocation, ticketNumber, qrCode } = data;

  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === "re_placeholder") {
    console.log("[Email mock] Ticket email would be sent to:", to);
    return;
  }

  await resend.emails.send({
    from: process.env.EMAIL_FROM || "SENGZ <tickets@sengz.com>",
    to,
    subject: `Your Ticket for ${eventTitle} – SENGZ`,
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your SENGZ Ticket</title>
</head>
<body style="margin:0;padding:0;font-family:'Helvetica Neue',Arial,sans-serif;background:#f4f0ff;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f0ff;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(79,0,128,0.12);">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#4F0080,#7B00BF);padding:40px;text-align:center;">
              <h1 style="color:#F5A623;font-size:36px;margin:0;letter-spacing:4px;font-weight:900;">SENGZ</h1>
              <p style="color:#e8d0ff;margin:8px 0 0;font-size:14px;">Your Trusted Event Ticketing Platform</p>
            </td>
          </tr>
          <!-- Greeting -->
          <tr>
            <td style="padding:32px 40px 0;">
              <h2 style="color:#1a0533;margin:0 0 8px;font-size:22px;">Hi ${buyerName}! 🎉</h2>
              <p style="color:#555;margin:0;font-size:15px;line-height:1.6;">
                Your ticket for <strong>${eventTitle}</strong> is confirmed. Show the QR code below at the entrance.
              </p>
            </td>
          </tr>
          <!-- Event Details -->
          <tr>
            <td style="padding:24px 40px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f0ff;border-radius:12px;padding:20px;">
                <tr>
                  <td style="padding:8px 0;">
                    <span style="color:#4F0080;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Event</span>
                    <p style="color:#1a0533;font-size:18px;font-weight:700;margin:4px 0 0;">${eventTitle}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 0;">
                    <span style="color:#4F0080;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Date & Time</span>
                    <p style="color:#333;font-size:15px;margin:4px 0 0;">${eventDate}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 0;">
                    <span style="color:#4F0080;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Location</span>
                    <p style="color:#333;font-size:15px;margin:4px 0 0;">${eventLocation}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 0;">
                    <span style="color:#4F0080;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Ticket #</span>
                    <p style="color:#333;font-size:15px;font-family:monospace;margin:4px 0 0;">${ticketNumber}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- QR Code -->
          <tr>
            <td style="padding:0 40px 32px;text-align:center;">
              <p style="color:#4F0080;font-weight:700;font-size:14px;text-transform:uppercase;letter-spacing:1px;margin-bottom:16px;">Scan at Entry</p>
              <img src="${qrCode}" alt="Ticket QR Code" width="200" height="200" style="border-radius:12px;border:4px solid #4F0080;" />
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#1a0533;padding:24px 40px;text-align:center;">
              <p style="color:#e8d0ff;margin:0;font-size:13px;">Questions? Call us: <strong style="color:#F5A623;">+232 79 711525</strong></p>
              <p style="color:#8866aa;margin:8px 0 0;font-size:12px;">© 2024 SENGZ. All rights reserved.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `,
  });
}
