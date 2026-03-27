import express from 'express';
import { getUser, getUsers } from '../Controller/user.controller.js';
import { authorize } from '../middlewares/auth.middleware.js';
const userRoute = express.Router();


userRoute.get('/', getUsers);
userRoute.get('/:id', authorize, getUser);

userRoute.post('/' , (req,res)=>{
    res.send({title: "create new user"});
});
userRoute.put('/:id' , (req,res)=>{
    res.send({title: "Update user"});
});
userRoute.delete('/:id' , (req,res)=>{
    res.send({title: "Delete user"});
});
export {userRoute};