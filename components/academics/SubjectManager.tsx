
import React, { useState, useEffect } from 'react';
import * as academicService from '../../services/academicService';
import { Subject } from '../../types';

const SubjectManager: React.FC = () => {
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSubjects = async () => {
            setIsLoading(true);
            const data = await academicService.getSubjects();
            setSubjects(data);
            setIsLoading(false);
        };
        fetchSubjects();
    }, []);

    return (
        <div className="space-y-4">
             <h2 className="text-xl font-semibold">Subject Library</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {isLoading && Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="bg-gray-700/50 p-4 rounded-lg animate-pulse">
                        <div className="h-5 bg-gray-600 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-600 rounded w-1/2"></div>
                    </div>
                ))}
                {!isLoading && subjects.map(subject => (
                    <div key={subject.id} className={`p-4 rounded-lg border ${subject.color}`}>
                        <h3 className="font-bold text-white text-lg">{subject.subjectName}</h3>
                        <div className="flex justify-between items-center text-sm mt-2">
                            <span className="text-gray-400">{subject.subjectCode}</span>
                            <span className="capitalize px-2 py-1 text-xs font-medium rounded-full bg-gray-600 text-gray-200">
                                {subject.subjectType}
                            </span>
                        </div>
                    </div>
                ))}
             </div>
        </div>
    );
};

export default SubjectManager;
