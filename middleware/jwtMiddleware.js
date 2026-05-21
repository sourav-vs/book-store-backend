const jwt=require('jsonwebtoken')

const jwtMiddleware=(req,res,next)=>{
    console.log("inside jwt controller");
    const token=req.headers.authorization?.split(" ")[1]
    try{
        const jwtResponse=jwt.verify(token,process.env.JWT_PASSWORD)
        console.log(jwtResponse);
        req.payload=jwtResponse.userId
        next()
    }catch(err){
        res.status(401).json("invalid token",err)
    }
}

module.exports=jwtMiddleware