export function Button({onClick,lable}){
    return <div>
        <div className="p-2 space-y-2">
        <button onClick={onClick}  className="w-full relative h-10 overflow-hidden rounded-lg bg-neutral-950 px-5  text-white transition-all duration-200 hover:bg-neutral-800 hover:ring-offset-2 active:ring-2 active:ring-neutral-800">{lable}</button>
        </div>
    </div>
}


