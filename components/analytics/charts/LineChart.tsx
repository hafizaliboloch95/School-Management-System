import React, { useState, useRef, useMemo } from 'react';
import { PerformanceHistory } from '../../../types';

interface LineChartProps {
  data: PerformanceHistory[];
}

const LineChart: React.FC<LineChartProps> = ({ data }) => {
    const [tooltip, setTooltip] = useState<{ x: number, y: number, value: PerformanceHistory } | null>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    const { width, height, padding } = {
        width: 500,
        height: 250,
        padding: 40,
    };

    const { points, path, xTicks, yTicks } = useMemo(() => {
        if (!data || data.length === 0) return { points: [], path: '', xTicks: [], yTicks: [] };

        const maxX = data.length - 1;
        const minVal = 0;
        const maxVal = 100;

        const getX = (index: number) => padding + (index / maxX) * (width - padding * 2);
        const getY = (score: number) => height - padding - ((score - minVal) / (maxVal - minVal)) * (height - padding * 2);

        const points = data.map((d, i) => ({
            x: getX(i),
            y: getY(d.score),
            original: d,
        }));

        const path = points.map((p, i) => (i === 0 ? 'M' : 'L') + `${p.x} ${p.y}`).join(' ');

        const xTicks = data.map((d, i) => ({
            x: getX(i),
            label: d.label,
        }));

        const yTicks = Array.from({ length: 6 }, (_, i) => {
            const score = i * 20;
            return {
                y: getY(score),
                label: `${score}`,
            };
        });

        return { points, path, xTicks, yTicks };
    }, [data, width, height, padding]);
    
    const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
        if (!svgRef.current) return;
        const rect = svgRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        
        const closestPoint = points.reduce((closest, point) => {
            const dist = Math.abs(point.x - x);
            return dist < Math.abs(closest.x - x) ? point : closest;
        }, points[0]);

        if (closestPoint) {
            setTooltip({ x: closestPoint.x, y: closestPoint.y, value: closestPoint.original });
        }
    };

    return (
        <div className="relative w-full h-full" onMouseLeave={() => setTooltip(null)}>
            <svg ref={svgRef} viewBox={`0 0 ${width} ${height}`} className="w-full h-full" onMouseMove={handleMouseMove}>
                {/* Axes */}
                <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#4b5563" />
                <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#4b5563" />

                {/* Ticks */}
                {xTicks.map(tick => (
                    <text key={tick.label} x={tick.x} y={height - padding + 15} textAnchor="middle" fill="#9ca3af" fontSize="10">
                        {tick.label}
                    </text>
                ))}
                {yTicks.map(tick => (
                    <g key={tick.label}>
                        <text x={padding - 10} y={tick.y} textAnchor="end" fill="#9ca3af" fontSize="10" alignmentBaseline="middle">
                            {tick.label}
                        </text>
                        <line x1={padding} y1={tick.y} x2={width - padding} y2={tick.y} stroke="#374151" strokeDasharray="2" />
                    </g>
                ))}
                
                {/* Line */}
                <path d={path} fill="none" stroke="#a78bfa" strokeWidth="2" />

                {/* Points */}
                {points.map((p, i) => {
                    const isPrediction = p.original.label === 'Prediction';
                    return (
                        <circle
                            key={i}
                            cx={p.x}
                            cy={p.y}
                            r="4"
                            fill={isPrediction ? '#facc15' : '#8b5cf6'}
                            stroke={isPrediction ? '#facc15' : '#8b5cf6'}
                            strokeWidth="2"
                        />
                    );
                })}

                {/* Tooltip Indicator */}
                {tooltip && (
                    <g>
                        <line x1={tooltip.x} y1={padding} x2={tooltip.x} y2={height - padding} stroke="#a78bfa" strokeDasharray="4" />
                        <circle cx={tooltip.x} cy={tooltip.y} r="6" fill="#a78bfa" stroke="white" strokeWidth="2" />
                    </g>
                )}
            </svg>
            
             {/* Tooltip */}
            {tooltip && (
                <div
                    className="absolute p-2 text-xs text-white bg-gray-900 border border-gray-600 rounded-md shadow-lg pointer-events-none"
                    style={{
                        left: tooltip.x,
                        top: tooltip.y,
                        transform: `translate(-50%, -120%)`,
                    }}
                >
                    <p className="font-bold">{tooltip.value.label}</p>
                    <p>Score: <span className="text-purple-300">{tooltip.value.score}%</span></p>
                </div>
            )}
        </div>
    );
};

export default LineChart;