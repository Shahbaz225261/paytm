import { Link } from "react-router-dom"
export function BottomWarning({lable,bottomText,To}){
    return <div className="flex justify-center  text-sm ">
        <div>
        {lable}
        </div>
        <Link className="underline pl-1 cursor-pointer" to={To}>
            {bottomText}
        </Link>
    </div>
}