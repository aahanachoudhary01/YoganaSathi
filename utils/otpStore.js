// Temporary in-memory OTP storage
// Format: { "phoneNumber": { otp: "1234", expiresAt: timestamp } }

const otpStore = new Map();

function generateOTP() {
    return Math.floor(1000 + Math.random() * 9000).toString(); // 4-digit OTP
}

function saveOTP(phone, otp) {
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
    otpStore.set(phone, { otp, expiresAt });
}

function verifyOTP(phone, otp) {
    const record = otpStore.get(phone);
    if (!record) return false;
    if (Date.now() > record.expiresAt) {
        otpStore.delete(phone);
        return false;
    }
    if (record.otp !== otp) return false;

    otpStore.delete(phone); // OTP used, remove it
    return true;
}

module.exports = { generateOTP, saveOTP, verifyOTP };