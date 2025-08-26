import { useEffect, useState } from "react";


export default function QuestionTimer({ timeout, onTimeout, mode }) {
    const [remainingTime, setRemainingTime] = useState(timeout);
    useEffect(() => {
        const timer = setTimeout(onTimeout, timeout);
        return () => clearTimeout(timer);
    }, [onTimeout, timeout]);

    useEffect(() => {
        const id = setInterval(() => {
            setRemainingTime(prev => prev - 10);
        }, 10);

        return () => clearTimeout(id);
    }, []);


    return <progress
        id="question-time"
        max={timeout}
        value={remainingTime}
        className={mode}>
    </progress>

}