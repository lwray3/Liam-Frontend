import React from 'react';
import { Link } from 'react-router-dom';

const UploadDataset = () => {
  const styles = {
    sidebar: {
      width: '275px',
      minWidth: '150px',
      backgroundColor: '#181b3a',
      transition: 'width 0.3s ease',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px',
    },
navLink: {
  color: 'white',
  padding: '12px',
  margin: '10px 0',
  backgroundColor: '#f25787', // pink background
  borderRadius: '12px',
  textDecoration: 'none',
  textAlign: 'center',
  fontWeight: '600',
  fontSize: '14px',
  transition: 'background-color 0.2s ease',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
},
    main: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'Segoe UI',
      backgroundColor: '#24275C',
      color: 'white',
      height: '100vh',
    },
headerTitle: {
  backgroundColor: '#181b3a',
  borderRadius: '20px',
  padding: '0 30px',
  margin: '20px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  height: '60px',
  width: '90%',
  marginLeft: '40px',
},
    headerImg: {
      maxWidth: '60px',
      marginRight: '15px',
    },
    formColour: {
      color: '#aaadef',
    },
    cardSection: {
      backgroundColor: '#282b6c',
      padding: '24px',
      borderRadius: '8px',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      width: '40%',
      margin: '0 auto',
      textAlign: 'center',
    },
    uploadBtnImg: {
      width: '20px',
      marginRight: '6px',
    },
    uploadButton: {
      marginTop: '10px',
      backgroundColor: '#24275C',
      color: 'white',
      border: '1px solid white',
      width: '100%',
    },
    nextButton: {
      backgroundColor: '#282b6c',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      padding: '12px 24px',
      fontSize: '16px',
      textDecoration: 'none',
      display: 'inline-block',
      marginTop: '24px',
    },
    navButtons: {
      marginTop: '1.5rem',
      display: 'flex',
      justifyContent: 'space-between',
    },
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <Link to="/homepage" style={styles.navLink}>Chat</Link>
        <Link to="/fine-tuning" style={styles.navLink}>Fine-Tuning</Link>
        <hr style={{ borderColor: '#555' }} />
        
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        <div style={styles.headerTitle}>
          <img src="logo.png" alt="Logo" style={styles.headerImg} />
          <h2 className="m-0" style={styles.formColour}>Intelligent Data Science Lab</h2>
        </div>

        <div style={styles.cardSection}>
          <h5 className="mb-3" style={styles.formColour}>
            <div style={{ fontSize: '25px' }}>Upload File</div>
          </h5>
          <button className="btn" style={styles.uploadButton}>
            Upload Files
          </button>

          <div style={styles.navButtons}>
            <Link to="/dataset" className="btn" style={styles.nextButton}>
              <div style={styles.formColour}>Back</div>
            </Link>
            <Link to="/homepage" className="btn" style={styles.nextButton}>
              <div style={styles.formColour}>Finish</div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadDataset;
