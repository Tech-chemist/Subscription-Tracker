import mongoose from "mongoose";
const subscriptionSchema = new mongoose.Schema({
    name : {
        type : String,
        required :[ true,"Subscription name is req "],
        minlength : 3,
        trim:true,
        maxlength : 100
    },
    price: {
        type: Number,
        required: [true , 'Price is required'],
        min : [0,'price must be greater than equal to zero'],
        max : [9999, 'price must be less than 9999']
    },
    currency : {
        type: String,
        enum : ['USD','INR','EUR','Others'],
        default : 'INR'
    },
    frequency: {
        type : String,
        enum: ['daily', 'weekly' ,'monthly' , 'yearly']
    },
    cateogary : {
        type : String,
        enum : ['Food', 'Sports' , 'Household' , 'Movies' , 'Entertainment' , 'Others']
    },
    paymentMethod:{
        type: String,
        required:true,
        trim:true
    },
    status:{
        type:String,
        enum : ['active' , 'cancelled' , 'expired'],
        default:'active'
    },
    startDate : {
        type : Date,
        required : true,
        validate : {
            validator : function(v){
                return v <= new Date();
            } ,
            message: "start date must be in the past or now"
        }
    },
    renewalDate : {
        type : Date,
        // required : true,
        validate : {
            validator : function(v){
                return v > this.startDate;
            },
            message: 
            'renewal date must be after start date'
        }
    },
    user : {
        type:mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required: true,
        index : true
    }
} , {timestamps:true});


//Auto-calculate renewal date
subscriptionSchema.pre('save' , function(next) {
    if(!this.renewalDate){
        const renewalPeriod = {
            'daily': 1,
            "weekly": 7,
            "monthly": 30,
            "yearly":365
        }

        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate + 
            renewalPeriod[this.frequency]
        )
    }
    
    if(this.renewalDate < new Date()){
        this.status = 'expired';
    }
    
})

const Subscription = mongoose.model( "Subscription", subscriptionSchema);
export default Subscription;