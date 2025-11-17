
import React, { useState } from 'react';
import { User } from '../../types';
import Button from '../common/Button';
import Icon from '../common/Icon';
import StudentDirectory from '../students/StudentDirectory';
import StudentProfile from '../students/StudentProfile';
import StudentRegistrationWizard from '../students/StudentRegistrationWizard';
import AcademicDashboard from '../academics/AcademicDashboard';
import AttendanceDashboard from '../attendance/AttendanceDashboard';
import FeeDashboard from '../fees/FeeDashboard';
import HRDashboard from '../hr/HRDashboard';
import LibraryDashboard from '../library/LibraryDashboard';
import MainDashboard from './MainDashboard';
import CommunicationDashboard from '../communication/CommunicationDashboard';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

type MainView = 'dashboard' | 'students' | 'academics' | 'attendance' | 'finance' | 'hr' | 'library' | 'communication';
type StudentSubView = 'directory' | 'profile' | 'register';

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [mainView, setMainView] = useState<MainView>('dashboard');
  const [studentView, setStudentView] = useState<StudentSubView>('directory');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  const handleViewStudent = (studentId: string) => {
    setSelectedStudentId(studentId);
    setStudentView('profile');
  };
  
  const handleBackToDirectory = () => {
    setSelectedStudentId(null);
    setStudentView('directory');
  };

  const handleRegisterNewStudent = () => {
    setStudentView('register');
  };

  const renderStudentContent = () => {
    switch (studentView) {
      case 'profile':
        return <StudentProfile studentId={selectedStudentId!} onBack={handleBackToDirectory} />;
      case 'register':
        return <StudentRegistrationWizard onFinish={handleBackToDirectory} />;
      case 'directory':
      default:
        return <StudentDirectory onViewStudent={handleViewStudent} onAddStudent={handleRegisterNewStudent}/>;
    }
  };

  const renderContent = () => {
    switch(mainView) {
        case 'dashboard':
            return <MainDashboard user={user} />;
        case 'communication':
            return <CommunicationDashboard />;
        case 'students':
            return renderStudentContent();
        case 'academics':
            return <AcademicDashboard />;
        case 'attendance':
            return <AttendanceDashboard />;
        case 'finance':
            return <FeeDashboard />;
        case 'hr':
            return <HRDashboard />;
        case 'library':
            return <LibraryDashboard />;
        default:
            return <MainDashboard user={user} />;
    }
  }

  const NavLink: React.FC<{
    iconName: 'home' | 'user' | 'calendar' | 'clock' | 'dollar-sign' | 'briefcase' | 'book-open' | 'megaphone';
    label: string;
    viewName: MainView;
  }> = ({ iconName, label, viewName }) => {
    const isActive = mainView === viewName;
    return (
        <a 
            href="#" 
            onClick={(e) => {
                e.preventDefault();
                setMainView(viewName);
            }}
            className={`flex items-center p-2 text-base font-normal rounded-lg transition-colors ${
                isActive ? 'bg-purple-600 text-white' : 'text-gray-300 hover:bg-gray-700'
            }`}
        >
            <Icon name={iconName} className="w-6 h-6" />
            <span className="ml-3">{label}</span>
        </a>
    );
  };


  return (
    <div className="min-h-screen bg-gray-900 text-white flex">
      <aside className="w-64 bg-gray-800 p-4 flex flex-col">
        <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white">SMS</h1>
            <p className="text-sm text-purple-400">School Management</p>
        </div>
        <nav className="flex-1 space-y-2">
            <NavLink iconName="home" label="Dashboard" viewName="dashboard" />
            <NavLink iconName="megaphone" label="Communication" viewName="communication" />
            <hr className="border-gray-700 my-2" />
            <NavLink iconName="user" label="Students" viewName="students" />
            <NavLink iconName="calendar" label="Academics" viewName="academics" />
            <NavLink iconName="clock" label="Attendance" viewName="attendance" />
            <NavLink iconName="dollar-sign" label="Finance" viewName="finance" />
            <NavLink iconName="briefcase" label="Human Resources" viewName="hr" />
            <NavLink iconName="book-open" label="Library" viewName="library" />
        </nav>
        <div className="mt-auto">
             <div className="flex items-center space-x-3 p-2 border-t border-gray-700 pt-4">
                <img src={user.profile.photoUrl} alt={user.profile.fullName} className="w-10 h-10 rounded-full" />
                <div>
                    <p className="font-semibold">{user.profile.fullName}</p>
                    <p className="text-xs text-gray-400">{user.role}</p>
                </div>
            </div>
            <Button onClick={onLogout} variant="secondary" className="w-full mt-4">
                Log Out
            </Button>
        </div>
      </aside>
      <main className="flex-1 p-6 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;
