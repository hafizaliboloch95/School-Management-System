
import React, { useState, useEffect, useCallback } from 'react';
import * as academicService from '../../services/academicService';
import { ClassInfo, TimetablePeriod, TimetableEntry } from '../../types';
import Button from '../common/Button';

const TimetableManager: React.FC = () => {
    const [classes, setClasses] = useState<ClassInfo[]>([]);
    const [periods, setPeriods] = useState<TimetablePeriod[]>([]);
    const [selectedSection, setSelectedSection] = useState<string>('');
    const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [draggedItem, setDraggedItem] = useState<TimetableEntry | null>(null);

    useEffect(() => {
        const loadInitialData = async () => {
            setIsLoading(true);
            const classData = await academicService.getClasses();
            const periodData = await academicService.getTimetablePeriods();
            setClasses(classData);
            setPeriods(periodData);
            if (classData.length > 0 && classData[0].sections.length > 0) {
                setSelectedSection(classData[0].sections[0].id);
            }
            setIsLoading(false);
        };
        loadInitialData();
    }, []);

    const fetchTimetable = useCallback(async () => {
        if (!selectedSection) return;
        setIsLoading(true);
        const ttData = await academicService.getTimetable(selectedSection);
        setTimetable(ttData);
        checkForAllConflicts(ttData);
        setIsLoading(false);
    }, [selectedSection]);

    useEffect(() => {
        fetchTimetable();
    }, [fetchTimetable]);
    
    const handleGenerate = async () => {
        if (!selectedSection) return;
        setIsGenerating(true);
        const newTimetable = await academicService.generateTimetable(selectedSection);
        setTimetable(newTimetable);
        checkForAllConflicts(newTimetable);
        setIsGenerating(false);
    }
    
    const checkForAllConflicts = (currentTimetable: TimetableEntry[]) => {
        const teacherSchedule: Record<string, string> = {}; // key: `day-period`, value: teacherId
        const conflicts = new Set<string>();

        currentTimetable.forEach(entry => {
            const key = `${entry.dayOfWeek}-${entry.periodId}`;
            if (teacherSchedule[key] && teacherSchedule[key] !== entry.teacherId) {
                // This is a simplified conflict check for demonstration: just checks if a teacher is double-booked anywhere.
                // A real implementation would check against ALL sections.
                 conflicts.add(entry.id);
                 const existingEntry = currentTimetable.find(e => e.dayOfWeek === entry.dayOfWeek && e.periodId === entry.periodId && e.teacherId === teacherSchedule[key]);
                 if (existingEntry) conflicts.add(existingEntry.id);
            } else {
                teacherSchedule[key] = entry.teacherId;
            }
        });
        
        setTimetable(prev => prev.map(e => ({...e, hasConflict: conflicts.has(e.id)})));
    }


    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, entry: TimetableEntry) => {
        setDraggedItem(entry);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', entry.id);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, day: number, periodId: string) => {
        e.preventDefault();
        if (!draggedItem) return;

        const targetEntry = timetable.find(entry => entry.dayOfWeek === day && entry.periodId === periodId);

        const newTimetable = timetable.map(entry => {
            // Swap logic
            if (entry.id === draggedItem.id) {
                return { ...entry, dayOfWeek: day, periodId: periodId };
            }
            if (targetEntry && entry.id === targetEntry.id) {
                return { ...entry, dayOfWeek: draggedItem.dayOfWeek, periodId: draggedItem.periodId };
            }
            return entry;
        });
        
        setTimetable(newTimetable);
        checkForAllConflicts(newTimetable);
        setDraggedItem(null);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };


    const grid: (TimetableEntry | null)[][] = Array(periods.length).fill(null).map(() => Array(5).fill(null));
    timetable.forEach(entry => {
        const periodIndex = periods.findIndex(p => p.id === entry.periodId);
        const dayIndex = entry.dayOfWeek - 1;
        if (periodIndex !== -1 && dayIndex >= 0 && dayIndex < 5) {
            grid[periodIndex][dayIndex] = entry;
        }
    });

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <h2 className="text-xl font-semibold">Timetable</h2>
                    <select
                        value={selectedSection}
                        onChange={(e) => setSelectedSection(e.target.value)}
                        className="p-2 bg-gray-700 border border-gray-600 rounded-md"
                    >
                        {classes.map(c => (
                            <optgroup label={c.className} key={c.id}>
                                {c.sections.map(s => <option key={s.id} value={s.id}>{s.sectionName}</option>)}
                            </optgroup>
                        ))}
                    </select>
                </div>
                <Button onClick={handleGenerate} isLoading={isGenerating}>
                    {isGenerating ? 'Generating...' : 'Auto-Generate'}
                </Button>
            </div>
            
            <div className="overflow-x-auto bg-gray-800 rounded-lg p-4">
                <div className="grid grid-cols-6 min-w-[800px]">
                    {/* Header */}
                    <div className="text-sm text-gray-400 p-2">Time</div>
                    {days.map(day => <div key={day} className="text-center font-semibold p-2">{day}</div>)}
                    
                    {/* Body */}
                    {periods.map((period, periodIndex) => (
                        <React.Fragment key={period.id}>
                            <div className="text-sm text-gray-400 p-2 border-t border-gray-700">{period.startTime} - {period.endTime}</div>
                            {days.map((_, dayIndex) => {
                                 const entry = grid[periodIndex][dayIndex];
                                 return (
                                     <div 
                                         key={`${dayIndex}-${periodIndex}`}
                                         className={`p-2 border-t border-l border-gray-700 min-h-[80px] ${period.isBreak ? 'bg-gray-700/50' : ''}`}
                                         onDrop={(e) => handleDrop(e, dayIndex + 1, period.id)}
                                         onDragOver={handleDragOver}
                                     >
                                        {!period.isBreak && entry && (
                                            <div
                                                draggable
                                                onDragStart={(e) => handleDragStart(e, entry)}
                                                className={`p-2 rounded-md cursor-move h-full flex flex-col justify-center text-center text-xs border ${entry.subjectColor || 'bg-gray-600/20 border-gray-600'} ${entry.hasConflict ? '!border-red-500 border-2 shadow-lg shadow-red-500/30' : ''}`}
                                            >
                                                <p className="font-bold text-white">{entry.subjectName}</p>
                                                <p className="text-gray-300">{entry.teacherName}</p>
                                            </div>
                                        )}
                                        {period.isBreak && <div className="text-center text-purple-300 font-semibold">{period.periodName}</div>}
                                     </div>
                                 );
                            })}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TimetableManager;
