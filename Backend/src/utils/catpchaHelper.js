const {verify} = require('hcaptcha')


const captchaVerifier = async (secret, token) => {
    
    verify(secret, token)
    .then((data) => {
        return data.success ;
}).catch((err) => {throw(err)})

}

module.exports = captchaVerifier;