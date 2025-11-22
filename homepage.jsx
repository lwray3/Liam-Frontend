import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";

const IDSLChatInterface = () => {
  const sidebarVisible = true;
  const [selectedOption, setSelectedOption] = useState('fined');

  useEffect(() => {
    document.body.style.margin = 0;
    document.body.style.padding = 0;
    document.documentElement.style.height = '100%';
    document.body.style.height = '100%';
  }, []);

  const formColour = { color: '#aaadef' };

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      fontFamily: 'Segoe UI',
      backgroundColor: '#24275C',
      color: 'white',
      overflow: 'hidden',
    }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarVisible ? '275px' : '0',
        minWidth: sidebarVisible ? '150px' : '0',
        backgroundColor: '#181b3a',
        transition: 'width 0.3s ease',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        padding: sidebarVisible ? '20px' : '0',
      }}>
        <Link to="/fine-tuning" style={navLinkStyle}>Fine-Tuning</Link>
        <hr style={{ borderColor: '#555' }} />

        <div style={{ marginTop: '20px' }}>
          <h6 style={{ marginBottom: '10px', ...formColour }}>Select LLM</h6>
          {[
            { id: 'fined', label: 'FineTuned LLM' },
            { id: 'normal', label: 'Normal AI Chatbot' },
          ].map(({ id, label }) => (
            <div key={id} style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
              <input
                type="radio"
                id={id}
                name="llmMode"
                checked={selectedOption === id}
                onChange={() => setSelectedOption(id)}
                style={{ marginRight: '10px' }}
              />
              <label htmlFor={id} style={{ cursor: 'pointer' }}>{label}</label>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        minHeight: 0,
      }}>
        <div style={topHeaderStyle}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src="logo.png" alt="Logo" style={{ maxWidth: '60px', marginRight: '15px' }} />
            <div style={formColour}>
              <div style={{ fontWeight: 'bold', fontSize: '24px' }}>Intelligent Data Science Lab</div>
            </div>
          </div>
        </div>

        <div style={profileImgStyle}><span style={{ fontSize: 24 }}>LW</span></div>

        <div style={chatContainerStyle}>
          <div style={chatContentStyle}>
            <div style={chatMessagesStyle}></div>
            <div style={inputAreaStyle}>
              <input
                type="text"
                placeholder="How can I help you today?"
                style={inputStyle}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles
const navLinkStyle = {
  color: "white",
  padding: "12px",
  margin: "10px 0",
  backgroundColor: "#f25787",
  borderRadius: "12px",
  textDecoration: "none",
  textAlign: "center",
  fontWeight: "600",
  fontSize: "14px",
  transition: "background-color 0.2s ease",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
};

const topHeaderStyle = {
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
};

const profileImgStyle = {
  width: '50px',
  height: '50px',
  borderRadius: '50%',
  position: 'absolute',
  top: '25px',
  right: '20px',
  zIndex: 1002,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#181b3a',
  color: 'white',
};

const chatContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  padding: '20px',
  width: '99%',
  overflow: 'hidden',
  minHeight: 0,
};

const chatContentStyle = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#282b6c',
  borderRadius: '20px',
  overflow: 'hidden',
  minHeight: 0,
  marginLeft: '20px',
  padding: '20px',
};

const chatMessagesStyle = {
  flex: 1,
  overflowY: 'auto',
  marginBottom: '5px',
};

const inputAreaStyle = {
  display: 'flex',
  backgroundColor: 'rgba(233, 78, 119, 0.2)',
  color: '#E94E77',
  border: '1px solid #E94E77',
  borderRadius: '12px',
  padding: '3px',
};

const inputStyle = {
  flex: 1,
  padding: '14px',
  backgroundColor: 'rgba(233, 78, 119, 0.2)',
  color: 'white',
  border: '1px solid #E94E77',
  fontSize: '16px',
};

export default IDSLChatInterface;
