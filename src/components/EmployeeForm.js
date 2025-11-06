import React, { useState } from 'react';

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"; // Replace with your script URL

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dateOfJoining: '',
    employeeId: '',
    consultantName: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.dateOfJoining) newErrors.dateOfJoining = 'Date of joining is required';
    if (!formData.employeeId.trim()) newErrors.employeeId = 'Employee ID is required';
    if (!formData.consultantName.trim()) newErrors.consultantName = 'Consultant name is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: { 'Content-Type': 'application/json' }
      });

      const result = await response.json();
      if (result.status === 'success') {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          dateOfJoining: '',
          employeeId: '',
          consultantName: ''
        });
      } else {
        throw new Error(result.message || 'Server error');
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const styles = {
    container: { maxWidth: '500px', margin: '40px auto', padding: '30px', borderRadius: '12px', backgroundColor: '#fff', boxShadow: '0 0 15px rgba(0,0,0,0.1)', fontFamily: 'Arial, sans-serif' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
    accountInfo: { display: 'flex', alignItems: 'center', gap: '10px' },
    avatar: { backgroundColor: '#1976d2', color: '#fff', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold' },
    formGroup: { marginBottom: '15px' },
    label: { display: 'block', fontWeight: 'bold', marginBottom: '6px' },
    input: { width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' },
    inputError: { border: '1px solid red' },
    errorText: { color: 'red', fontSize: '12px' },
    button: { width: '100%', padding: '12px', backgroundColor: '#1976d2', color: 'white', fontSize: '16px', border: 'none', borderRadius: '6px', cursor: 'pointer', marginTop: '10px' },
    buttonDisabled: { backgroundColor: '#90caf9' },
    successMessage: { color: 'green', marginTop: '15px' },
    errorMessage: { color: 'red', marginTop: '15px' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Employee Details</h2>
        <div style={styles.accountInfo}>
          <div style={styles.avatar}>J</div>
          <span>jagan@vunathitech.in</span>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} style={{...styles.input, ...(errors.name ? styles.inputError : {})}} placeholder="Your name" />
          {errors.name && <span style={styles.errorText}>{errors.name}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Email *</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} style={{...styles.input, ...(errors.email ? styles.inputError : {})}} placeholder="Your email" />
          {errors.email && <span style={styles.errorText}>{errors.email}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Date of Joining *</label>
          <input type="date" name="dateOfJoining" value={formData.dateOfJoining} onChange={handleChange} style={{...styles.input, ...(errors.dateOfJoining ? styles.inputError : {})}} />
          {errors.dateOfJoining && <span style={styles.errorText}>{errors.dateOfJoining}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Employee ID *</label>
          <input type="text" name="employeeId" value={formData.employeeId} onChange={handleChange} style={{...styles.input, ...(errors.employeeId ? styles.inputError : {})}} placeholder="Employee ID" />
          {errors.employeeId && <span style={styles.errorText}>{errors.employeeId}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Consultant Name *</label>
          <input type="text" name="consultantName" value={formData.consultantName} onChange={handleChange} style={{...styles.input, ...(errors.consultantName ? styles.inputError : {})}} placeholder="Consultant Name" />
          {errors.consultantName && <span style={styles.errorText}>{errors.consultantName}</span>}
        </div>

        <button type="submit" style={{...styles.button, ...(isSubmitting ? styles.buttonDisabled : {})}} disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>

        {submitStatus === 'success' && <div style={styles.successMessage}>✅ Form submitted successfully! Emails sent.</div>}
        {submitStatus === 'error' && <div style={styles.errorMessage}>❌ There was an error submitting the form. Please try again.</div>}
      </form>
    </div>
  );
};

export default EmployeeForm;
