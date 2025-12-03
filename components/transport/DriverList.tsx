
import React, { useState, useEffect } from 'react';
import * as transportService from '../../services/transportService';
import { Driver } from '../../types';
import Icon from '../common/Icon';
import Button from '../common/Button';

const DriverList: React.FC = () => {
    const [drivers, setDrivers] = useState<Driver[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDrivers = async () => {
            setIsLoading(true);
            const data = await transportService.getDrivers();
            setDrivers(data);
            setIsLoading(false);
        };
        fetchDrivers();
    }, []);

    return (
        <div className="space-y-4">
             <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Driver Directory</h2>
                <Button className="w-auto">
                    <Icon name="user" className="w-5 h-5 mr-2" /> Add Driver
                </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {isLoading ? <div>Loading drivers...</div> : drivers.map(driver => (
                    <div key={driver.id} className="bg-gray-700/30 border border-gray-600 rounded-lg p-4 flex items-start space-x-4">
                        <img src={driver.user.profile.photoUrl} alt={driver.user.profile.fullName} className="w-16 h-16 rounded-full border-2 border-purple-500" />
                        <div className="flex-1">
                            <h3 className="font-bold text-white">{driver.user.profile.fullName}</h3>
                            <div className="flex items-center text-yellow-400 text-sm mt-1">
                                <Icon name="star" className="w-3 h-3 mr-1 fill-current" />
                                <span>{driver.rating} Rating</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">
                                License: <span className="font-mono text-gray-300">{driver.licenseNumber}</span>
                            </p>
                            <p className="text-xs text-gray-400">
                                Exp: {driver.experienceYears} years
                            </p>
                             <div className="mt-3 pt-3 border-t border-gray-600 flex justify-between items-center">
                                <span className={`px-2 py-0.5 text-xs rounded-full ${driver.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                                    {driver.status}
                                </span>
                                {driver.routeName && <span className="text-xs text-purple-300">{driver.routeName}</span>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DriverList;
