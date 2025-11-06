import emailjs from '@emailjs/browser';

// ⚠️ Replace with your real EmailJS credentials
const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_xxxxxx',
  TEMPLATE_ID: 'template_yyyyyy',
  USER_ID: 'your_public_key'
};

// Initialize EmailJS with your public key
emailjs.init(EMAILJS_CONFIG.USER_ID);

export const sendEmployeeEmail = async (formData) => {
  try {
    const templateParams = {
      to_email: 'jagan@vunathitech.in',
      from_name: 'Employee Form System',
      employee_name: formData.name,
      date_of_joining: formData.dateOfJoining,
      employee_id: formData.employeeId,
      consultant_name: formData.consultantName,
      submission_date: new Date().toLocaleDateString(),
      submission_time: new Date().toLocaleTimeString()
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams
    );

    console.log('✅ Email sent successfully:', response);
    return response;
  } catch (error) {
    console.error('❌ Failed to send email:', error);
    throw new Error('Failed to send email. Please try again.');
  }
};
