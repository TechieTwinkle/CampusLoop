import { randomInt } from "crypto";

// Generate a cryptographically secure 6-digit OTP
const generateOTP = () => {
  return randomInt(100000, 1000000).toString();
};

export default generateOTP;