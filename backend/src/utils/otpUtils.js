import { createHmac, timingSafeEqual } from "crypto";

// Convert an OTP into a secure hash using a server-side secret
export const hashOTP = (otp) => {
  if (!process.env.OTP_SECRET) {
    throw new Error("OTP_SECRET is missing from the .env file");
  }

  return createHmac("sha256", process.env.OTP_SECRET)
    .update(otp)
    .digest("hex");
};

// Compare the submitted OTP with the stored hash
export const verifyOTP = (submittedOTP, storedHash) => {
  const submittedHash = hashOTP(submittedOTP);

  const submittedBuffer = Buffer.from(submittedHash, "hex");
  const storedBuffer = Buffer.from(storedHash, "hex");

  if (submittedBuffer.length !== storedBuffer.length) {
    return false;
  }

  return timingSafeEqual(submittedBuffer, storedBuffer);
};