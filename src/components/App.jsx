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
    const [previewUrl, setPreviewUrl] = useState(null);
    const [brandKit, setBrandKit] = useState("Default Brand Kit");
    const [isLoading, setIsLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [analysisResults, setAnalysisResults] = useState(null);
    const [isDragging, setIsDragging] = useState(false);

    // Brand colors for the selected brand kit
    const brandColors = [
        { name: "Primary", hex: "#8B1538" },
        { name: "Secondary", hex: "#A91D47" },
        { name: "Accent", hex: "#C92D58" },
        { name: "Light", hex: "#FFF5F7" },
        { name: "Dark", hex: "#2C1215" }
    ];

    function handleFileUpload(event) {
        const file = event.target.files[0];
        if (file) {
            processFile(file);
        }
    }

    function processFile(file) {
        setSelectedFile(file);
        
        // Generate preview URL
        const reader = new FileReader();
        reader.onload = (e) => {
            setPreviewUrl(e.target.result);
        };
        reader.readAsDataURL(file);
        
        console.log("File uploaded:", file.name);
    }

    function handleDragOver(e) {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }

    function handleDragLeave(e) {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }

    function handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        
        const files = e.dataTransfer.files;
        if (files && files[0]) {
            const file = files[0];
            // Check file type
            if (file.type.match(/^image\/(png|jpeg|jpg|svg\+xml)/) || file.type === 'application/pdf') {
                processFile(file);
            } else {
                alert("Please upload PNG, JPG, SVG, or PDF files only.");
            }
        }
    }

    function handleAnalyzeCurrentDesign() {
        console.log("Analyzing current design...");
        performAnalysis();
    }

    function performAnalysis() {
        setIsLoading(true);
        setShowResults(false);
        
        // Simulate API call with timeout
        setTimeout(() => {
            // Mock analysis results
            const results = {
                score: 78,
                status: "warning", // "pass", "warning", "fail"
                violations: [
                    { type: "Color", message: "Using #FF5733 instead of brand primary #8B1538", severity: "high" },
                    { type: "Font", message: "Arial detected - Use Adobe Clean instead", severity: "medium" },
                    { type: "Spacing", message: "Margins don't match brand guidelines (16px vs 24px)", severity: "low" }
                ],
                recommendations: [
                    "Replace all red tones with brand primary color",
                    "Update font family to Adobe Clean",
                    "Adjust spacing to match brand grid system"
                ]
            };
            
            setAnalysisResults(results);
            setIsLoading(false);
            setShowResults(true);
        }, 2000);
    }

    function handleAnalyzeUpload() {
        if (!selectedFile) {
            alert("Please upload a file first");
            return;
        }
        performAnalysis();
    }

    function handleBrowseFiles() {
        document.getElementById('fileInput').click();
    }

    function getScoreColor(score) {
        if (score >= 80) return "#2D7A3E";
        if (score >= 60) return "#D68000";
        return "#C1292E";
    }

    function getSeverityColor(severity) {
        if (severity === "high") return "#C1292E";
        if (severity === "medium") return "#D68000";
        return "#6E6E6E";
    }

    return (
        // Please note that the below "<Theme>" component does not react to theme changes in Express.
        // You may use "addOnUISdk.app.ui.theme" to get the current theme and react accordingly.
        <Theme system="express" scale="medium" color="light">
            <div className="container">
                <div className="header">
                    <div className="logo">
                        <svg className="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2L4 6V11C4 16.55 7.84 21.74 12 23C16.16 21.74 20 16.55 20 11V6L12 2Z" fill="#8B1538"/>
                            <path d="M10 14.5L7 11.5L8.41 10.09L10 11.67L14.59 7.08L16 8.5L10 14.5Z" fill="white"/>
                        </svg>
                        <h1 className="title">BrandGuard AI</h1>
                    </div>
                </div>

                {/* Brand Color Palette */}
                <div className="brand-colors-section">
                    <h3 className="brand-colors-title">Brand Colors</h3>
                    <div className="color-palette">
                        {brandColors.map((color, index) => (
                            <div key={index} className="color-item">
                                <div className="color-swatch" style={{ backgroundColor: color.hex }}></div>
                                <div className="color-info">
                                    <span className="color-name">{color.name}</span>
                                    <span className="color-hex">{color.hex}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="section">
                    <h2 className="section-title">Design Analyzer</h2>
                    <p className="section-description">Upload or analyze your current design</p>

                    <div 
                        className={`upload-area ${isDragging ? 'dragging' : ''}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        {!previewUrl ? (
                            <>
                                <div className="upload-icon">☁️</div>
                                <p className="upload-text">Drag & drop files here</p>
                                <p className="upload-or">or</p>
                                <Button variant="accent" onClick={handleBrowseFiles}>
                                    Browse Files
                                </Button>
                                <p className="file-formats">PNG, JPG, SVG, PDF</p>
                            </>
                        ) : (
                            <div className="preview-container">
                                <img src={previewUrl} alt="Preview" className="preview-image" />
                                <div className="preview-info">
                                    <p className="preview-filename">{selectedFile?.name}</p>
                                    <Button 
                                        variant="secondary" 
                                        size="s"
                                        onClick={() => {
                                            setPreviewUrl(null);
                                            setSelectedFile(null);
                                            setShowResults(false);
                                            document.getElementById('fileInput').value = '';
                                        }}
                                    >
                                        Remove
                                    </Button>
                                </div>
                                <Button 
                                    variant="accent" 
                                    size="m"
                                    onClick={handleAnalyzeUpload}
                                    disabled={isLoading}
                                    style={{ width: '100%', marginTop: '8px' }}
                                >
                                    {isLoading ? 'Analyzing...' : '✨ Analyze This Design'}
                                </Button>
                            </div>
                        )}
                        <input 
                            type="file" 
                            id="fileInput" 
                            accept=".png,.jpg,.jpeg,.svg,.pdf"
                            onChange={handleFileUpload}
                            style={{ display: 'none' }}
                        />
                    </div>

                    {!previewUrl && (
                        <>
                            <div className="divider">
                                <span>OR</span>
                            </div>

                            <Button 
                                variant="accent" 
                                size="l"
                                onClick={handleAnalyzeCurrentDesign}
                                disabled={isLoading}
                                style={{ width: '100%' }}
                            >
                                <span style={{ marginRight: '8px' }}>✨</span>
                                {isLoading ? 'Analyzing...' : 'Analyze Current Design'}
                            </Button>
                        </>
                    )}

                    {/* Loading State */}
                    {isLoading && (
                        <div className="loading-container">
                            <div className="spinner"></div>
                            <p className="loading-text">Analyzing design against brand guidelines...</p>
                            <div className="loading-steps">
                                <p>🎨 Checking colors...</p>
                                <p>🔤 Verifying fonts...</p>
                                <p>📏 Measuring spacing...</p>
                            </div>
                        </div>
                    )}

                    {/* Analysis Results */}
                    {showResults && analysisResults && (
                        <div className="results-container">
                            <div className="score-section">
                                <div className="score-circle" style={{ borderColor: getScoreColor(analysisResults.score) }}>
                                    <span className="score-number" style={{ color: getScoreColor(analysisResults.score) }}>
                                        {analysisResults.score}
                                    </span>
                                    <span className="score-label">Brand Score</span>
                                </div>
                                <div className="score-bar">
                                    <div 
                                        className="score-fill" 
                                        style={{ 
                                            width: `${analysisResults.score}%`,
                                            backgroundColor: getScoreColor(analysisResults.score)
                                        }}
                                    ></div>
                                </div>
                            </div>

                            <div className="violations-section">
                                <h3 className="violations-title">Issues Found ({analysisResults.violations.length})</h3>
                                {analysisResults.violations.map((violation, index) => (
                                    <div key={index} className="violation-item">
                                        <div 
                                            className="violation-indicator" 
                                            style={{ backgroundColor: getSeverityColor(violation.severity) }}
                                        ></div>
                                        <div className="violation-content">
                                            <div className="violation-type">{violation.type}</div>
                                            <div className="violation-message">{violation.message}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="recommendations-section">
                                <h3 className="recommendations-title">Recommendations</h3>
                                {analysisResults.recommendations.map((rec, index) => (
                                    <div key={index} className="recommendation-item">
                                        <span className="recommendation-icon">💡</span>
                                        <span className="recommendation-text">{rec}</span>
                                    </div>
                                ))}
                            </div>

                            <Button 
                                variant="accent" 
                                size="l"
                                style={{ width: '100%', marginTop: '12px' }}
                                onClick={() => alert('Auto-fix feature coming soon!')}
                            >
                                🔧 Auto-Fix Issues
                            </Button>
                        </div>
                    )}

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
