
import React, { useState, useEffect } from 'react';
import * as academicService from '../../services/academicService';
import { ClassInfo } from '../../types';

const ClassManager: React.FC = () => {
    const [classes, setClasses] = useState<ClassInfo[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchClasses = async () => {
            setIsLoading(true);
            const data = await academicService.getClasses();
            setClasses(data);
            setIsLoading(false);
        };
        fetchClasses();
    }, []);

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">Classes & Sections</h2>
            <div className="bg-gray-800 rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                        <tr>
                            <th scope="col" className="p-4">Class</th>
                            <th scope="col" className="p-4">Class Teacher</th>
                            <th scope="col" className="p-4">Sections</th>
                            <th scope="col" className="p-4">Total Capacity</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading && Array.from({ length: 3 }).map((_, i) => (
                            <tr key={i} className="border-b border-gray-700 animate-pulse">
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-3/4"></div></td>
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/4"></div></td>
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/4"></div></td>
                            </tr>
                        ))}
                        {!isLoading && classes.map(cls => (
                            <tr key={cls.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                <td className="p-4 font-medium text-white">{cls.className}</td>
                                <td className="p-4">{cls.classTeacherName}</td>
                                <td className="p-4">
                                    <div className="flex flex-wrap gap-2">
                                        {cls.sections.map(sec => (
                                            <span key={sec.id} className="px-2 py-1 text-xs font-medium rounded-full bg-purple-500/20 text-purple-300">
                                                {sec.sectionName} (Cap: {sec.capacity})
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="p-4">{cls.capacity}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ClassManager;
