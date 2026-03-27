import express from 'express';
import { authorize } from '../middlewares/auth.middleware.js';
import { createSubscription, getAllSubscription, getUserSubscription, removeSubscription } from '../Controller/subscription.controller.js';


const subscriptionRouter = express.Router();

subscriptionRouter.get('/', getAllSubscription);
subscriptionRouter.get('/:userid', authorize , getUserSubscription);
subscriptionRouter.post('/' ,authorize,createSubscription );
subscriptionRouter.delete('/:id' ,authorize , removeSubscription);

subscriptionRouter.put('/:id', );


subscriptionRouter.post('/user/:id' , (req,res)=> {
    res.send({title: "get all user subscription"});
});

subscriptionRouter.put('/:id/cancel' , (req,res)=>{
    res.send({title: "CANCEL all subscription"});
});

subscriptionRouter.get('/upcoming-renewals',(req,res)=>{
    res.send({title: "get upcoming renewals"});
});



export {subscriptionRouter};