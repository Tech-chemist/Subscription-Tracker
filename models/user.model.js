import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Username is required!"],  
    trim: true,  
    minlength: [5, "Username must be at least 5 characters long!"], 
    maxLength : 50 
  },
   email: {
    type: String,
    required: [true, "Email is required!"], 
    unique: true,  
    trim: true,  
    minlength: [5, "Email must be at least 5 characters long!"],  
    maxlength: [254, "Email cannot be longer than 254 characters!"], 
    match: [  
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address!"  
    ],
  },
  password : {
    type: String,
    required:[true, "User password is required"],
    minlength:8
  }
  
} , {timestamps:true});

const User = mongoose.model("User", userSchema);
export default User;