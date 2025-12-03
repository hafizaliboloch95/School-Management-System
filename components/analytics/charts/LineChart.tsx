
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

    const { points, historyPath, predictionPath, xTicks, yTicks } = useMemo(() => {
        if (!data || data.length === 0) return { points: [], historyPath: '', predictionPath: '', xTicks: [], yTicks: [] };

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

        // Split paths: Historical (solid) vs Prediction (dashed)
        // Assuming the last point is always the "Prediction" based on data structure
        const historyPoints = points.slice(0, points.length - 1);
        const predictionPoint = points[points.length - 1];
        const lastHistoryPoint = points[points.length - 2];

        const historyPath = historyPoints.map((p, i) => (i === 0 ? 'M' : 'L') + `${p.x} ${p.y}`).join(' ');
        
        let predictionPath = '';
        if (lastHistoryPoint && predictionPoint) {
            predictionPath = `M${lastHistoryPoint.x} ${lastHistoryPoint.y} L${predictionPoint.x} ${predictionPoint.y}`;
        }

        const xTicks = data.map((d, i) => ({
            x: getX(i),
            label: d.label === 'Prediction' ? 'Proj.' : d.label, // Shorten for axis
        }));

        const yTicks = Array.from({ length: 6 }, (_, i) => {
            const score = i * 20;
            return {
                y: getY(score),
                label: `${score}`,
            };
        });

        return { points, historyPath, predictionPath, xTicks, yTicks };
    }, [data, width, height, padding]);
    
    const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
        if (!svgRef.current) return;
        const rect = svgRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        
        // Find closest point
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
                <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#4b5563" strokeWidth="1" />
                <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#4b5563" strokeWidth="1" />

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
                
                {/* Historical Line (Solid Purple) */}
                <path d={historyPath} fill="none" stroke="#8b5cf6" strokeWidth="2" />
                
                {/* Prediction Line (Dashed Yellow/Orange) */}
                <path d={predictionPath} fill="none" stroke="#facc15" strokeWidth="2" strokeDasharray="5,5" />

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
                            className="transition-all duration-200 hover:r-6"
                        />
                    );
                })}

                {/* Tooltip Indicator Line */}
                {tooltip && (
                    <g pointerEvents="none">
                        <line x1={tooltip.x} y1={padding} x2={tooltip.x} y2={height - padding} stroke="rgba(255,255,255,0.2)" strokeDasharray="2" />
                        <circle cx={tooltip.x} cy={tooltip.y} r="6" fill={tooltip.value.label === 'Prediction' ? '#facc15' : '#8b5cf6'} stroke="white" strokeWidth="2" />
                    </g>
                )}
            </svg>
            
             {/* Tooltip Popup */}
            {tooltip && (
                <div
                    className="absolute p-2 text-xs text-white bg-gray-900/90 border border-gray-700 rounded-md shadow-xl pointer-events-none z-10 backdrop-blur-sm"
                    style={{
                        left: tooltip.x,
                        top: tooltip.y,
                        transform: `translate(-50%, -130%)`,
                    }}
                >
                    <p className="font-bold text-gray-200">{tooltip.value.label}</p>
                    <p>Score: <span className={tooltip.value.label === 'Prediction' ? 'text-yellow-400 font-bold' : 'text-purple-300 font-bold'}>{tooltip.value.score}%</span></p>
                </div>
            )}
        </div>
    );
};

export default LineChart;
