import React from 'react';

const ContactFooter = () => {
  return (
    <footer style={styles.footer}>
      <h3 style={styles.heading}>Contact Us</h3>
      <div style={styles.contactItem}>
        <span style={styles.icon}>📞</span>
        <span style={styles.text}>+91 9876543210</span>
      </div>
      <div style={styles.contactItem}>
        <span style={styles.icon}>📧</span>
        <span style={styles.text}>contact@example.com</span>
      </div>
      <p style={styles.copy}>&copy; 2025 LearnZone. All rights reserved.</p>
    </footer>
  );
};

const styles = {
  footer: {
    background: 'linear-gradient(to right, #4e54c8, #8f94fb)',
    color: '#fff',
    padding: '30px 20px',
    borderRadius: '12px',
    textAlign: 'center',
    marginTop: '40px',
  },
  heading: {
    fontSize: '1.5rem',
    marginBottom: '20px',
    fontWeight: 'bold',
  },
  contactItem: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '10px',
    fontSize: '1rem',
  },
  icon: {
    marginRight: '10px',
    fontSize: '1.2rem',
  },
  text: {
    fontWeight: 500,
  },
  copy: {
    marginTop: '20px',
    fontSize: '0.9rem',
    opacity: 0.8,
  },
};

export default ContactFooter;
