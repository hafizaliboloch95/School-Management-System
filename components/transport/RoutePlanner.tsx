
import React, { useState, useEffect } from 'react';
import * as transportService from '../../services/transportService';
import { TransportRoute } from '../../types';
import Icon from '../common/Icon';
import Button from '../common/Button';

const RoutePlanner: React.FC = () => {
    const [routes, setRoutes] = useState<TransportRoute[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedRoute, setSelectedRoute] = useState<TransportRoute | null>(null);
    const [isOptimizing, setIsOptimizing] = useState(false);

    useEffect(() => {
        const fetchRoutes = async () => {
            setIsLoading(true);
            const data = await transportService.getRoutes();
            setRoutes(data);
            if(data.length > 0) setSelectedRoute(data[0]);
            setIsLoading(false);
        };
        fetchRoutes();
    }, []);

    const handleOptimize = () => {
        setIsOptimizing(true);
        setTimeout(() => {
            setIsOptimizing(false);
            // In a real app, we would update the routes state with new optimized data here
        }, 2000);
    };

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-200px)] gap-6">
            {/* Sidebar List */}
            <div className="lg:w-1/3 bg-gray-700/30 rounded-lg border border-gray-600 flex flex-col">
                <div className="p-4 border-b border-gray-600 flex justify-between items-center">
                    <h2 className="font-semibold text-lg">Routes</h2>
                    <Button size="sm" className="w-auto" onClick={handleOptimize} isLoading={isOptimizing}>
                        <Icon name="cpu" className="w-4 h-4 mr-2"/> AI Optimize
                    </Button>
                </div>
                <div className="overflow-y-auto flex-1 p-2 space-y-2">
                    {isLoading ? <div className="p-4 text-center text-gray-400">Loading...</div> : 
                    routes.map(route => (
                        <div 
                            key={route.id}
                            onClick={() => setSelectedRoute(route)}
                            className={`p-3 rounded-lg cursor-pointer transition ${selectedRoute?.id === route.id ? 'bg-purple-600 text-white' : 'bg-gray-800 hover:bg-gray-700'}`}
                        >
                            <div className="flex justify-between items-start">
                                <span className="font-bold">{route.routeNumber}</span>
                                <span className="text-xs opacity-75 bg-black/20 px-1.5 py-0.5 rounded">{route.stops.length} Stops</span>
                            </div>
                            <p className="text-xs mt-1 opacity-80 truncate">{route.routeName}</p>
                            <div className="flex justify-between mt-2 text-xs opacity-60">
                                <span>{route.totalDistanceKm} km</span>
                                <span>{route.estimatedTimeMinutes} mins</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Detail View */}
            <div className="lg:w-2/3 bg-gray-700/30 rounded-lg border border-gray-600 flex flex-col">
                {selectedRoute ? (
                    <>
                        <div className="p-4 border-b border-gray-600 bg-gray-800 rounded-t-lg">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-xl font-bold text-white">{selectedRoute.routeName}</h2>
                                    <div className="flex space-x-4 mt-2 text-sm text-gray-400">
                                        <span className="flex items-center"><Icon name="bus" className="w-4 h-4 mr-1"/> {selectedRoute.vehicleNumber || 'Unassigned'}</span>
                                        <span className="flex items-center"><Icon name="clock" className="w-4 h-4 mr-1"/> ~{selectedRoute.estimatedTimeMinutes} mins</span>
                                    </div>
                                </div>
                                <div className="flex space-x-2">
                                    <Button size="sm" variant="secondary">Edit</Button>
                                    <Button size="sm" variant="secondary">View Map</Button>
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex-1 overflow-y-auto p-6 relative">
                            {/* Simplified Vertical Route Visualization */}
                            <div className="absolute left-10 top-6 bottom-6 w-1 bg-gray-600"></div>
                            <div className="space-y-6 relative">
                                {selectedRoute.stops.sort((a,b) => a.order - b.order).map((stop, index) => (
                                    <div key={stop.id} className="flex items-start relative">
                                        <div className={`w-8 h-8 rounded-full border-4 border-gray-800 flex items-center justify-center z-10 flex-shrink-0 ${index === 0 || index === selectedRoute.stops.length - 1 ? 'bg-purple-500 text-white' : 'bg-gray-500 text-white'}`}>
                                            <span className="text-xs font-bold">{index + 1}</span>
                                        </div>
                                        <div className="ml-4 bg-gray-800 p-3 rounded-lg border border-gray-700 flex-1">
                                            <div className="flex justify-between">
                                                <h4 className="font-semibold text-white">{stop.stopName}</h4>
                                                <span className="text-yellow-400 font-mono text-sm">{stop.arrivalTime}</span>
                                            </div>
                                            <p className="text-xs text-gray-400 mt-1">{stop.address}</p>
                                            <div className="flex space-x-4 mt-2 text-xs text-gray-500">
                                                <span>Pickup: {stop.pickupCount}</span>
                                                <span>Dropoff: {stop.dropoffCount}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">Select a route to view details</div>
                )}
            </div>
        </div>
    );
};

export default RoutePlanner;
