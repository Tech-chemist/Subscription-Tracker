import Subscription from "../models/subscription.model.js";

export const createSubscription = async (req, res, next) => { 
    try { 
        const dict = {
            ...req.body, 
            user: req.user._id,
        }
        const sub = await Subscription.create(dict);

        res.status(201).json({
            success: true, 
            data: sub
        });

    }catch(error) {
        console.error("Error creating subscription:", error.message);
        next(error); 
    }
}

export const getUserSubscription = async (req,res,next) => {
    try{
        if(   req.params.userid !== req.user.id){
            const err= new Error(`You are not the owner of this account ${req.user._id} , ${req.params.id}`);
            err.status=404;
            throw err;
        }
        const subs= await Subscription.find({user : req.params.userid});

        res.status(200).json({
            success: true,
            data : subs
        })

    }catch(error){
        next(error);
    }
}

export const getAllSubscription = async (req,res,next) => {
    try{
        const subs= await Subscription.find();
        res.status(200).json({
            success: true,
            data : subs
        })
    }catch(error){
        next(error);
    }
}

export const removeSubscription = async (req,res,next) => {
   try{
    const id = req.params.id;
    const sub = await Subscription.findById(id);

    if(!sub){
        const error = new Error("Subscription does not exist");
        error.status= 404;
        throw error;
    }

    if(sub.user.toString() !== req.user.toString()){
        const error = new Error("Not your subscription");
        error.status= 400;
        throw error;
    }
    await Subscription.findByIdAndDelete(id);

    res.status(200).json({
        success:true ,
        message : "Subscription was deleted"
    })

   }catch(error){
    next(error);
   }

}