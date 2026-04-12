const { registerUserService, loginUserService } = require("../services/auth.service")



const registerUsercontroller = async (req,res)=>{
    try {
        const result = await registerUserService(req.body)

        res.cookie("token" , result.token)

        res.status(201).json({
            success:true,
            message:"user created successfully",
            user:{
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

        res.cookie("token",result.token)

        res.status(200).json({
            success: true,
            message:"user Login successfully",
            user:{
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


module.exports ={
    registerUsercontroller,
    loginUserController
}