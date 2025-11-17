import React from 'react';
const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: 'Arial, sans-serif',
    lineHeight: 1.6,
  }
};
function About() {
  return (
    <div style={styles.container}>
      <section style={styles.hero}>
        <h1 style={{ fontSize: '3.5rem', color: '#007bff' }}>Building the Future, One Component at a Time.</h1>
        <p style={{ fontSize: '1.2rem', color: '#666', marginTop: '15px' }}>
          We are a team of passionate developers committed to delivering elegant, performant, and user-friendly web experiences using the latest React technology.
        </p>
      </section>
    </div>
  );
}
export default About;