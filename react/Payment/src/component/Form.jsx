import React, { useState } from 'react';

function Form({ requirements, buttonText, onPressed}) {
  const [formData, setFormData] = useState(
    requirements.reduce((acc, req) => ({ ...acc, [req.name]: '' }), {})
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    onPressed();  
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      {requirements.map((req, index) => (
        <div key={index} style={styles.field}>
          <label htmlFor={req.name} style={styles.label}>
            {req.label}:
          </label>
          <input
            type={req.type || 'text'}
            name={req.name}
            id={req.name}
            value={formData[req.name]}
            onChange={handleChange}
            placeholder={req.placeholder || ''}
            style={styles.input}
            required={req.required || false}
          />
        </div>
      ))}
      <button type="submit" style={styles.button}>{buttonText || 'Submit'}</button>
    </form>
  );
}

const styles = {
  form: {
    padding: '20px',
    maxWidth: '400px',
    margin: '0 auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
  },
  field: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  button: {
    display: 'block',
    width: '100%',
    padding: '10px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default Form;
