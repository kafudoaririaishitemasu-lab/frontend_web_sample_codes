import React from 'react'

function NavBar({ home, service, about, contact }) {
  return (
    <nav style={styles.nav}>
      <ul style={styles.ul}>
        <li style={styles.li}><a href="#home" style={styles.link}>{home}</a></li>
        <li style={styles.li}><a href="#service" style={styles.link}>{service}</a></li>
        <li style={styles.li}><a href="#about" style={styles.link}>{about}</a></li>
        <li style={styles.li}><a href="#contact" style={styles.link}>{contact}</a></li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: '#282c34',
    padding: '10px 20px',
  },
  ul: {
    listStyle: 'none',
    display: 'flex',
    justifyContent: 'space-around',
    margin: 0,
    padding: 0,
  },
  li: {
    margin: 0,
  },
  link: {
    color: '#61dafb',
    textDecoration: 'none',
    fontSize: '18px',
  },
};

export default NavBar;
