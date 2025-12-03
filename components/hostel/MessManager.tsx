
import React, { useState, useEffect } from 'react';
import * as hostelService from '../../services/hostelService';
import { MessMenuDay } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';

const MessManager: React.FC = () => {
    const [menu, setMenu] = useState<MessMenuDay[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [editMode, setEditMode] = useState(false);

    useEffect(() => {
        const fetchMenu = async () => {
            setIsLoading(true);
            const data = await hostelService.getMessMenu();
            setMenu(data);
            setIsLoading(false);
        };
        fetchMenu();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Weekly Mess Menu</h2>
                <Button variant={editMode ? 'primary' : 'secondary'} onClick={() => setEditMode(!editMode)} className="w-auto">
                    <Icon name="tool" className="w-4 h-4 mr-2" /> {editMode ? 'Save Menu' : 'Edit Menu'}
                </Button>
            </div>

            <div className="overflow-x-auto bg-gray-800 rounded-lg border border-gray-700">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                        <tr>
                            <th className="p-4 w-32">Day</th>
                            <th className="p-4">Breakfast</th>
                            <th className="p-4">Lunch</th>
                            <th className="p-4">Snacks</th>
                            <th className="p-4">Dinner</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {isLoading && <tr><td colSpan={5} className="p-4 text-center">Loading...</td></tr>}
                        {!isLoading && menu.map((dayMenu) => (
                            <tr key={dayMenu.day} className="hover:bg-gray-700/30 transition">
                                <td className="p-4 font-bold text-purple-300">{dayMenu.day}</td>
                                <td className="p-4">
                                    {editMode ? <input className="bg-gray-600 rounded p-1 w-full" defaultValue={dayMenu.breakfast.join(', ')} /> : dayMenu.breakfast.join(', ')}
                                </td>
                                <td className="p-4">
                                     {editMode ? <input className="bg-gray-600 rounded p-1 w-full" defaultValue={dayMenu.lunch.join(', ')} /> : dayMenu.lunch.join(', ')}
                                </td>
                                <td className="p-4">
                                     {editMode ? <input className="bg-gray-600 rounded p-1 w-full" defaultValue={dayMenu.snacks.join(', ')} /> : dayMenu.snacks.join(', ')}
                                </td>
                                <td className="p-4">
                                     {editMode ? <input className="bg-gray-600 rounded p-1 w-full" defaultValue={dayMenu.dinner.join(', ')} /> : dayMenu.dinner.join(', ')}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MessManager;
