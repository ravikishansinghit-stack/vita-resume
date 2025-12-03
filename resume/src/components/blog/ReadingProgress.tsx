import { useEffect, useState } from 'react';

interface ReadingProgressProps {
    target?: React.RefObject<HTMLElement>;
}

export default function ReadingProgress({ target }: ReadingProgressProps) {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateProgress = () => {
            const element = target?.current || document.documentElement;
            const scrollTop = window.scrollY;
            const scrollHeight = element.scrollHeight - window.innerHeight;
            const scrollProgress = (scrollTop / scrollHeight) * 100;
            const currentProgress = Math.min(100, Math.max(0, scrollProgress));

            setProgress(currentProgress);
            setIsVisible(scrollTop > 100); // Only show after scrolling a bit
        };

        window.addEventListener('scroll', updateProgress);
        updateProgress();

        return () => window.removeEventListener('scroll', updateProgress);
    }, [target]);

    if (!isVisible) return null;

    return (
        <div className="fixed top-0 left-0 w-full h-1.5 bg-slate-100 z-50">
            <div
                className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-150 ease-out relative"
                style={{ width: `${progress}%` }}
            >
                <div className="absolute right-0 top-2 bg-slate-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded transform translate-x-1/2 shadow-sm">
                    {Math.round(progress)}%
                </div>
            </div>
        </div>
    );
}
