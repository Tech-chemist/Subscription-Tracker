import aj from '../config/arcjet.js';

const arcJetMiddleware = async (req,res,next)=> {
    try{
        const decision = await aj.protect(req , {"requested": 3});
        if(decision.isDenied()){
            if(decision.reason.isRateLimit()){
                return res.status(429).json({
                    success : false ,
                    message : "Rate Limit exceeded"
                })
            }
            if(decision.reason.isBot()){
                return res.status(403).json({
                    success : false , 
                    message : "Bot detected"
                })
            }
            return res.status(403).json({
                message : "Access denied",
                success:false
            })
        }
        next();
    }catch(err){
        console.log((`Arcjet middleware error: ${err} `));
        next(err);
    }
}

export default arcJetMiddleware