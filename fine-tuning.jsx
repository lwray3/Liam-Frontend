import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

const FineTuning = () => {
  const sidebarVisible = true;
  const hyperparameters = [
    { label: "Eval Steps" },
    { label: "Gradient Accumulation Steps" },
    { label: "Learning Rate", step: "any" },
    { label: "Logging Steps" },
    { label: "Epochs" },
    { label: "Per Device Eval Batch Size" },
    { label: "Per Device Train Batch Size" },
    { label: "Save Steps" },
    { label: "Save Total Limit" },
    { label: "Send" },
    { label: "Warmup Ratio", step: "any" },
    { label: "Weight Decay", step: "any" },
  ];

  useEffect(() => {
    document.body.style.margin = 0;
    document.body.style.padding = 0;
    document.documentElement.style.height = "100%";
    document.body.style.height = "100%";
  }, []);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Segoe UI",
        backgroundColor: "#24275C",
        color: "white",
        overflowY: "auto",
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
        <hr style={{ borderColor: "#555", width: "100%" }} />
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", position: "relative", minHeight: 0 }}>
        {/* Header */}
        <div style={headerTitleStyle}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src="/logo.png" alt="Logo" style={{ maxWidth: "60px", marginRight: "15px" }} />
            <div style={formColour}>
              <div style={{ fontWeight: "bold", fontSize: "24px" }}>Intelligent Data Science Lab</div>
            </div>
          </div>
        </div>

        {/* Hyperparameter Form */}
        <div className="card-section" style={cardSectionStyle}>
          <div style={formColour}>
            <h5 style={{ marginBottom: "25px", fontWeight: 600 }}>Set Hyperparameters</h5>
          </div>
          <div className="hyperparameter-column" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {hyperparameters.map((param, index) => (
              <div key={index}>
                <label className="form-label" style={formLabelStyle}>{param.label}</label>
                <input
                  type="number"
                  step={param.step || "1"}
                  className="form-control"
                  style={formControlStyle}
                />
              </div>
            ))}
          </div>

          {/* Next Button */}
          {/* Back and Next Buttons (Symmetrical) */}
<div className="mt-4" style={{ display: "flex", justifyContent: "flex-end" }}>
  <Link to="/dataset" className="btn" style={{ ...nextButtonStyle, ...formColour }}>
  Next
</Link>

</div>

        </div>
      </div>
    </div>
  );
};

// --- Styles ---

const formColour = {
  color: "#aaadef",
};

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

const headerTitleStyle = {
  backgroundColor: "#181b3a",
  padding: "16px 24px",
  borderRadius: "20px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
  margin: "20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  height: "60px",
  width: "90%",
  marginLeft: "60px",
};

const cardSectionStyle = {
  backgroundColor: "#282b6c",
  padding: "24px",
  borderRadius: "8px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  width: "90%",
  maxWidth: "1500px",
  margin: "0 auto",
};

const formLabelStyle = {
  fontWeight: 500,
  fontSize: "14px",
  color: "#aaadef",
};

const formControlStyle = {
  backgroundColor: "rgba(233, 78, 119, 0.2)",
  color: "#E94E77",
  border: "1px solid #E94E77",
  borderRadius: "8px",
  padding: "10px",
  fontFamily: "monospace",
  fontSize: "14px",
  boxShadow: "none",
  outline: "none",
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

export default FineTuning;
