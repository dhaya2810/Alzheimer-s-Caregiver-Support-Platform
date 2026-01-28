import React from 'react';
import './RegistrationForm.css';

const Step3_Confirmation = ({ prevStep, values }) => {
  const handleSubmit = () => {
    console.log('Submitted:', values);
    alert("Registration submitted!");
  };

  return (
    <div>
      <h2>Confirm Your Info</h2>
      <pre>{JSON.stringify(values, null, 2)}</pre>
      <button onClick={prevStep}>Back</button>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default Step3_Confirmation;

