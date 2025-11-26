import { useEffect,useState } from "react";
export default function ProgressBar({timer}) {
  const [remaniningTime, setRemaniningTime] = useState(timer);
   useEffect(() => {
      const Interval = setInterval(() => {
        console.log("interval");
        setRemaniningTime((prevTimer) => prevTimer - 10);
      }, 10);
      return () => {
        clearInterval(Interval);
      };
    }, []);

    return <progress value={remaniningTime} max={timer}/>
}
