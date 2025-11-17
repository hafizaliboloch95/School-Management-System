
import React from 'react';
import { Student } from '../../types';

interface IDCardProps {
  student: Student;
}

const IDCard: React.FC<IDCardProps> = ({ student }) => {
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`StudentID:${student.studentId}`)}`;

  return (
    <div className="bg-white text-gray-900 w-full max-w-xs mx-auto rounded-lg shadow-lg font-sans">
      <div className="bg-purple-700 text-white text-center p-3 rounded-t-lg">
        <h2 className="font-bold text-lg">SCHOOL NAME</h2>
        <p className="text-xs">Student Identity Card</p>
      </div>
      <div className="p-4 flex flex-col items-center">
        <img
          src={student.user.profile.photoUrl}
          alt={student.user.profile.fullName}
          className="w-24 h-24 rounded-full border-4 border-purple-300 -mt-16"
        />
        <h3 className="text-xl font-bold mt-2">{student.user.profile.fullName}</h3>
        
        <div className="text-sm w-full mt-4 space-y-2">
            <div className="flex justify-between"><span className="font-semibold">Admission No:</span><span>{student.admissionNumber}</span></div>
            <div className="flex justify-between"><span className="font-semibold">Class:</span><span>{student.className}-{student.sectionName}</span></div>
            <div className="flex justify-between"><span className="font-semibold">Roll No:</span><span>{student.rollNumber}</span></div>
            <div className="flex justify-between"><span className="font-semibold">Blood Group:</span><span>{student.bloodGroup}</span></div>
        </div>

        <div className="mt-4">
            <img src={qrCodeUrl} alt="QR Code" className="w-24 h-24"/>
        </div>
        
        <div className="text-xs text-center mt-2 text-gray-500">
            <p>Emergency Contact: {student.parents.find(p=>p.isPrimaryContact)?.user.profile.phone}</p>
            <p>Valid Until: 2025-03-31</p>
        </div>
      </div>
    </div>
  );
};

export default IDCard;
