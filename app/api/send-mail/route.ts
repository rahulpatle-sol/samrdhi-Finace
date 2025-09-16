import nodemailer from "nodemailer";

export async function POST(req) {
  const { user } = await req.json();

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.ADMIN_EMAIL,
      pass: process.env.ADMIN_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Khata App" <${process.env.ADMIN_EMAIL}>`,
    to: process.env.ADMIN_EMAIL,
    subject: "User Login Alert",
    text: `User ${user.email} logged in.`,
  });

  return new Response(JSON.stringify({ success: true }), { status: 200 });
}
