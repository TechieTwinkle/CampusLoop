import "dotenv/config";
import { sendVerificationEmail } from "./src/utils/emailService.js";

const testEmail = async () => {
  try {
    const recipient = process.env.TEST_EMAIL;

    if (!recipient) {
      throw new Error("TEST_EMAIL is missing from the .env file");
    }

    await sendVerificationEmail(recipient, "123456");

    console.log("CampusLoop test email sent successfully!");
  } catch (error) {
    console.error("Test failed:", error.message);
    process.exitCode = 1;
  }
};

testEmail();
