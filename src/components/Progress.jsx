import { useState, useEffect } from "react";

export default function Progress({Timer}){

  const [progressTimer, setProgressTimer] = useState(Timer);

    useEffect(() => {
        const intervalTimer = setInterval(() => {
          setProgressTimer((prevTimer) => prevTimer - 10);
        }, 10);
    
        return () => {
          clearInterval(intervalTimer);
        };
      }, []);
    
    return <progress value={progressTimer} max={Timer} />
    
}