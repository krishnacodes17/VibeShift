const { registerUserService, loginUserService } = require("../services/auth.service")



const registerUsercontroller = async (req,res)=>{
    try {
        const result = await registerUserService(req.body)

        res.cookie("token" , result.token ,{
            httpOnly:true,
            secure:true,
            maxAge: 24*60*60*1000   // 1day

        })

        res.status(201).json({
            success:true,
            message:"user created successfully",
            user:{
                username:result.username ,
                id:result.id,
                email:result.email
            }
        })

    } catch (error) {
        if (error.validationErrors) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: error.validationErrors
            });
        }
        
        const message = error?.message || "An error occurred";
        res.status(400).json({
            success: false,
            message: message
        })
    }
}



const loginUserController = async (req,res)=>{
    try {
        const result = await loginUserService(req.body)

        res.cookie("token", result.token, {
            httpOnly: true,
            secure: true,
            maxAge: 24*60*60*1000   // 1 day
        })

        res.status(200).json({
            success: true,
            message:"user Login successfully",
            user:{
                id:result.id,
                email:result.email,
                username:result.username
            }
        })
    } catch (error) {     
        res.status(400).json({
            success: false,
            message: error?.message || "Invalid credentials"
        })
    }
}


module.exports ={
    registerUsercontroller,
    loginUserController
}