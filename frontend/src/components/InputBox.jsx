export function InputBox({prop,lable,placehold}){
    return <div className="flex flex-col p-2">
        <div className="text-left text-sm font-medium py-2"   >
            {lable}
        </div>
        <input onChange={prop} placeholder={placehold} className="rounded-lg h-9 p-2 border border-slate-200" type="text" />  
    </div>
}