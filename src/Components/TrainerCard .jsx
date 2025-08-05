import React from 'react';

const TrainerCard = () => {
  const trainer = { name: 'Jane Doe', skill: 'React & JavaScript' };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Trainer</h3>
      <p><strong>Name:</strong> {trainer.name}</p>
      <p><strong>Skill:</strong> {trainer.skill}</p>
    </div>
  );
};

const styles = {
  card: {
    border: '2px solid #ddd',
    borderRadius: '10px',
    padding: '15px',
    backgroundColor: '#fffaf0',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    width: '240px',
    height:'300px',
    marginBottom: '20px',
  },
  title: {
    color: '#444',
    marginBottom: '10px',
  },
};

export default TrainerCard;
