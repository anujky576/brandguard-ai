// To support: system="express" scale="medium" color="light"
// import these spectrum web components modules:
import "@spectrum-web-components/theme/express/scale-medium.js";
import "@spectrum-web-components/theme/express/theme-light.js";

// To learn more about using "swc-react" visit:
// https://opensource.adobe.com/spectrum-web-components/using-swc-react/
import { Button } from "@swc-react/button";
import { Theme } from "@swc-react/theme";
import React, { useState } from "react";
import "./App.css";

const App = ({ addOnUISdk }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [brandKit, setBrandKit] = useState("Default Brand Kit");

    function handleFileUpload(event) {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            console.log("File uploaded:", file.name);
        }
    }

    function handleAnalyzeCurrentDesign() {
        console.log("Analyzing current design...");
        alert("Analyzing current design with brand kit: " + brandKit);
    }

    function handleBrowseFiles() {
        document.getElementById('fileInput').click();
    }

    return (
        // Please note that the below "<Theme>" component does not react to theme changes in Express.
        // You may use "addOnUISdk.app.ui.theme" to get the current theme and react accordingly.
        <Theme system="express" scale="medium" color="light">
            <div className="container">
                <div className="header">
                    <div className="logo">
                        <div className="logo-circle"></div>
                        <h1 className="title">BrandGuard AI</h1>
                    </div>
                </div>

                <div className="section">
                    <h2 className="section-title">Design Analyzer</h2>
                    <p className="section-description">Upload or analyze your current design</p>

                    <div className="upload-area">
                        <div className="upload-icon">☁️</div>
                        <p className="upload-text">Drag & drop files here</p>
                        <p className="upload-or">or</p>
                        <Button variant="accent" onClick={handleBrowseFiles}>
                            Browse Files
                        </Button>
                        <p className="file-formats">PNG, JPG, SVG, PDF</p>
                        <input 
                            type="file" 
                            id="fileInput" 
                            accept=".png,.jpg,.jpeg,.svg,.pdf"
                            onChange={handleFileUpload}
                            style={{ display: 'none' }}
                        />
                    </div>

                    <div className="divider">
                        <span>OR</span>
                    </div>

                    <Button 
                        variant="accent" 
                        size="l"
                        onClick={handleAnalyzeCurrentDesign}
                        style={{ width: '100%' }}
                    >
                        <span style={{ marginRight: '8px' }}>✨</span>
                        Analyze Current Design
                    </Button>

                    <div className="brand-kit-section">
                        <label className="brand-kit-label">SELECT BRAND KIT</label>
                        <select 
                            className="brand-kit-select"
                            value={brandKit}
                            onChange={(e) => setBrandKit(e.target.value)}
                        >
                            <option>Default Brand Kit</option>
                            <option>Brand Kit 1</option>
                            <option>Brand Kit 2</option>
                        </select>
                    </div>
                </div>
            </div>
        </Theme>
    );
};

export default App;
