"use client"
import { useEffect, useState, useCallback, useRef } from "react";

function CountDown(lastDate) {
    const [showDate, setDate] = useState(0);
    const [showHour, setHour] = useState(0);
    const [showMinute, setMinute] = useState(0);
    const [showSecound, setDateSecound] = useState(0);
    const timerRef = useRef(null);
    
    // count Down
    const provideDate = new Date(lastDate);
    // format date
    const year = provideDate.getFullYear();
    const month = provideDate.getMonth();
    const date = provideDate.getDate();
    const hours = provideDate.getHours();
    const minutes = provideDate.getMinutes();
    const seconds = provideDate.getSeconds();

    // date calculation logic
    const _seconds = 1000;
    const _minutes = _seconds * 60;
    const _hours = _minutes * 60;
    const _date = _hours * 24;

    // interval function
    const startInterval = useCallback(() => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
        }
        
        timerRef.current = setInterval(() => {
            const now = new Date();
            const distance =
                new Date(year, month, date, hours, minutes, seconds).getTime() -
                now.getTime();
            if (distance < 0) {
                clearInterval(timerRef.current);
                timerRef.current = null;
                return;
            }
            setDate(Math.floor(distance / _date));
            setMinute(Math.floor((distance % _hours) / _minutes));
            setHour(Math.floor((distance % _date) / _hours));
            setDateSecound(Math.floor((distance % _minutes) / _seconds));
        }, 1000);
    }, [year, month, date, hours, minutes, seconds, _date, _hours, _minutes, _seconds]);

    // effect
    useEffect(() => {
        if (lastDate !== "") {
            startInterval();
        }
        
        // Cleanup function to clear interval
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [lastDate, startInterval]);
    
    return { showDate, showHour, showMinute, showSecound };
}

export default CountDown;