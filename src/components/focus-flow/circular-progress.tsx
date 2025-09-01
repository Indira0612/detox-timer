'use client';

interface CircularProgressProps {
    progress: number;
    strokeWidth?: number;
    size?: number;
}

export function CircularProgress({ progress, strokeWidth = 10, size = 256 }: CircularProgressProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90"
        >
            <circle
                className="text-muted/20"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                fill="transparent"
                r={radius}
                cx={size / 2}
                cy={size / 2}
            />
            <circle
                className="text-primary drop-shadow-[0_2px_4px_rgba(var(--primary-rgb),0.5)] transition-[stroke-dashoffset] duration-300 ease-linear"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                fill="transparent"
                r={radius}
                cx={size / 2}
                cy={size / 2}
                style={{ '--primary-rgb': '22, 143, 143' } as React.CSSProperties}
            />
        </svg>
    );
}
