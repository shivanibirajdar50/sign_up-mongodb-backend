const User = require('../models/User');
const bcrypt = require('bcrypt');

const transporter =require('../utils/mail')
const welcomeTemplate=require('../templates/welcomeTemplate')

exports.register = async (req, res) => {
  try {
    const { fullName, emailAddress, mobileNo, password } = req.body;
    
    const userExists = await User.findOne({ emailAddress: emailAddress });
    if (userExists) {
      return res.json({ status: false, message: 'User already exists !!' });
    }
    
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      fullName: fullName,
      emailAddress: emailAddress,
      mobileNo: mobileNo,
      password: hashPassword
    });



     await transporter.sendMail({
      from:'"Node JS Application"<snehahallure@gmail.com>',
      to:emailAddress,
      subject:'Node JS Template Class',
      html:welcomeTemplate(fullName)
    })


    
    res.json({ status: true, message: 'User registered successfully !!' });
  } catch(err) {
    console.log(err);
    res.json({ status: false, message: 'Something went wrong' });
  }
};

exports.login = async(req,res) => {
  try{
    //userName,password -> req.body
    //userName -> emailaddress-> users -> exist
    //if exists then we will verify the password
    const { userName, password } = req.body;
    
    const userExists = await User.findOne({ emailAddress: userName});
    if (!userExists) {
      return res.json({ status: false, message: 'User not exists !!' });
    }
    const isMatch = await bcrypt.compare(password,userExists.password)
    if(isMatch){
      res.json({status:true,message:'Login successful !!'})
    } else {
      res.json({status:false,message:'Wrong password !!'})
    }


  }catch(err){
    console.log(err)
    res.json({status:false,message:'Something went wrong'})
  }

}