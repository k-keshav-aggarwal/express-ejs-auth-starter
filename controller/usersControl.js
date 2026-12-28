import { usersList } from "../model/userModel.js";
const data = usersList();


export function Home (req,res){
    res.render("HomePage");
}

export function Login (req,res){
    res.render("Login",{data:data});
}

export function SignIn (req,res){
    res.render("Login/SignIn");
}

export function SignUp (req,res){
    res.render("Login/SignUp");
}

export function UserPage (req,res){
    res.render("UserPage", {
    user: {
      name: 'Emma Smith',
      role: 'Software Engineer',
      location: 'Los Angeles, California',
      avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
      skills: ['HTML', 'CSS', 'Dart', 'C++', 'UI Design']
    }
  });

}