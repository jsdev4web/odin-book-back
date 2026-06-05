import express from "express" //imports a module
const app = express(); //app represents the module
import cors from "cors"

app.use(cors({
    origin: [ "http://127.0.0.1:5173", "http://localhost:5173" ],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
}))

import path from "node:path"; // route internal files and folders in os systems

import passport from "passport"; //local auth app
import session from "express-session"; //save cookie session

import {logins} from "./auth/passport.js"
logins(passport);
import bcryptjs from "bcryptjs"

const _dirname = path.resolve //creates a absolute path to working dir

import { indexRouter } from "./routes/indexRouter.js";
import { authRouter } from "./routes/authRouter.js";
import { dashRouter } from "./routes/dashRouter.js"

app.use(express.json()) //auto parse JSON request, req.body woudld not work
app.use(express.urlencoded({ extended: false })); //parse html form data readable

app.use(session({ secret: "cats", resave: false, saveUninitialized: false}));
app.use(passport.initialize());
app.use(passport.session());


app.use("/", indexRouter) //tells the app which router to use 
app.use("/auth", authRouter)
app.use("/dash", dashRouter)


const PORT = 3000; // Port #app works off

app.listen(PORT, (error) => { // tells node what app to listen on
    if (error) {
        throw error
    }
    console.log(`Listening on port ${PORT}`);
});