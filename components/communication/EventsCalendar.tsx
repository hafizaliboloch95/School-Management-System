import React, { useState, useEffect } from 'react';
import * as communicationService from '../../services/communicationService';
import { CalendarEvent, EventType } from '../../types';
import Icon from '../common/Icon';
import Modal from '../common/Modal';
import Button from '../common/Button';

const EventsCalendar: React.FC = () => {
    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

    useEffect(() => {
        const fetchEvents = async () => {
            const data = await communicationService.getEvents();
            setEvents(data);
        };
        fetchEvents();
    }, []);

    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDay = startOfMonth.getDay(); // 0=Sun, 1=Mon...
    const daysInMonth = endOfMonth.getDate();

    const days = Array.from({ length: startDay }, (_, i) => ({ day: null, key: `empty-${i}` }));
    for (let day = 1; day <= daysInMonth; day++) {
        days.push({ day, key: `day-${day}` });
    }

    const eventsByDate = events.reduce((acc, event) => {
        const eventDate = new Date(event.date);
        if (eventDate.getFullYear() === currentDate.getFullYear() && eventDate.getMonth() === currentDate.getMonth()) {
            const date = eventDate.getDate();
            if (!acc[date]) acc[date] = [];
            acc[date].push(event);
        }
        return acc;
    }, {} as Record<number, CalendarEvent[]>);
    
    const eventTypeStyles: { [key in EventType]: string } = {
        [EventType.HOLIDAY]: 'bg-red-500/80 text-white',
        [EventType.EXAM]: 'bg-yellow-500/80 text-black',
        [EventType.EVENT]: 'bg-blue-500/80 text-white',
        [EventType.VIRTUAL_CLASS]: 'bg-green-500/80 text-white',
    };
    
    const eventsForCurrentMonth = events
        .filter(e => {
            const eventDate = new Date(e.date);
            return eventDate.getFullYear() === currentDate.getFullYear() && eventDate.getMonth() === currentDate.getMonth();
        })
        .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());


    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <h2 className="text-xl font-semibold text-white">
                    {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()}
                </h2>
                <div className="flex space-x-2">
                    <Button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))} variant="secondary" className="w-auto px-2 py-1">&lt;</Button>
                    <Button onClick={() => setCurrentDate(new Date())} variant="secondary" className="w-auto">Today</Button>
                    <Button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))} variant="secondary" className="w-auto px-2 py-1">&gt;</Button>
                </div>
            </div>

            {/* Grid View for Desktop */}
            <div className="hidden md:grid grid-cols-7 text-center text-xs font-semibold text-gray-400 border-b border-gray-700 pb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day}>{day}</div>)}
            </div>
            <div className="hidden md:grid grid-cols-7 gap-1">
                {days.map(({ day, key }) => (
                    <div key={key} className="bg-gray-700/30 min-h-[100px] p-1 rounded-sm text-sm">
                        {day && (
                            <>
                                <span className={`p-1 ${new Date().getDate() === day && new Date().getMonth() === currentDate.getMonth() ? 'bg-purple-600 rounded-full text-white font-bold' : ''}`}>
                                    {day}
                                </span>
                                <div className="space-y-1 mt-1">
                                    {(eventsByDate[day] || []).map(event => (
                                        <button 
                                            key={event.id} 
                                            onClick={() => setSelectedEvent(event)}
                                            className={`w-full text-left text-xs p-1 rounded ${eventTypeStyles[event.type]} truncate`}
                                        >
                                            {event.title}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
            
            {/* Agenda View for Mobile */}
            <div className="md:hidden space-y-2">
                {eventsForCurrentMonth.length > 0 ? eventsForCurrentMonth.map(event => (
                    <button key={event.id} onClick={() => setSelectedEvent(event)} className={`w-full text-left flex items-center p-3 rounded-lg ${eventTypeStyles[event.type].replace('bg-', 'bg-opacity-20 ')}`}>
                        <div className={`w-12 text-center mr-3 p-1 rounded-md ${eventTypeStyles[event.type]}`}>
                            <p className="font-bold text-lg">{new Date(event.date).getDate()}</p>
                            <p className="text-xs">{new Date(event.date).toLocaleString('default', { month: 'short' })}</p>
                        </div>
                        <div>
                             <p className="font-semibold text-white">{event.title}</p>
                             <p className="text-xs capitalize">{event.type.replace('_', ' ')}</p>
                        </div>
                    </button>
                )) : <p className="text-center text-gray-400 py-8">No events for this month.</p>}
            </div>

            <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)} title={selectedEvent?.title || ''}>
                {selectedEvent && (
                    <div className="space-y-3 text-gray-300">
                        <p className={`capitalize px-2 py-1 text-xs font-medium rounded-full inline-block ${eventTypeStyles[selectedEvent.type]}`}>{selectedEvent.type.replace('_',' ')}</p>
                        <p><strong>Date:</strong> {new Date(selectedEvent.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        {selectedEvent.startTime && <p><strong>Time:</strong> {selectedEvent.startTime} - {selectedEvent.endTime}</p>}
                        {selectedEvent.description && <p>{selectedEvent.description}</p>}
                        {selectedEvent.type === EventType.VIRTUAL_CLASS && (
                            <Button onClick={() => window.open(selectedEvent.link, '_blank')} className="mt-4 w-full">
                                <Icon name="video" className="w-5 h-5 mr-2" /> Join Virtual Class
                            </Button>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default EventsCalendar;
