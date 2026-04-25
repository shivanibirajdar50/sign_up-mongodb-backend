const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:'shivanibirajdar920@gmail.com',
        pass:'muyq vxbp uwnd mvjm'
    }
})

module.exports=transporter