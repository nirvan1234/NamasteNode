const validator = require("validator");

const validateSignUpData = (req) =>{
    const {password, email , name} = req.body;

    if(!name){
      const error = new Error("Name is not Valid")
      error.statusCode = 400;
      throw error;
    }else if(!validator.isEmail(email)){
        const error = new Error("Email is not Valid")
        error.statusCode = 400;
        throw error;
    }else if(!validator.isStrongPassword(password)){
        const error = new Error("Please Enter a strong Password")
        error.statusCode = 400;
        throw error;
    }

}

const validateEditProfileData = (req) =>{
    const { email , name} = req.body;

    if(!name){
      throw new Error("Name is not Valid")
    }else if(!validator.isEmail(email)){
        throw new Error("Email is not Valid")
    }

}

module.exports = {
    validateSignUpData,
    validateEditProfileData
}