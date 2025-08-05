import React from 'react';

const FooterContact = () => {
  return (
    <footer style={styles.footer}>
      <h3 style={styles.heading}>Get in Touch</h3>
      <div style={styles.contactItem}>
        <span style={styles.icon}>📞</span>
        <span style={styles.text}>+91 9876543210</span>
      </div>
      <div style={styles.contactItem}>
        <span style={styles.icon}>📧</span>
        <span style={styles.text}>support@learnzone.com</span>
      </div>
      <p style={styles.copy}>&copy; 2025 LearnZone. Crafted with ❤️</p>
    </footer>
  );
};

const styles = {
  footer: {
    background: 'linear-gradient(90deg, #0f2027, #203a43, #2c5364)',
    color: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    fontFamily: 'Arial, sans-serif',
    padding: '30px 20px',
    borderRadius: '12px',
  
    marginTop: '40px',
  },
  heading: {
    fontSize: '1.6rem',
    marginBottom: '20px',
    fontWeight: '600',
    color: '#a8edea',
  },
  contactItem: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '12px',
    fontSize: '1rem',
  },
  icon: {
    marginRight: '10px',
    fontSize: '1.2rem',
  },
  text: {
    fontWeight: '500',
    color: '#f5f5f5',
  },
  copy: {
    marginTop: '25px',
    fontSize: '0.85rem',
    opacity: 0.7,
  },
};

export default FooterContact;
