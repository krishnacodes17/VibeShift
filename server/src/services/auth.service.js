const User = require("../models/user.model")
const bcryptjs = require("bcryptjs");
const { generateToken } = require("./token");

const registerUserService = async (data)=>{
    const {name ,email , password } = data;

    if(!email || !password || !name ){
        throw new Error("all filed is reduired")
    }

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