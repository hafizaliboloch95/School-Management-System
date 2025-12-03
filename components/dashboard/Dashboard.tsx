
import React, { useState, useEffect } from 'react';
import { User, UserRole, MainView } from '../../types';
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
import ExamsDashboard from '../exams/ExamsDashboard';
import AnalyticsDashboard from '../analytics/AnalyticsDashboard';
import SchoolBot from '../ai/SchoolBot';
import SecurityDashboard from '../security/SecurityDashboard';
import IntegrationsDashboard from '../integrations/IntegrationsDashboard';
import GamificationDashboard from '../gamification/GamificationDashboard';
import TestingDashboard from '../testing/TestingDashboard';
import TransportDashboard from '../transport/TransportDashboard';
import HostelDashboard from '../hostel/HostelDashboard';
import * as feeService from '../../services/feeService';
import * as attendanceService from '../../services/attendanceService';
import * as examService from '../../services/examService';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

type StudentSubView = 'directory' | 'profile' | 'register';

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [mainView, setMainView] = useState<MainView>(user.role === UserRole.PARENT ? 'dashboard' : 'dashboard');
  const [studentView, setStudentView] = useState<StudentSubView>('directory');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeChildId, setActiveChildId] = useState<string | null>(user.role === UserRole.PARENT && user.profile.children && user.profile.children.length > 0 ? user.profile.children[0].id : null);
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [userContext, setUserContext] = useState('');

  const isAdmin = user.role === UserRole.SCHOOL_ADMIN || user.role === UserRole.SUPER_ADMIN;


  useEffect(() => {
    const buildUserContext = async () => {
        let context = `User Name: ${user.profile.fullName}\nUser Role: ${user.role}\n`;
        const targetStudentId = user.role === UserRole.PARENT ? activeChildId : (user.role === UserRole.STUDENT ? user.id.replace('user-student-', 'stu-') : null);

        if (targetStudentId) {
            try {
                const feeSummary = await feeService.getStudentFeeSummary(targetStudentId);
                const attendanceAnalytics = await attendanceService.getAttendanceAnalytics(); // Simplified for demo
                const exams = await examService.getExams();
                const upcomingExam = exams.find(e => e.status === 'upcoming' || e.status === 'live');
                
                context += `Student ID: ${targetStudentId}\n`;
                if (feeSummary) {
                    context += `Fee Due: ₹${feeSummary.totalDue.toLocaleString()}\n`;
                }
                if (attendanceAnalytics) {
                    // This is a mock since we don't have per-student analytics endpoint yet
                    const mockStudentAttendance = attendanceAnalytics.defaulterList.find(s => s.studentId === targetStudentId)?.percentage || 95;
                    context += `Attendance Percentage: ${mockStudentAttendance}%\n`;
                }
                 if (upcomingExam) {
                    context += `Next Exam: ${upcomingExam.name} on ${upcomingExam.date}\n`;
                }
            } catch (e) {
                console.error("Failed to build user context", e);
            }
        }
        setUserContext(context);
    };

    buildUserContext();
  }, [user, activeChildId]);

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
    // Parent view is now handled by the main dashboard content renderer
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
    // If parent and a child is selected, show student profile regardless of main view
    if (user.role === UserRole.PARENT && activeChildId) {
        // Here you could decide which view to show. For now, we show main dashboard.
        // A parent might have their own dashboard widgets, and a specific student view.
        // Let's assume for now they see the main dashboard with their child's context.
    }

    switch(mainView) {
        case 'dashboard':
             if (user.role === UserRole.PARENT && activeChildId) {
                // Special parent dashboard view could go here, for now showing student profile
                return <StudentProfile studentId={activeChildId} onBack={() => {}} isParentView={true} />;
            }
            return <MainDashboard user={user} userContext={userContext} onNavigate={setMainView} />;
        case 'communication':
            return <CommunicationDashboard />;
        case 'students':
            return renderStudentContent();
        case 'academics':
            return <AcademicDashboard />;
        case 'attendance':
            return <AttendanceDashboard />;
        case 'finance':
            return isAdmin ? <FeeDashboard /> : null;
        case 'hr':
            return isAdmin ? <HRDashboard /> : null;
        case 'library':
            return <LibraryDashboard />;
        case 'exams':
            return <ExamsDashboard />;
        case 'analytics':
            return isAdmin ? <AnalyticsDashboard /> : null;
        case 'security':
            return isAdmin ? <SecurityDashboard user={user} /> : null;
        case 'integrations':
            return isAdmin ? <IntegrationsDashboard /> : null;
        case 'gamification':
            return <GamificationDashboard />;
        case 'testing':
            return isAdmin ? <TestingDashboard /> : null;
        case 'transport':
            return <TransportDashboard />;
        case 'hostel':
            return <HostelDashboard />;
        default:
            return <MainDashboard user={user} userContext={userContext} onNavigate={setMainView} />;
    }
  }

  const NavLink: React.FC<{
    iconName: 'home' | 'user' | 'calendar' | 'clock' | 'dollar-sign' | 'briefcase' | 'book-open' | 'megaphone' | 'award' | 'trending-up' | 'shield' | 'zap' | 'star' | 'vial' | 'bus' | 'building';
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
                setIsSidebarOpen(false);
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
  
  const ChildSwitcher: React.FC = () => {
    if (user.role !== UserRole.PARENT || !user.profile.children || user.profile.children.length < 1) {
        return null;
    }
    return (
        <div className="p-2 md:p-0 mb-4 md:mb-0">
            <label htmlFor="child-switcher" className="sr-only">Select Child</label>
            <select
                id="child-switcher"
                value={activeChildId || ''}
                onChange={(e) => setActiveChildId(e.target.value)}
                className="w-full p-2 bg-gray-800 border-gray-700 rounded-md text-white focus:ring-purple-500 focus:border-purple-500"
            >
                {user.profile.children.map(child => (
                    <option key={child.id} value={child.id}>{child.name} - {child.class}</option>
                ))}
            </select>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex">
      {/* Overlay for mobile */}
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-10 md:hidden"></div>}

      <aside className={`fixed md:relative top-0 left-0 h-full w-64 bg-gray-800 p-4 flex flex-col z-20 transform transition-transform md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white">SMS</h1>
            <p className="text-sm text-purple-400">School Management</p>
        </div>
        <nav className="flex-1 space-y-2 overflow-y-auto">
            <NavLink iconName="home" label="Dashboard" viewName="dashboard" />
            <NavLink iconName="megaphone" label="Communication" viewName="communication" />
            <NavLink iconName="star" label="Gamification" viewName="gamification" />
            <hr className="border-gray-700 my-2" />
            
            { isAdmin && <NavLink iconName="user" label="Students" viewName="students" /> }
            <NavLink iconName="calendar" label="Academics" viewName="academics" />
            <NavLink iconName="award" label="Exams" viewName="exams" />
            <NavLink iconName="clock" label="Attendance" viewName="attendance" />
            
            { isAdmin && <NavLink iconName="dollar-sign" label="Finance" viewName="finance" /> }
            { isAdmin && <NavLink iconName="briefcase" label="Human Resources" viewName="hr" />}
            
            <NavLink iconName="book-open" label="Library" viewName="library" />
            <NavLink iconName="bus" label="Transport" viewName="transport" />
            <NavLink iconName="building" label="Hostel" viewName="hostel" />
            
            { isAdmin && <NavLink iconName="trending-up" label="Analytics" viewName="analytics" />}
            { isAdmin && <NavLink iconName="shield" label="Security" viewName="security" />}
            { isAdmin && <NavLink iconName="zap" label="Integrations" viewName="integrations" />}
            { isAdmin && <NavLink iconName="vial" label="Testing" viewName="testing" />}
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
      <div className="flex-1 flex flex-col relative h-screen">
        <header className="md:hidden bg-gray-800 p-4 flex justify-between items-center sticky top-0 z-10">
            <button onClick={() => setIsSidebarOpen(true)}>
                <Icon name="menu" className="w-6 h-6" />
            </button>
             <h1 className="text-xl font-bold text-white">SMS</h1>
             <div className="w-6"></div>
        </header>
        <main className="flex-1 p-2 md:p-6 overflow-auto">
            {user.role === UserRole.PARENT && <ChildSwitcher />}
            <div className={user.role === UserRole.PARENT ? 'mt-4 md:mt-0' : ''}>
                {renderContent()}
            </div>
        </main>
        
        <button 
            onClick={() => setIsBotOpen(true)}
            className="fixed bottom-6 right-6 bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg z-30 transition-transform hover:scale-110"
            aria-label="Open SchoolBot"
        >
            <Icon name="cpu" className="w-8 h-8"/>
        </button>

        {isBotOpen && <SchoolBot userContext={userContext} onClose={() => setIsBotOpen(false)} onNavigate={setMainView} />}
      </div>
    </div>
  );
};

export default Dashboard;
