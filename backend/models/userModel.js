//import
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const validator = require("validator");

const Schema = mongoose.Schema;

const userSchema = new Schema(
    {
        email:{type:String, required:true, unique:true},
        password:{type:String, required:true}
    }
);

// static method signup

userSchema.statics.signup = async function(email,password){

    // Basic check
    if(!email||!password){
        throw Error("All field must be filled!")
    }

    // validation
    if(!validator.isEmail(email)){
        // placeholder: example123@email.com
        throw Error("Enter a valid email!")
    }

    if(!validator.isStrongPassword(password)){
        throw Error("Password is not strong enough...")
    }


    // check if user record already exists in db
    // null | mongoose document : 
    // jo ki Object hai user type ka user type hum khud define kar satke hai 
    // interface bana kar kyunki user ek entity hai

     // exists true hai matlab is email se pehli hi user record hai in db
    // null hai matlab aap new user record bana skte hai iss email se...
    // throw kiya kyunki res object ka access nahi hai 
   
    const exists = await this.findOne({email}); 
     
    if(exists){ 
        throw Error("Email already in use") 
    }

    const salt =  await bcrypt.genSalt(10) // number of rounds or cost of salt default value is 10;
 
    const hash = await bcrypt.hash(password,salt);

    // now saving the user document in the database

    const user = await this.create({email,password:hash})

    return user // because we gonna call this function from eslewhere it's gonna return the user
}


// static method login
userSchema.statics.login = async function(email,password){
   
    if(!email||!password){
        throw Error("error: all field must be filled!")
    }

    const user = await this.findOne({email});

    if(!user){
        throw Error("Incorrect Email");
    }

    const hashedPassword = user.password;

    const match = await bcrypt.compare(password,hashedPassword) // boolean (true when matched) 

    if(!match){
        throw Error("Incorrect Password");
    }

    return user;
}


module.exports = mongoose.model("User",userSchema);


// npm install bcrypt : for password hashing, security and provides time if ever the hacker breach user data through bruteforce
// users have time to change their passwords
// salt helps to make a unique hash even if two user are using same password
