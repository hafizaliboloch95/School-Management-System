
import React, { useState, useEffect } from 'react';
import * as feeService from '../../services/feeService';
import { FeeDiscount } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';

const DiscountManager: React.FC = () => {
    const [discounts, setDiscounts] = useState<FeeDiscount[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const data = await feeService.getDiscounts();
            setDiscounts(data);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    return (
        <div className="space-y-4">
             <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Available Discounts & Scholarships</h2>
                <Button className="w-auto">
                    <Icon name="file-plus" className="w-5 h-5 mr-2" />
                    Add New Discount
                </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {isLoading && Array.from({length:2}).map((_,i) => (
                    <div key={i} className="bg-gray-700/50 p-4 rounded-lg animate-pulse">
                        <div className="h-5 bg-gray-600 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-600 rounded w-1/2"></div>
                    </div>
                ))}
                {!isLoading && discounts.map(discount => (
                    <div key={discount.id} className="bg-gray-700/50 p-4 rounded-lg">
                        <h3 className="font-bold text-white text-lg">{discount.name}</h3>
                        <div className="flex justify-between items-center text-sm mt-2">
                            <span className="text-gray-400 capitalize">{discount.type.replace('_', ' ')}</span>
                            <span className="text-lg font-semibold text-purple-400">
                                {discount.type === 'percentage' ? `${discount.value}%` : `₹${discount.value.toLocaleString()}`}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DiscountManager;
