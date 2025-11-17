
import React, { useState, useEffect } from 'react';
import * as feeService from '../../services/feeService';
import { FeeStructure } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';

interface EnrichedFeeStructure extends FeeStructure {
    feeTypeName?: string;
}

const FeeStructureSetup: React.FC = () => {
    const [structures, setStructures] = useState<EnrichedFeeStructure[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const data = await feeService.getFeeStructures();
            // In a real app, you would have a class filter
            const classGrouped = data.reduce((acc, item) => {
                const classId = item.classId;
                (acc[classId] = acc[classId] || []).push(item);
                return acc;
            }, {} as Record<string, EnrichedFeeStructure[]>);
            setStructures(classGrouped['cls-10'] || []); // Default to showing one class
            setIsLoading(false);
        };
        fetchData();
    }, []);

    return (
        <div className="space-y-4">
             <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Fee Structures for Grade 10</h2>
                <Button className="w-auto">
                    <Icon name="file-plus" className="w-5 h-5 mr-2" />
                    Add New Structure
                </Button>
            </div>
             <div className="bg-gray-800 rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                        <tr>
                            <th scope="col" className="p-4">Fee Type</th>
                            <th scope="col" className="p-4">Frequency</th>
                            <th scope="col" className="p-4 text-right">Amount (Annual)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading && Array.from({length:3}).map((_,i) => (
                             <tr key={i} className="border-b border-gray-700 animate-pulse">
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/2"></div></td>
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/3"></div></td>
                                <td className="p-4"><div className="h-4 bg-gray-600 rounded w-1/4 ml-auto"></div></td>
                            </tr>
                        ))}
                        {!isLoading && structures.map(structure => (
                            <tr key={structure.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                <td className="p-4 font-medium text-white">{structure.feeTypeName}</td>
                                <td className="p-4 capitalize">{structure.frequency.replace('_',' ')}</td>
                                <td className="p-4 text-right font-semibold">₹{structure.amount.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
        </div>
    );
};

export default FeeStructureSetup;
