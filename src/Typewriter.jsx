import React, { useState, useEffect, useRef } from 'react';

const Typewriter = ({ text, speed = 50, delay = 0, className = '', style = {} }) => {
    const [displayText, setDisplayText] = useState('');
    const [started, setStarted] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        const startTimeout = setTimeout(() => {
            setStarted(true);
        }, delay);

        return () => clearTimeout(startTimeout);
    }, [delay, isVisible]);

    useEffect(() => {
        if (!started) return;

        let i = 0;
        const intervalId = setInterval(() => {
            setDisplayText((prev) => {
                if (i < text.length) {
                    i++;
                    return text.substring(0, i);
                }
                clearInterval(intervalId);
                return prev;
            });
        }, speed);

        return () => clearInterval(intervalId);
    }, [text, speed, started]);

    return (
        <span ref={elementRef} className={className} style={{ ...style, display: 'inline-block' }}>
            {displayText}
            <span className="animate-pulse">|</span>
        </span>
    );
};

export default Typewriter;
