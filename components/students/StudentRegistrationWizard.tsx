
import React, { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import { useToast } from '../common/Toast';
import * as studentService from '../../services/studentService';

interface StudentRegistrationWizardProps {
  onFinish: () => void;
}

const steps = ['Personal', 'Parent', 'Academic', 'Review'];

const StudentRegistrationWizard: React.FC<StudentRegistrationWizardProps> = ({ onFinish }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        personal: { fullName: '', email: '', dob: '', bloodGroup: '' },
        parent: { fatherName: '', motherName: '' },
        academic: { admissionDate: '', class: '' },
    });
    const [isLoading, setIsLoading] = useState(false);
    const { showToast, ToastComponent } = useToast();

    const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    const handleBack = () => setCurrentStep(prev => Math.max(prev - 1, 0));

    const handleSubmit = async () => {
        setIsLoading(true);
        try {
            const result = await studentService.addStudent(formData);
            if(result.success) {
                showToast('Student registered successfully!', 'success');
                setTimeout(onFinish, 2000);
            } else {
                showToast('Registration failed. Please try again.', 'error');
            }
        } catch (error) {
            showToast('An error occurred.', 'error');
        } finally {
            setIsLoading(false);
        }
    };
    
    const renderStepContent = () => {
        switch(currentStep) {
            case 0:
                return (
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Personal Information</h3>
                        <Input label="Full Name" placeholder="Enter student's full name" />
                        <Input label="Email Address" type="email" placeholder="Enter email" />
                        <Input label="Date of Birth" type="date" />
                        <Input label="Blood Group" placeholder="e.g., O+" />
                    </div>
                );
            case 1:
                return (
                     <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Parent/Guardian Information</h3>
                        <Input label="Father's Name" />
                        <Input label="Mother's Name" />
                    </div>
                );
            case 2:
                return (
                     <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Academic Information</h3>
                        <Input label="Admission Date" type="date" />
                        <Input label="Class" placeholder="Enter class" />
                    </div>
                );
            case 3:
                return (
                    <div>
                        <h3 className="text-lg font-semibold">Review and Submit</h3>
                        <p className="text-gray-400">Please review all the information before submitting.</p>
                        {/* Display summary of formData here */}
                    </div>
                );
            default: return null;
        }
    }

    return (
        <div className="space-y-6">
            <ToastComponent />
            <h1 className="text-3xl font-bold">New Student Registration</h1>

            <div className="bg-gray-800 p-8 rounded-lg">
                {/* Stepper */}
                <div className="mb-8">
                    <ol className="flex items-center w-full">
                        {steps.map((step, index) => (
                             <li key={step} className={`flex w-full items-center ${index < steps.length -1 ? "after:content-[''] after:w-full after:h-1 after:border-b after:border-4 after:inline-block" : ""} ${index <= currentStep ? 'text-purple-400 after:border-purple-600' : 'text-gray-500 after:border-gray-700'}`}>
                                <span className={`flex items-center justify-center w-10 h-10 rounded-full lg:h-12 lg:w-12 shrink-0 ${index <= currentStep ? 'bg-purple-600' : 'bg-gray-700'}`}>
                                    {step.charAt(0)}
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
                
                <div className="min-h-[250px]">
                    {renderStepContent()}
                </div>
                
                {/* Navigation */}
                <div className="flex justify-between mt-8 border-t border-gray-700 pt-6">
                    <Button variant="secondary" onClick={handleBack} disabled={currentStep === 0}>Back</Button>
                    
                    {currentStep < steps.length - 1 ? (
                        <Button onClick={handleNext}>Next</Button>
                    ) : (
                        <Button onClick={handleSubmit} isLoading={isLoading}>Submit Registration</Button>
                    )}
                </div>
            </div>
             <Button variant="secondary" onClick={onFinish} className="w-auto">Cancel</Button>
        </div>
    );
};

export default StudentRegistrationWizard;
