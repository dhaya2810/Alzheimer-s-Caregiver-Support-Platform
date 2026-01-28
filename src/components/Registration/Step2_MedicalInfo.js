import './RegistrationForm.css';
import React from 'react';

const Step2_MedicalInfo = ({ nextStep, prevStep, handleChange, values }) => {
  return (
    <div>
      <h2>Medical Information</h2>
      <input type="date" value={values.diagnosisDate} onChange={handleChange('diagnosisDate')} />
      <input type="text" placeholder="Known Conditions" value={values.knownConditions} onChange={handleChange('knownConditions')} />
      <input type="text" placeholder="Medications" value={values.medications} onChange={handleChange('medications')} />
      <button onClick={prevStep}>Back</button>
      <button onClick={nextStep}>Next</button>
    </div>
  );
};

export default Step2_MedicalInfo;

