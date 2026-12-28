import express from 'express';
import { Home, Login, SignIn , SignUp , UserPage } from './controller/usersControl.js';

const app = express();
app.set("view engine", "ejs");

app.get("/",    Home);
app.get("/Home",    Home);
app.get("/Login",   Login);
app.get("/SignIn",  SignIn);
app.get("/SignUp",  SignUp);
app.get("/UserPage",UserPage);

app.listen(8080,()=>{
    console.log("Server is running ...");
});