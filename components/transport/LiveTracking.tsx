
import React, { useState, useEffect, useRef } from 'react';
import * as transportService from '../../services/transportService';
import { Vehicle, VehicleStatus } from '../../types';
import Icon from '../common/Icon';

// A simple visual representation of a map
const MapCanvas: React.FC<{ vehicles: Vehicle[] }> = ({ vehicles }) => {
    // Bangalore approximate center for demo simulation
    const centerLat = 12.9716;
    const centerLng = 77.5946;
    const scale = 4000; 

    return (
        <div className="w-full h-full bg-gray-900 relative overflow-hidden rounded-lg border border-gray-700 shadow-inner group">
            {/* Grid Lines (Decorative) */}
            <div className="absolute inset-0 opacity-10" 
                 style={{backgroundImage: 'linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
            </div>
            
            {/* School Marker */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                 <Icon name="home" className="w-8 h-8 text-purple-500 drop-shadow-lg"/>
                 <span className="text-xs font-bold text-purple-300 bg-black/50 px-1 rounded">School</span>
            </div>

            {/* Vehicles */}
            {vehicles.map(vehicle => {
                if (!vehicle.currentLocation) return null;
                // Simple projection
                const x = (vehicle.currentLocation.lng - centerLng) * scale + 50; // % offset
                const y = (centerLat - vehicle.currentLocation.lat) * scale + 50; // % offset

                return (
                    <div 
                        key={vehicle.id}
                        className="absolute transition-all duration-1000 ease-linear flex flex-col items-center z-20 cursor-pointer"
                        style={{ left: `${Math.max(5, Math.min(95, x))}%`, top: `${Math.max(5, Math.min(95, y))}%` }}
                    >
                        <div className="relative">
                             <div className={`w-3 h-3 rounded-full animate-ping absolute inline-flex opacity-75 ${vehicle.status === VehicleStatus.ACTIVE ? 'bg-green-400' : 'bg-red-400'}`}></div>
                             <div className={`relative inline-flex rounded-full p-1 ${vehicle.status === VehicleStatus.ACTIVE ? 'bg-green-500' : 'bg-red-500'}`}>
                                <Icon name="bus" className="w-4 h-4 text-white" />
                             </div>
                        </div>
                        <span className="text-[10px] font-mono bg-black/70 px-1 rounded text-white mt-1 whitespace-nowrap">{vehicle.vehicleNumber}</span>
                    </div>
                );
            })}
            
            <div className="absolute bottom-4 right-4 bg-black/60 p-2 rounded text-xs text-gray-400 pointer-events-none">
                Live Simulation Mode
            </div>
        </div>
    );
};

const LiveTracking: React.FC = () => {
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

    useEffect(() => {
        // Polling for live locations
        const interval = setInterval(async () => {
            const data = await transportService.getLiveVehiclePositions();
            setVehicles(data);
            if(selectedVehicle) {
                const updated = data.find(v => v.id === selectedVehicle.id);
                if(updated) setSelectedVehicle(updated);
            }
        }, 2000);

        // Initial fetch
        transportService.getLiveVehiclePositions().then(setVehicles);

        return () => clearInterval(interval);
    }, [selectedVehicle]);

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-180px)] gap-4">
            {/* Sidebar: Active Trips */}
            <div className="lg:w-1/4 bg-gray-800 border border-gray-700 rounded-lg flex flex-col">
                <div className="p-4 border-b border-gray-700">
                    <h3 className="font-bold text-white">Active Vehicles ({vehicles.filter(v => v.status === 'active').length})</h3>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                    {vehicles.filter(v => v.status === 'active').map(vehicle => (
                        <div 
                            key={vehicle.id}
                            onClick={() => setSelectedVehicle(vehicle)}
                            className={`p-3 rounded border cursor-pointer transition ${selectedVehicle?.id === vehicle.id ? 'bg-purple-900/50 border-purple-500' : 'bg-gray-700/30 border-gray-600 hover:bg-gray-700'}`}
                        >
                            <div className="flex justify-between">
                                <span className="font-mono text-sm font-bold text-white">{vehicle.vehicleNumber}</span>
                                <span className="text-green-400 text-xs animate-pulse">● Live</span>
                            </div>
                            <div className="mt-2 text-xs text-gray-400 grid grid-cols-2 gap-2">
                                <div><Icon name="clock" className="w-3 h-3 inline mr-1"/> 12 mins ETA</div>
                                <div><Icon name="trending-up" className="w-3 h-3 inline mr-1"/> {vehicle.currentSpeed} km/h</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Map Area */}
            <div className="lg:w-3/4 flex flex-col">
                <div className="flex-1 rounded-lg overflow-hidden mb-4">
                    <MapCanvas vehicles={vehicles} />
                </div>
                
                {/* Bottom Panel: Selected Vehicle Details */}
                {selectedVehicle && (
                    <div className="h-40 bg-gray-800 border border-gray-700 rounded-lg p-4 flex justify-between items-center animate-slide-up">
                        <div className="flex items-center space-x-4">
                            <img src={selectedVehicle.photoUrl} className="w-24 h-24 rounded-lg object-cover border border-gray-600" />
                            <div>
                                <h3 className="text-xl font-bold text-white">{selectedVehicle.vehicleNumber}</h3>
                                <p className="text-gray-400">{selectedVehicle.model}</p>
                                <div className="flex space-x-4 mt-2">
                                    <span className="px-2 py-1 bg-green-900 text-green-300 text-xs rounded uppercase font-bold">On Route</span>
                                    <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">Driver: John Doe</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex space-x-8 text-center pr-8">
                            <div>
                                <p className="text-gray-400 text-xs uppercase">Speed</p>
                                <p className="text-2xl font-mono font-bold text-white">{selectedVehicle.currentSpeed} <span className="text-sm">km/h</span></p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs uppercase">Next Stop</p>
                                <p className="text-xl font-bold text-white">MG Road</p>
                                <p className="text-green-400 text-xs">ETA: 5 mins</p>
                            </div>
                             <div>
                                <p className="text-gray-400 text-xs uppercase">Passengers</p>
                                <p className="text-2xl font-bold text-white">{selectedVehicle.currentCapacityUsed} <span className="text-sm text-gray-500">/ {selectedVehicle.seatingCapacity}</span></p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
             <style>{`
                @keyframes slide-up {
                    from { transform: translateY(100%); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .animate-slide-up {
                    animation: slide-up 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default LiveTracking;
