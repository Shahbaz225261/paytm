import { Heading} from "../components/Heading";
import { InputBox } from "../components/InputBox";
import { SubHeading } from "../components/SubHeading";
import { Button } from "../components/Button";
import { BottomWarning } from "../components/BottomWarning";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode"; 


export function Signup() {
  const navigate = useNavigate();
  const [userName,setUserName]   = useState("");
  const [firstName,setFirstName] = useState("");
  const [lastName,setLastName]   = useState("");
  const [password,setPassword]   = useState(""); 
  return (
    <div className="h-screen bg-slate-300 flex justify-center">
        
        <div className="flex flex-col  justify-center ">
            <div className="w-80 rounded-lg h-max bg-white p-2 border border-slate-400 shadow-xl text-center" >
                <Heading lable={"Sign up"} />
                <SubHeading lable = {"Enter your information to create an account"}/>

                <InputBox prop={(e)=>{
                  setFirstName(e.target.value)
                }} placehold={"john"} lable={"First Name"}></InputBox>
                <InputBox prop={(e)=>{
                  setLastName(e.target.value)
                }}  placehold={"joe"} lable={"Last Name"}></InputBox>
                <InputBox prop={(e)=>{
                  setUserName(e.target.value)
                }}  placehold={"xyz@gmail.com"} lable={"Email"}></InputBox>
                <InputBox prop={(e)=>{
                  setPassword(e.target.value)
                }}  placehold={"@$##31#!#"} lable={"Password"}></InputBox>

                <Button onClick={async()=>{
                  const response = await axios.post("http://localhost:3000/api/v1/user/signup",{
                    username:userName,
                    password:password,
                    firstname:firstName,
                    lastname:lastName
                  })

                  
                const token = response.data.token;
                localStorage.setItem("token", token);
                const decoded = jwtDecode(token);
                localStorage.setItem("userId", decoded.userId);
              
              const response2 = await axios.get("http://localhost:3000/api/v1/account/balance", {
                headers: {
                  Authorization: "Bearer " + localStorage.getItem("token")
                }
              });
              const balance = response2.data.Balance;
              localStorage.setItem("balance", balance);
              
                navigate('/dashboard');
                }} lable={"Sign in"} />
                <div className="pt-4">
                  <BottomWarning lable={"Already have an account?"} bottomText="Sign in" To = "/signin" />
                </div>
            </div>

        </div>
      
    </div>
  );
}

