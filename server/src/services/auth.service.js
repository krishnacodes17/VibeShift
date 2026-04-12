const User = require("../models/user.model")
const bcryptjs = require("bcryptjs");
const { generateToken } = require("./token");

const registerUserService = async (data)=>{


    const { username, email, password } = data;

    const  existUser = await User.findOne({
        email
    }) 

    if(existUser){
        throw new Error("user already exists")
    }

    const hashedPassword = await bcryptjs.hash(password,10)

    const user = await new User({
        username,
        email,
        password:hashedPassword
    })

    const token = generateToken(user._id)

    await user.save()

    return{
        username: user.username,
        id:user._id,
        email:user.email,
        token:token
    }

}

const loginUserService = async (data)=>{

    const {email , password} = data

    const user = await User.findOne({email})

    if(!user){
        throw new Error("User not exists")
    }

    const decode = await bcryptjs.compare(password , user.password)

    if(!decode){
        throw new Error("invalid Password")
    }

    const token = await generateToken(user._id)

    return {
        token:token,
        id:user._id,
        email:user.email,
        username:user.username
    }
}





module.exports = {
    registerUserService,
    loginUserService
}