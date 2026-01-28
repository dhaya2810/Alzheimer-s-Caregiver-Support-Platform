import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../../firebase/config'; // Make sure this path is correct for your structure
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc, doc, serverTimestamp } from 'firebase/firestore';

// --- Reusable Sub-components for this page ---

const Header = ({ onBack }) => (
    <div className="flex items-center bg-mm-background p-4 pb-2">
        <button onClick={onBack} className="text-mm-text size-12 flex shrink-0 items-center justify-start">
            <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
            </svg>
        </button>
        <h2 className="text-mm-text text-lg font-bold flex-1 text-center pr-12">Sign Up</h2>
    </div>
);

const ProgressDots = ({ totalSteps, currentStep }) => (
    <div className="flex w-full flex-row items-center justify-center gap-3 py-5">
        {Array.from({ length: totalSteps }).map((_, index) => (
            <div key={index} className={`h-2 w-2 rounded-full transition-colors ${index + 1 === currentStep ? 'bg-mm-dot-active' : 'bg-mm-dot-inactive'}`}></div>
        ))}
    </div>
);

const FormInput = (props) => (
    <div className="flex max-w-[480px] px-4 py-3">
        <label className="flex-1">
            <input
                className="form-input w-full rounded-xl text-mm-text focus:outline-0 focus:ring-2 focus:ring-mm-dot-active border-none bg-mm-input-bg h-14 placeholder:text-mm-placeholder p-4 text-base"
                {...props}
            />
        </label>
    </div>
);

const RadioButton = ({ label, name, value, checked, onChange }) => (
    <label className={`text-sm font-medium flex items-center justify-center rounded-xl border px-4 h-11 text-mm-text relative cursor-pointer has-[:checked]:border-2 has-[:checked]:px-[15px] has-[:checked]:border-mm-dot-active transition-all ${checked ? 'border-2 border-mm-dot-active px-[15px]' : 'border-mm-border'}`}>
        {label}
        <input type="radio" className="invisible absolute" name={name} value={value} checked={checked} onChange={onChange} />
    </label>
);

// --- Main Registration Component ---

export default function RegistrationForm() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        role: 'patient',
        fullName: '',
        email: '',
        password: '',
        // We can add more fields from your design here later
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const totalSteps = 4; // Simplified to the core steps for now

    const handleChange = (e) => {
        setFormData(prevState => ({ ...prevState, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        setError('');

        console.log("--- Starting Submission Process ---");
        console.log("Data to submit:", formData);

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters.");
            setLoading(false);
            return;
        }

        try {
            console.log("Step A: Attempting to create user in Auth...");
            const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
            const user = userCredential.user;
            console.log("✅ Step A SUCCESS: Auth user created with UID:", user.uid);

            const { password, ...userDataForFirestore } = formData;
            userDataForFirestore.createdAt = serverTimestamp();
            userDataForFirestore.status = 'pending';

            console.log("Step B: Data prepared for Firestore:", userDataForFirestore);
            
            console.log("Step C: Attempting to save data to 'users' collection with doc ID:", user.uid);
            await setDoc(doc(db, "users", user.uid), userDataForFirestore);
            console.log("✅ Step C SUCCESS: User data saved to Firestore!");

            console.log("Step D: Redirecting to /pending-approval");
            navigate('/pending-approval');

        } catch (err) {
            setError('An error occurred. Check the console for details.');
            console.error("❌ SUBMISSION FAILED:", err);
            console.error("Error Code:", err.code);
            console.error("Error Message:", err.message);
        } finally {
            setLoading(false);
            console.log("--- Submission Process Finished ---");
        }
    };

    const nextStep = () => {
        if (step < totalSteps) setStep(s => s + 1);
        else handleSubmit();
    };

    const prevStep = () => {
        if (step > 1) setStep(s => s - 1);
        else navigate('/login');
    };

    const renderStepContent = () => {
        switch (step) {
            case 1:
                return (
                    <>
                        <h1 className="text-mm-text text-[22px] font-bold px-4 text-left pb-3 pt-5">I am a...</h1>
                        <div className="flex flex-wrap gap-3 p-4">
                            <RadioButton label="Patient" name="role" value="patient" checked={formData.role === 'patient'} onChange={handleChange} />
                            <RadioButton label="Caregiver" name="role" value="caregiver" checked={formData.role === 'caregiver'} onChange={handleChange} />
                        </div>
                    </>
                );
            case 2:
                return (
                    <>
                        <h1 className="text-mm-text text-[22px] font-bold px-4 text-left pb-3 pt-5">What's your full name?</h1>
                        <FormInput name="fullName" type="text" placeholder="Full Name" value={formData.fullName} onChange={handleChange} />
                    </>
                );
            case 3:
                return (
                     <>
                        <h1 className="text-mm-text text-[22px] font-bold px-4 text-left pb-3 pt-5">And your email?</h1>
                        <FormInput name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
                    </>
                );
            case 4:
                return (
                     <>
                        <h1 className="text-mm-text text-[22px] font-bold px-4 text-left pb-3 pt-5">Create a secure password</h1>
                        <FormInput name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} />
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="relative flex size-full min-h-screen flex-col bg-mm-background justify-between overflow-x-hidden">
            <div>
                <Header onBack={prevStep} />
                <ProgressDots totalSteps={totalSteps} currentStep={step} />
                <div className="animate-fade-in">
                    {renderStepContent()}
                </div>
            </div>
            <div>
                {error && <p className="text-red-500 text-sm text-center px-4 pb-2">{error}</p>}
                <div className="flex justify-between gap-3 px-4 py-3">
                    <button onClick={prevStep} className="flex flex-1 cursor-pointer items-center justify-center rounded-full h-12 px-5 bg-mm-button-secondary text-mm-text text-base font-bold">
                        Back
                    </button>
                    <button onClick={nextStep} disabled={loading} className="flex flex-1 cursor-pointer items-center justify-center rounded-full h-12 px-5 bg-mm-button-primary text-white text-base font-bold disabled:bg-opacity-50">
                        {loading ? 'Submitting...' : (step === totalSteps ? 'Finish' : 'Next')}
                    </button>
                </div>
            </div>
        </div>
    );
}