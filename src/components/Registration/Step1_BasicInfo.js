import './RegistrationForm.css';
import React from 'react';

const Step1_BasicInfo = ({ nextStep, handleChange, values }) => {
  return (
    <div>
      <h2>Basic Information</h2>
      <input type="text" placeholder="Full Name" value={values.name} onChange={handleChange('name')} />
      <input type="number" placeholder="Age" value={values.age} onChange={handleChange('age')} />
      <input type="text" placeholder="Gender" value={values.gender} onChange={handleChange('gender')} />
      <input type="text" placeholder="Contact Number" value={values.contact} onChange={handleChange('contact')} />
      <button onClick={nextStep}>Next</button>
    </div>
  );
};

export default Step1_BasicInfo;

