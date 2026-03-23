import nodemailer from "nodemailer";
import path from "path";

export const sendCertificateEmail = async ({
  to,
  name,
  course,
  certificateId,
  pdfPath
}) => {

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: `"Certificate Platform" <${process.env.EMAIL_USER}>`,
    to,
    subject: "🎓 Your Course Completion Certificate",
    html: `
      <h2>Congratulations ${name} 🎉</h2>
      <p>You have successfully completed <b>${course}</b>.</p>
      <p>Your certificate ID: <b>${certificateId}</b></p>
      <p>You can also verify it using the QR code in the certificate.</p>
    `,
    attachments: [
      {
        filename: `certificate-${certificateId}.pdf`,
        path: path.join(process.cwd(), pdfPath)
      }
    ]
  };

  await transporter.sendMail(mailOptions);
};