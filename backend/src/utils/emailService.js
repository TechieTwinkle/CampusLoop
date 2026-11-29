import nodemailer from "nodemailer";

// Create Gmail SMTP transporter
const createTransporter = () => {
  const requiredVariables = [
    "EMAIL_HOST",
    "EMAIL_USER",
    "EMAIL_PASS",
    "EMAIL_FROM",
  ];

  for (const variable of requiredVariables) {
    if (!process.env[variable]) {
      throw new Error(`${variable} is missing from the .env file`);
    }
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: Number(process.env.EMAIL_PORT) === 465,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Send verification OTP email
export const sendVerificationEmail = async (email, otp) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Your CampusLoop Verification Code",

      text: `Your CampusLoop verification code is ${otp}. It expires in 10 minutes.`,

      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 24px; color: #222;">
          <h2>Welcome to CampusLoop!</h2>

          <p>
            Use the verification code below to verify your
            college email address.
          </p>

          <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; padding: 20px; background: #f3f0ff; text-align: center; border-radius: 8px;">
            ${otp}
          </div>

          <p>This code expires in 10 minutes.</p>

          <p>
            If you did not request this code, you can ignore this email.
          </p>

          <p>— Team CampusLoop</p>
        </div>
      `,
    };

    const result = await transporter.sendMail(mailOptions);

    console.log("Verification email sent successfully:", result.messageId);

    return result;

  } catch (error) {
    console.error("Email sending failed:", error.message);
    throw new Error("Unable to send verification email. Please try again.");
  }
};
