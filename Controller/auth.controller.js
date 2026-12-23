import mongoose from "mongoose";
import User from '../models/user.model.js'
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";


export const signUp = async(req,res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try{
        const {name, email,password} = req.body;
        const existingUser = await User.findOne({email});

        if(existingUser){
            const error= new Error("User already exist");
            error.statusCode= 409;
            throw error;
        }        

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password , salt);


        const NewUser =await User.create([{name , email ,password: hashedPassword}] , {session});
        const token = jwt.sign({userId : NewUser[0]._id }, JWT_SECRET , {expiresIn: JWT_EXPIRES_IN} );
        await session.commitTransaction();
        session.endSession();

        res.status(201).json({
            success : true,
            message: "USER CREATED SUCCESSFULLY",
            data : {token ,user: NewUser[0]}
        });


    }catch (err){
        await session.abortTransaction();
        session.endSession();
        next(err);
    }


}

export const signIn = async(req,res, next) => {
    try{
        const {email , password} = req.body;
        const ourUser = await User.findOne({email});
        if(!ourUser){
            const error= new Error("User not found");
            error.statusCode = 404;
            throw error;
        }
        const isPasswordValid =await bcrypt.compare(password , ourUser.password);
        if(!isPasswordValid){
            const error= new Error("Password Invalid");
            error.statusCode= 401;
            throw error;
        }
        const token = jwt.sign({userId: ourUser._id} , JWT_SECRET , {expiresIn: JWT_EXPIRES_IN});

        res.status(200).json({
            success : true,
            message : "User signed in successfully",
            data : {
                token , 
                ourUser
            }
        });
    

    }catch(err){
        next(err);
    }

    next();
}

export const signOut = async (req, res, next) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        res.status(200).json({
            success: true,
            message: "User signed out successfully"
        });

    } catch (err) {
        next(err);
    }
};