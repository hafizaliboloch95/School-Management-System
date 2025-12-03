
import React, { useState, useEffect } from 'react';
import * as transportService from '../../services/transportService';
import { Vehicle, VehicleStatus } from '../../types';
import Icon from '../common/Icon';
import Button from '../common/Button';

const VehicleManager: React.FC = () => {
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchVehicles = async () => {
            setIsLoading(true);
            const data = await transportService.getVehicles();
            setVehicles(data);
            setIsLoading(false);
        };
        fetchVehicles();
    }, []);

    const getStatusBadge = (status: VehicleStatus) => {
        const styles = {
            [VehicleStatus.ACTIVE]: 'bg-green-500/20 text-green-300 border-green-500',
            [VehicleStatus.MAINTENANCE]: 'bg-yellow-500/20 text-yellow-300 border-yellow-500',
            [VehicleStatus.OUT_OF_SERVICE]: 'bg-red-500/20 text-red-300 border-red-500',
            [VehicleStatus.RETIRED]: 'bg-gray-500/20 text-gray-300 border-gray-500',
        };
        return (
            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${styles[status]} capitalize`}>
                {status.replace(/_/g, ' ')}
            </span>
        );
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Fleet Management</h2>
                <Button className="w-auto">
                    <Icon name="file-plus" className="w-5 h-5 mr-2" /> Add Vehicle
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading && Array.from({length: 6}).map((_, i) => (
                    <div key={i} className="bg-gray-700/50 h-64 rounded-lg animate-pulse"></div>
                ))}
                
                {!isLoading && vehicles.map(vehicle => (
                    <div key={vehicle.id} className="bg-gray-700/30 border border-gray-600 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="h-32 bg-gray-800 relative">
                            <img src={vehicle.photoUrl} alt={vehicle.model} className="w-full h-full object-cover opacity-80" />
                            <div className="absolute top-2 right-2">
                                {getStatusBadge(vehicle.status)}
                            </div>
                             <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-xs text-white">
                                {vehicle.type.toUpperCase()}
                            </div>
                        </div>
                        <div className="p-4 space-y-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-lg text-white">{vehicle.vehicleNumber}</h3>
                                    <p className="text-sm text-gray-400">{vehicle.manufacturer} {vehicle.model}</p>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Capacity Usage</span>
                                    <span className="font-mono text-white">{vehicle.currentCapacityUsed}/{vehicle.seatingCapacity}</span>
                                </div>
                                <div className="w-full bg-gray-600 rounded-full h-1.5">
                                    <div 
                                        className={`h-1.5 rounded-full ${vehicle.currentCapacityUsed/vehicle.seatingCapacity > 0.9 ? 'bg-red-500' : 'bg-green-500'}`} 
                                        style={{width: `${(vehicle.currentCapacityUsed/vehicle.seatingCapacity)*100}%`}}
                                    ></div>
                                </div>
                                
                                <div className="flex justify-between pt-2 border-t border-gray-600">
                                    <span className="text-gray-400">Next Service</span>
                                    <span className="text-yellow-400">{vehicle.nextServiceDate}</span>
                                </div>
                            </div>

                            <div className="flex space-x-2 pt-2">
                                <button className="flex-1 py-1.5 bg-gray-600 hover:bg-gray-500 rounded text-xs font-medium transition">View Details</button>
                                <button className="flex-1 py-1.5 bg-purple-600/80 hover:bg-purple-600 rounded text-xs font-medium transition">Maintenance</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VehicleManager;
