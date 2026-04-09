const User = require("../models/user.model")
const bcryptjs = require("bcryptjs");
const { generateToken } = require("./token");
const { validateRegister } = require("../validations/auth.validation");

const registerUserService = async (data)=>{
    // Validate input using Zod
    const validation = validateRegister(data);
    if (!validation.success) {
        throw new Error(validation.error);
    }

    const { name, email, password } = validation.data;

    const  existUser = await User.findOne({
        email
    })


    if(existUser){
        throw new Error("user already exists")
    }

    const hashedPassword = await bcryptjs.hash(password,10)


    const user = await new User({
        name,
        email,
        password:hashedPassword
    })

    const token = generateToken(user._id)

    await user.save()

    return{
        id:user._id,
        email:user.email,
        token:token
    }

}



module.exports = {
    registerUserService
}