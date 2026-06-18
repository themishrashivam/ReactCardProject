import { useEffect, useState } from "react";


function DigitalClockCard(){
    const [time,setTime]= useState(new Date())

    useEffect(()=>{
        const timer = setInterval(()=>{
            setTime(new Date())
        },1000)
    },[])
    return(
        <div className=" book container col-lg-3 card card-body ">
            <h1 className="text-center">Digital Clock</h1>
            <div className=" orbitron bg-black text-white px-6 py -4 rounded-lg  text-center m-2 p-4">
                {time.toLocaleTimeString()}
            </div>
        </div>
    );
}
export default DigitalClockCard;