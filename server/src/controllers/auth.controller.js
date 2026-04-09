const { registerUserService } = require("../services/auth.service")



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
        const message = error?.message || "An error occurred";
        res.status(400).json({
            success:false,
            message: message
        })
    }
}



module.exports ={
    registerUsercontroller
}