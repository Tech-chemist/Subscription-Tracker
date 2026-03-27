import express from "express";
import { authRouter } from "./routes/auth.route.js";
import { userRoute } from "./routes/user.route.js";
import { subscriptionRouter } from "./routes/subscripption.routes.js";
import { PORT } from "./config/env.js";
import { connectToDatabase} from "./Database/mongodB.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";
import arcJetMiddleware from "./middlewares/arcjet.middleware.js";


const app = express();

//In built middleWare
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());

//arcjet middleware
app.use(arcJetMiddleware); 

//Routes
app.use('/api/v1/auth' , authRouter);
app.use('/api/v1/users' , userRoute );
app.use('/api/v1/subscription' , subscriptionRouter);


//Custom middleWare
app.use(errorMiddleware);


app.get('/' , (req,res) => res.send("Welcome to my subscription tracker"));

//console.clear(); 

app.listen(PORT , async () => {
  console.log(`Subscription tracker running on http://localhost:${PORT}`);
  await connectToDatabase();
});
export default app;