import { useEffect, useState } from "react"

function Timer(){
    const [count, setCount] = useState(0);
    useEffect(()=>{
        const intervalId = setInterval(()=>{
            setCount((prev)=>{
                if(prev===60){
                    return 0
                }
                return prev+1;
            })
        },1000)
        return () => clearInterval(intervalId);
    },[])
    return(
        <div>
            <h1>{count}</h1>
        </div>
    )
}

export default Timer