const mongoose = require('mongoose')
const connectDB=async()=>{
try{
    await mongoose.connect('mongodb+srv://shivanibirajdar920_db_user:Shivani%405050@db.hpw2pec.mongodb.net/sign_up')
    console.log('Database Connected Successfully!!')
}
catch(err){
    console.log('Failed database connection!!')
    console.log(err)
    
}

};
module.exports=connectDB;