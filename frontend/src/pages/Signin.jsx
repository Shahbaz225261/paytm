import { Heading } from "../components/Heading";
import { SubHeading } from "../components/SubHeading";
import { InputBox } from "../components/InputBox";
import { Button } from "../components/Button";
import { BottomWarning } from "../components/BottomWarning";
export function Signin(){
    return <div className="flex justify-center h-screen  bg-slate-300 ">
       <div className="flex flex-col justify-center">
            <div className="w-80 h-max bg-white border border-slate-400 shadow-xl rounded-lg p-2 px-4 text-center">
                <Heading lable={"Sign in"}/>
                <SubHeading lable={"Enter your credentials to access your account"}/>
                <InputBox lable={"Email"} placehold={"xyz@gmail.com"} />
                <InputBox lable={"Password"} placehold={"##@$@#%"} />
                <Button lable={"Sign In"} />
                <div className="pt-2">
                    <BottomWarning lable={"Don't have an account?"}  bottomText={"Sign up"} To={"/signup"}/>
                </div>
            </div>
       </div>
    </div>
}