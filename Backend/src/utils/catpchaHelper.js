const { verify } = require('hcaptcha')

const captchaVerifier = async (secret, token) => {
    if (!secret) {
        throw new Error("HCAPTCHA_SECRET is not configured")
    }
    if (!token) {
        return false
    }

    const data = await verify(secret, token)
    return Boolean(data.success)
}

module.exports = captchaVerifier;