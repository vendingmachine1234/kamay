import React, { useMemo, useState } from 'react';
import type { Activity } from '../../types';

interface AnalyticsChartProps {
    activities: Activity[];
}

interface ChartData {
    label: string;
    bookings: number;
    signups: number;
}

// Helper function to create SVG path data for an area chart
const generateAreaPath = (data: number[], maxValue: number, width: number, height: number): string => {
    if (data.length <= 1) return `M0,${height} L${width},${height} Z`;
    const stepX = width / (data.length - 1);
    const points = data.map((value, index) => {
        const x = index * stepX;
        const y = height - (value / maxValue) * height;
        return `${x},${y}`;
    });
    return `M0,${height} L${points.join(' L')} L${width},${height} Z`;
};

// Helper function to create SVG path data for a line chart
const generateLinePath = (data: number[], maxValue: number, width: number, height: number): string => {
    if (data.length <= 1) return `M0,${height - (data[0] / maxValue) * height} L${width},${height - (data[0] / maxValue) * height}`;
    const stepX = width / (data.length - 1);
    const points = data.map((value, index) => {
        const x = index * stepX;
        const y = height - (value / maxValue) * height;
        return `${x},${y}`;
    });
    return `M${points.join(' L')}`;
};

const AnalyticsChart: React.FC<AnalyticsChartProps> = ({ activities }) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const chartData = useMemo<ChartData[]>(() => {
        const data: ChartData[] = [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            data.push({
                label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                bookings: 0,
                signups: 0,
            });
        }

        activities.forEach(activity => {
            const activityDate = new Date(activity.timestamp);
            activityDate.setHours(0, 0, 0, 0);
            
            const diffDays = Math.floor((today.getTime() - activityDate.getTime()) / (1000 * 60 * 60 * 24));

            if (diffDays >= 0 && diffDays < 7) {
                const index = 6 - diffDays;
                if (activity.type === 'booking') {
                    data[index].bookings += 1;
                } else if (activity.type === 'signup') {
                    data[index].signups += 1;
                }
            }
        });
        return data;
    }, [activities]);

    const maxValue = useMemo(() => {
        const max = Math.max(1, ...chartData.map(d => Math.max(d.bookings, d.signups)));
        return Math.max(5, Math.ceil(max / 5) * 5);
    }, [chartData]);
    
    const yAxisLabels = useMemo(() => {
        if (maxValue === 0) return [0, 1, 2, 3, 4, 5];
        return [0, maxValue * 0.25, maxValue * 0.5, maxValue * 0.75, maxValue].map(v => Math.round(v));
    }, [maxValue]);

    const chartWidth = 500;
    const chartHeight = 200;
    
    const bookingsData = chartData.map(d => d.bookings);
    const signupsData = chartData.map(d => d.signups);

    const bookingAreaPath = generateAreaPath(bookingsData, maxValue, chartWidth, chartHeight);
    const bookingLinePath = generateLinePath(bookingsData, maxValue, chartWidth, chartHeight);
    const signupAreaPath = generateAreaPath(signupsData, maxValue, chartWidth, chartHeight);
    const signupLinePath = generateLinePath(signupsData, maxValue, chartWidth, chartHeight);

    const renderTooltip = () => {
        if (hoveredIndex === null || !chartData[hoveredIndex]) return null;

        const data = chartData[hoveredIndex];
        const stepX = chartWidth / (chartData.length - 1);
        const x = hoveredIndex * stepX;
        const bookingY = chartHeight - (data.bookings / maxValue) * chartHeight;
        const signupY = chartHeight - (data.signups / maxValue) * chartHeight;

        return (
            <g className="pointer-events-none transition-opacity" style={{ opacity: 1 }}>
                <line x1={x} y1="0" x2={x} y2={chartHeight} stroke="#A1A1AA" strokeWidth="1" strokeDasharray="3,3" />
                <circle cx={x} cy={bookingY} r="4" fill="#6D4C41" stroke="white" strokeWidth="2" />
                <circle cx={x} cy={signupY} r="4" fill="#BCAAA4" stroke="white" strokeWidth="2" />
                <g transform={`translate(${x > chartWidth / 2 ? x - 130 : x + 20}, 10)`}>
                    <rect x="0" y="0" width="110" height="60" rx="4" fill="white" className="shadow-lg" stroke="#E5E7EB"/>
                    <text x="10" y="20" fontSize="12" fill="#6B7280">{data.label}</text>
                    <g transform="translate(10, 38)">
                        <circle cx="0" cy="0" r="4" fill="#6D4C41" />
                        <text x="10" y="4" fontSize="12" fill="#333" fontWeight="bold">
                            {data.bookings} Booking{data.bookings !== 1 ? 's' : ''}
                        </text>
                    </g>
                    <g transform="translate(10, 53)">
                         <circle cx="0" cy="0" r="4" fill="#BCAAA4" />
                        <text x="10" y="4" fontSize="12" fill="#333" fontWeight="bold">
                            {data.signups} Sign-up{data.signups !== 1 ? 's' : ''}
                        </text>
                    </g>
                </g>
            </g>
        );
    };

    return (
        <div className="h-80 w-full relative -ml-4 -mr-4 -mt-4" onMouseLeave={() => setHoveredIndex(null)}>
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight + 30}`} width="100%" height="100%" aria-label="Activity chart for the last 7 days">
                <defs>
                    <linearGradient id="bookingGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8D6E63" stopOpacity="0.4"/>
                        <stop offset="100%" stopColor="#8D6E63" stopOpacity="0"/>
                    </linearGradient>
                    <linearGradient id="signupGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#BCAAA4" stopOpacity="0.4"/>
                        <stop offset="100%" stopColor="#BCAAA4" stopOpacity="0"/>
                    </linearGradient>
                </defs>

                <g transform={`translate(-35, 0)`}>
                    {yAxisLabels.map((val, i) => (
                        <g key={i} className="text-gray-400 text-xs">
                            <line
                                x1="35" y1={chartHeight - (val / maxValue * chartHeight)}
                                x2={chartWidth + 35} y2={chartHeight - (val / maxValue * chartHeight)}
                                stroke="currentColor"
                                strokeWidth="0.5"
                                strokeDasharray={i === 0 ? '0' : '2,3'}
                            />
                            <text x="30" y={chartHeight - (val / maxValue * chartHeight)} dy="0.3em" textAnchor="end">
                                {val}
                            </text>
                        </g>
                    ))}
                </g>

                 <g className="text-gray-500 text-xs" transform={`translate(0, ${chartHeight + 5})`}>
                    {chartData.map((d, i) => (
                        <text key={d.label} x={(i / (chartData.length - 1)) * chartWidth} y="15" textAnchor="middle">
                            {d.label.split(' ')[1]}
                        </text>
                    ))}
                </g>

                <g>
                    <path d={signupAreaPath} fill="url(#signupGradient)" />
                    <path d={signupLinePath} fill="none" stroke="#BCAAA4" strokeWidth="2" />
                    
                    <path d={bookingAreaPath} fill="url(#bookingGradient)" />
                    <path d={bookingLinePath} fill="none" stroke="#6D4C41" strokeWidth="2" />
                </g>

                <g>
                    {chartData.map((_, index) => (
                        <rect
                            key={index}
                            x={index === 0 ? 0 : (index / (chartData.length - 1)) * chartWidth - (chartWidth / (chartData.length - 1) / 2)}
                            y="0"
                            width={chartWidth / (chartData.length - 1)}
                            height={chartHeight}
                            fill="transparent"
                            onMouseEnter={() => setHoveredIndex(index)}
                        />
                    ))}
                </g>
                
                {renderTooltip()}
            </svg>
             <div className="absolute top-0 right-4 flex items-center space-x-4 text-sm">
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-primary-dark"></div>
                    <span className="text-gray-600">Bookings</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-secondary"></div>
                    <span className="text-gray-600">Sign-ups</span>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsChart;