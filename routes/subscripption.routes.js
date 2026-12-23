import express from 'express';
import { authorize } from '../middlewares/auth.middleware.js';
import { createSubscription, getAllSubscription, getUserSubscription, removeSubscription } from '../Controller/subscription.controller.js';


const subscriptionRouter = express.Router();

subscriptionRouter.get('/', getAllSubscription);
subscriptionRouter.get('/:userid', authorize , getUserSubscription);
subscriptionRouter.post('/' ,authorize,createSubscription );
subscriptionRouter.delete('/:id' ,authorize , removeSubscription);


export {subscriptionRouter};