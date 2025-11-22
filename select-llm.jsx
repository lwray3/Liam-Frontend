import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

const SelectLLM = () => {
  const [datasetType, setDatasetType] = useState('llm');
  const sidebarVisible = true;

  useEffect(() => {
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.documentElement.style.height = '100%';
    document.body.style.height = '100%';
    document.body.style.backgroundColor = '#24275C';
    document.body.style.color = 'white';
    document.body.style.fontFamily = 'Segoe UI';
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        fontFamily: 'Segoe UI',
        backgroundColor: '#24275C',
        color: 'white',
        overflow: 'hidden',
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: sidebarVisible ? '275px' : '0',
          minWidth: sidebarVisible ? '150px' : '0',
          backgroundColor: '#181b3a',
          transition: 'width 0.3s ease',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          padding: sidebarVisible ? '20px' : '0',
        }}
      >
        <Link to="/homepage" style={navLinkStyle}>Chat</Link>
        <Link to="/fine-tuning" style={navLinkStyle}>Fine-Tuning</Link>
        <hr style={{ borderColor: '#555' }} />
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {/* Header */}
        <div style={topHeaderStyle}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src="/logo.png" alt="Logo" style={{ maxWidth: "60px", marginRight: "15px" }} />
            <div style={formColour}>
              <h2 className="m-0">Intelligent Data Science Lab</h2>
            </div>
          </div>
        </div>



        {/* Card Section */}
        <div style={cardSectionStyle}>
          <h5 className="mb-4" style={{ ...formColour, fontSize: '25px' }}>
            Select LLM
          </h5>

          <div className="d-flex justify-content-center gap-4 flex-wrap">
            <DatasetOption id="llm" label="LLM" selected={datasetType === 'llm'} onChange={() => setDatasetType('llm')} />
            <DatasetOption id="rag" label="RAG Download" selected={datasetType === 'rag'} onChange={() => setDatasetType('rag')} />
            <DatasetOption id="tool" label="Tool Calling" selected={datasetType === 'tool'} onChange={() => setDatasetType('tool')} />
          </div>

          <div className="d-flex justify-content-end mt-4" style={{ width: '100%' }}>
            <Link to="/fine-tuning" className="btn" style={{ ...nextButtonStyle, ...formColour }}>
              Next
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const DatasetOption = ({ id, label, selected, onChange }) => (
  <div>
    <input type="radio" className="btn-check" name="datasetOption" id={id} autoComplete="off" checked={selected} onChange={onChange} />
    <label htmlFor={id} className="option-button" style={{ ...optionButtonStyle, ...(selected ? optionButtonActiveStyle : {}) }}>
      {label}
    </label>
  </div>
);

// Styles
const formColour = { color: "#aaadef" };

const navLinkStyle = {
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



const cardSectionStyle = {
  backgroundColor: '#282b6c',
  padding: '24px',
  borderRadius: '8px',
  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  width: '40%',
  margin: '0 auto',
  textAlign: 'center'
};

const nextButtonStyle = {
  backgroundColor: "#282b6c",
  color: "#aaadef",
  border: "none",
  borderRadius: "8px",
  padding: "12px 24px",
  fontSize: "16px",
  fontWeight: 500,
  textDecoration: "none",
};

const optionButtonStyle = {
  backgroundColor: 'transparent',
  color: '#aaadef',
  border: '1px solid transparent',
  padding: '10px 20px',
  borderRadius: '8px',
  transition: 'background-color 0.2s ease, border 0.2s ease',
};

const optionButtonActiveStyle = {
  backgroundColor: '#24275C',
  color: 'white',
  border: '1px solid #aaadef',
};

export default SelectLLM;
