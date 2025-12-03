
import React, { useState, useEffect } from 'react';
import * as hostelService from '../../services/hostelService';
import { Hostel, HostelRoom } from '../../types';
import Icon from '../common/Icon';
import Button from '../common/Button';
import Modal from '../common/Modal';

const RoomManager: React.FC = () => {
    const [hostels, setHostels] = useState<Hostel[]>([]);
    const [selectedHostelId, setSelectedHostelId] = useState<string>('');
    const [rooms, setRooms] = useState<HostelRoom[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedRoom, setSelectedRoom] = useState<HostelRoom | null>(null);

    useEffect(() => {
        const fetchHostels = async () => {
            const data = await hostelService.getHostels();
            setHostels(data);
            if (data.length > 0) {
                setSelectedHostelId(data[0].id);
            }
        };
        fetchHostels();
    }, []);

    useEffect(() => {
        if (!selectedHostelId) return;
        const fetchRooms = async () => {
            setIsLoading(true);
            const data = await hostelService.getRooms(selectedHostelId);
            setRooms(data);
            setIsLoading(false);
        };
        fetchRooms();
    }, [selectedHostelId]);

    // Group rooms by floor
    const roomsByFloor = rooms.reduce((acc, room) => {
        (acc[room.floorNumber] = acc[room.floorNumber] || []).push(room);
        return acc;
    }, {} as Record<number, HostelRoom[]>);

    const getStatusColor = (status: string, occupancy: number, capacity: number) => {
        if (status === 'maintenance') return 'bg-yellow-500/20 border-yellow-500 text-yellow-300';
        if (occupancy === capacity) return 'bg-red-500/20 border-red-500 text-red-300';
        return 'bg-green-500/20 border-green-500 text-green-300';
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <h2 className="text-xl font-semibold">Room Management</h2>
                    <select 
                        value={selectedHostelId} 
                        onChange={(e) => setSelectedHostelId(e.target.value)}
                        className="bg-gray-700 border border-gray-600 rounded-md p-2 text-white"
                    >
                        {hostels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                    </select>
                </div>
                <div className="flex space-x-2">
                     <span className="flex items-center text-xs text-gray-400"><span className="w-3 h-3 bg-green-500/20 border border-green-500 rounded-full mr-1"></span> Available</span>
                     <span className="flex items-center text-xs text-gray-400"><span className="w-3 h-3 bg-red-500/20 border border-red-500 rounded-full mr-1"></span> Full</span>
                     <span className="flex items-center text-xs text-gray-400"><span className="w-3 h-3 bg-yellow-500/20 border border-yellow-500 rounded-full mr-1"></span> Maintenance</span>
                </div>
            </div>

            {isLoading ? <div className="text-center p-10">Loading Rooms...</div> : (
                <div className="space-y-8">
                    {Object.entries(roomsByFloor).sort((a,b) => Number(a[0]) - Number(b[0])).map(([floor, floorRooms]) => (
                        <div key={floor} className="bg-gray-700/30 p-4 rounded-lg border border-gray-600">
                            <h3 className="text-lg font-semibold mb-4 text-purple-300">Floor {floor}</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {(floorRooms as HostelRoom[]).map(room => (
                                    <div 
                                        key={room.id} 
                                        onClick={() => setSelectedRoom(room)}
                                        className={`p-3 rounded-lg border cursor-pointer transition hover:shadow-lg ${getStatusColor(room.status, room.currentOccupancy, room.capacity)}`}
                                    >
                                        <div className="flex justify-between items-start">
                                            <span className="font-bold text-lg">{room.roomNumber}</span>
                                            <Icon name="bed" className="w-4 h-4 opacity-70" />
                                        </div>
                                        <div className="text-xs mt-1 opacity-80 capitalize">{room.type}</div>
                                        <div className="mt-2 w-full bg-gray-800/50 rounded-full h-1.5">
                                            <div 
                                                className="bg-current h-1.5 rounded-full transition-all" 
                                                style={{width: `${(room.currentOccupancy/room.capacity)*100}%`}}
                                            ></div>
                                        </div>
                                        <div className="text-xs mt-1 text-right opacity-80">
                                            {room.currentOccupancy}/{room.capacity}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <Modal isOpen={!!selectedRoom} onClose={() => setSelectedRoom(null)} title={`Room ${selectedRoom?.roomNumber}`}>
                {selectedRoom && (
                    <div className="space-y-4 text-gray-300">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="bg-gray-700 p-2 rounded">
                                <span className="text-gray-400 block">Type</span>
                                <span className="font-semibold capitalize">{selectedRoom.type}</span>
                            </div>
                            <div className="bg-gray-700 p-2 rounded">
                                <span className="text-gray-400 block">Rent</span>
                                <span className="font-semibold">₹{selectedRoom.rent}/month</span>
                            </div>
                             <div className="bg-gray-700 p-2 rounded">
                                <span className="text-gray-400 block">Floor</span>
                                <span className="font-semibold">{selectedRoom.floorNumber}</span>
                            </div>
                             <div className="bg-gray-700 p-2 rounded">
                                <span className="text-gray-400 block">Status</span>
                                <span className="font-semibold capitalize">{selectedRoom.status}</span>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold text-white mb-2">Occupants</h4>
                            {selectedRoom.occupants && selectedRoom.occupants.length > 0 ? (
                                <ul className="space-y-2">
                                    {selectedRoom.occupants.map((occ, idx) => (
                                        <li key={idx} className="flex items-center justify-between bg-gray-700/50 p-2 rounded">
                                            <span>{occ.name}</span>
                                            <span className="text-xs bg-purple-600 px-2 py-0.5 rounded text-white">{occ.studentId}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm text-gray-500">No occupants assigned.</p>
                            )}
                        </div>
                        
                        <div className="flex justify-end pt-4">
                            {selectedRoom.status === 'available' && (
                                <Button>Allocate Student</Button>
                            )}
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default RoomManager;
