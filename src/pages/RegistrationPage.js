import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase/config';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc, doc, serverTimestamp } from 'firebase/firestore';

// A visual progress bar component
const ProgressBar = ({ currentStep, totalSteps }) => {
    const progress = (currentStep / totalSteps) * 100;
    return (
        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
            <div className="bg-mm-teal h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.5s ease-in-out' }}></div>
        </div>
    );
};

export default function RegistrationPage() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        role: 'patient',
        fullName: '',
        age: '',
        gender: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        diagnosisDate: '',
        alzheimerStage: 'early',
        knownConditions: '',
        favoriteFood: '',
        knownPlaces: '',
        hobbies: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters long.');
            setLoading(false);
            return;
        }

        try {
            // 1. Create user in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
            const user = userCredential.user;

            // 2. Prepare user data for Firestore (DO NOT store password)
            const { password, ...userDataForFirestore } = formData;
            userDataForFirestore.createdAt = serverTimestamp();
            userDataForFirestore.status = 'pending'; // For Admin approval

            // 3. Save user data to Firestore with the same UID as the auth user
            await setDoc(doc(db, 'users', user.uid), userDataForFirestore);

            // 4. Registration complete, navigate to a pending page or login
            navigate('/pending-approval');

        } catch (err) {
            if (err.code === 'auth/email-already-in-use') {
                setError('This email address is already in use.');
            } else {
                setError('An error occurred during registration. Please try again.');
            }
            console.error("Registration error:", err);
        } finally {
            setLoading(false);
        }
    };
    
    // --- Render Logic ---
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
            <div className="max-w-xl w-full bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Join MemoryMate</h1>
                <p className="text-gray-500 text-center mb-8">Let's set up your profile</p>

                <ProgressBar currentStep={step} totalSteps={5} />

                <form onSubmit={handleSubmit}>
                    {step === 1 && <Step1 data={formData} handleChange={handleChange} />}
                    {step === 2 && <Step2 data={formData} handleChange={handleChange} />}
                    {step === 3 && <Step3 data={formData} handleChange={handleChange} />}
                    {step === 4 && <Step4 data={formData} handleChange={handleChange} />}
                    {step === 5 && <Step5 data={formData} />}

                    {error && <p className="text-red-500 text-sm text-center mt-4">{error}</p>}

                    {/* Navigation Buttons */}
                    <div className="mt-8 flex justify-between items-center">
                        {step > 1 ? (
                            <button type="button" onClick={prevStep} className="px-6 py-2 bg-gray-200 text-gray-800 rounded-full font-semibold">
                                Back
                            </button>
                        ) : <div></div>}

                        {step < 5 ? (
                             <button type="button" onClick={nextStep} className="px-6 py-2 bg-mm-teal text-white rounded-full font-semibold">
                                Next
                            </button>
                        ) : (
                            <button type="submit" disabled={loading} className="px-6 py-2 bg-green-600 text-white rounded-full font-semibold disabled:bg-green-300">
                                {loading ? 'Submitting...' : 'Submit for Approval'}
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}

// --- Step Components ---
const inputStyles = "w-full p-3 bg-gray-100 text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-mm-teal";

const Step1 = ({ data, handleChange }) => (
    <div className="space-y-4">
        <h2 className="font-bold text-xl text-gray-700">Basic Details</h2>
        <div>
            <label className="font-medium text-gray-600">I am a...</label>
            <select name="role" value={data.role} onChange={handleChange} className={inputStyles}>
                <option value="patient">Patient</option>
                <option value="caregiver">Caregiver</option>
            </select>
        </div>
        <input name="fullName" value={data.fullName} onChange={handleChange} placeholder="Full Name" className={inputStyles} required />
        <input name="age" value={data.age} onChange={handleChange} placeholder="Age" type="number" className={inputStyles} required />
        <select name="gender" value={data.gender} onChange={handleChange} className={inputStyles} required>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
        </select>
    </div>
);

const Step2 = ({ data, handleChange }) => (
    <div className="space-y-4">
        <h2 className="font-bold text-xl text-gray-700">Account & Contact Info</h2>
        <input name="email" value={data.email} onChange={handleChange} placeholder="Email Address" type="email" className={inputStyles} required />
        <input name="password" value={data.password} onChange={handleChange} placeholder="Password (min. 6 characters)" type="password" className={inputStyles} required />
        <input name="phone" value={data.phone} onChange={handleChange} placeholder="Phone Number" type="tel" className={inputStyles} />
        <textarea name="address" value={data.address} onChange={handleChange} placeholder="Home Address" className={inputStyles}></textarea>
    </div>
);

const Step3 = ({ data, handleChange }) => (
    <div className="space-y-4">
        <h2 className="font-bold text-xl text-gray-700">Medical Information (Optional)</h2>
        <div>
            <label className="font-medium text-gray-600">Diagnosis Date</label>
            <input name="diagnosisDate" value={data.diagnosisDate} onChange={handleChange} type="date" className={inputStyles} />
        </div>
        <div>
            <label className="font-medium text-gray-600">Assumed Stage</label>
            <select name="alzheimerStage" value={data.alzheimerStage} onChange={handleChange} className={inputStyles}>
                <option value="early">Early-Stage</option>
                <option value="middle">Middle-Stage</option>
                <option value="late">Late-Stage</option>
            </select>
        </div>
        <textarea name="knownConditions" value={data.knownConditions} onChange={handleChange} placeholder="Any other known medical conditions..." className={inputStyles}></textarea>
    </div>
);

const Step4 = ({ data, handleChange }) => (
    <div className="space-y-4">
        <h2 className="font-bold text-xl text-gray-700">Personal Preferences (for Games)</h2>
        <input name="hobbies" value={data.hobbies} onChange={handleChange} placeholder="Hobbies (e.g., gardening, painting)" className={inputStyles} />
        <input name="favoriteFood" value={data.favoriteFood} onChange={handleChange} placeholder="Favorite Food (e.g., apple pie)" className={inputStyles} />
        <input name="knownPlaces" value={data.knownPlaces} onChange={handleChange} placeholder="Familiar Places (e.g., hometown, favorite park)" className={inputStyles} />
    </div>
);

const Step5 = ({ data }) => (
     <div className="space-y-2">
        <h2 className="font-bold text-xl text-gray-700">Summary & Confirmation</h2>
        <p className="text-gray-600">Please review your information before submitting.</p>
        <div className="p-4 bg-gray-50 rounded-lg max-h-64 overflow-y-auto">
            <p><strong>Role:</strong> {data.role}</p>
            <p><strong>Name:</strong> {data.fullName}</p>
            <p><strong>Email:</strong> {data.email}</p>
            <p><strong>Age:</strong> {data.age}</p>
            <p><strong>Hobbies:</strong> {data.hobbies}</p>
        </div>
        <p className="text-sm text-gray-500 pt-4">By submitting, you agree to our terms and conditions. Your account will be pending administrator approval.</p>
    </div>
);