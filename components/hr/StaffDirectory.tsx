
import React, { useState, useEffect } from 'react';
import * as hrService from '../../services/hrService';
import { Staff } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';

const StaffDirectory: React.FC = () => {
    const [staff, setStaff] = useState<Staff[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const data = await hrService.getStaffDirectory();
            setStaff(data);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Staff Directory</h2>
                <Button className="w-auto">
                    <Icon name="file-plus" className="w-5 h-5 mr-2" />
                    Add New Staff
                </Button>
            </div>
            <div className="bg-gray-800 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                            <tr>
                                <th scope="col" className="p-4">Name</th>
                                <th scope="col" className="p-4">Employee Code</th>
                                <th scope="col" className="p-4">Department</th>
                                <th scope="col" className="p-4">Designation</th>
                                <th scope="col" className="p-4">Joining Date</th>
                                <th scope="col" className="p-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading && Array.from({ length: 5 }).map((_, i) => (
                                <tr key={i} className="border-b border-gray-700 animate-pulse">
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-3/4"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-3/4"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/3"></div></td>
                                </tr>
                            ))}
                            {!isLoading && staff.map(s => (
                                <tr key={s.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                    <td className="p-4 font-medium flex items-center space-x-3">
                                        <img src={s.user.profile.photoUrl} alt={s.user.profile.fullName} className="w-8 h-8 rounded-full"/>
                                        <span>{s.user.profile.fullName}</span>
                                    </td>
                                    <td className="p-4">{s.employeeCode}</td>
                                    <td className="p-4">{s.departmentName}</td>
                                    <td className="p-4">{s.designationName}</td>
                                    <td className="p-4">{s.joiningDate}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${
                                            s.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'
                                        }`}>{s.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StaffDirectory;
