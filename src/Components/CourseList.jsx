import React from 'react';

const courses = [
  { title: 'React Basics', duration: '4 weeks' },
  { title: 'JavaScript Essentials', duration: '3 weeks' },
  { title: 'Frontend with Tailwind', duration: '2 weeks' },
];

const CourseList = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Courses</h2>
      <ul style={styles.list}>
        {courses.map((course, index) => (
          <li key={index} style={styles.item}>
            <span style={styles.title}>{course.title}</span>
            <span style={styles.duration}>{course.duration}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: 'lightblue',
    padding: '20px',
    margin:'30px',
    borderRadius: '8px',
    marginBottom: '20px',
  },
  heading: {
    marginBottom: '10px',
    color: '#333',
  },
  list: {
    listStyleType: 'none',
    paddingLeft: 0,
  },
  item: {
    marginBottom: '10px',
    display: 'flex',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: '10px',
    borderRadius: '5px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  title: {
    fontWeight: 'bold',
  },
  duration: {
    color: '#666',
  },
};

export default CourseList;
