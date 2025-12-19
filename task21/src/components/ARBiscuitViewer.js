// components/ARBiscuitViewer.js
import React, { useState, useRef, useEffect } from 'react';
import './ARBiscuitViewer.css';

const ARBiscuitViewer = () => {
  const [selectedBiscuit, setSelectedBiscuit] = useState(0);
  const [arMode, setArMode] = useState(false);
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const viewerRef = useRef(null);

  const biscuits = [
    {
      id: 1,
      name: "Classic Butter Cookie",
      description: "View this buttery delight in 3D",
      color: "#ffd9b3",
      dimensions: "2.5\" diameter × 0.3\" thick",
      texture: "Smooth with crisp edges",
      model: "ButterCookie3D",
      icon: "🍪"
    },
    {
      id: 2,
      name: "Chocolate Chip Delight",
      description: "See every chocolate chunk",
      color: "#8b4513",
      dimensions: "3\" diameter × 0.4\" thick",
      texture: "Chewy with visible chips",
      model: "ChocolateChip3D",
      icon: "🍫"
    },
    {
      id: 3,
      name: "Savory Cheese Cracker",
      description: "Examine the perfect crisp",
      color: "#f4a460",
      dimensions: "2\" square × 0.2\" thick",
      texture: "Flaky and layered",
      model: "CheeseCracker3D",
      icon: "🧀"
    },
    {
      id: 4,
      name: "Gluten-Free Almond",
      description: "View the almond pieces",
      color: "#d2691e",
      dimensions: "2.8\" diameter × 0.35\" thick",
      texture: "Crunchy with almond bits",
      model: "AlmondBiscuit3D",
      icon: "🌰"
    }
  ];

  const handleScaleChange = (newScale) => {
    setScale(Math.max(0.1, Math.min(3, newScale)));
  };

  const handleRotate = (direction) => {
    setRotation(prev => prev + (direction === 'left' ? -45 : 45));
  };

  const handleArView = () => {
    setArMode(true);
    alert("📱 Point your camera at a flat surface to view the biscuit in AR!");
  };

  const resetView = () => {
    setScale(1);
    setRotation(0);
    setArMode(false);
  };

  useEffect(() => {
    // Reset view when changing biscuit
    setScale(1);
    setRotation(0);
    setArMode(false);
  }, [selectedBiscuit]);

  return (
    <div className="ar-viewer">
      <div className="ar-header">
        <h2>🔍 3D Biscuit Viewer</h2>
        <p className="subtitle">Explore our biscuits in 3D and augmented reality</p>
      </div>

      <div className="ar-content">
        <div className="biscuit-selector">
          <h4>Select Biscuit to View</h4>
          <div className="biscuit-options">
            {biscuits.map((biscuit, index) => (
              <button
                key={biscuit.id}
                className={`biscuit-option ${selectedBiscuit === index ? 'selected' : ''}`}
                onClick={() => setSelectedBiscuit(index)}
                style={{ backgroundColor: biscuit.color }}
              >
                <span className="option-icon">{biscuit.icon}</span>
                <span className="option-name">{biscuit.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="viewer-container">
          <div className="viewer-header">
            <h3>{biscuits[selectedBiscuit].name}</h3>
            <p className="viewer-description">{biscuits[selectedBiscuit].description}</p>
          </div>

          <div className="viewer-stage" ref={viewerRef}>
            {arMode ? (
              <div className="ar-mode">
                <div className="ar-overlay">
                  <div className="ar-instructions">
                    <div className="ar-icon">📱</div>
                    <h4>AR Mode Active</h4>
                    <p>Move your device to place the biscuit in your space</p>
                    <div className="ar-tips">
                      <div className="tip">• Move around to view from different angles</div>
                      <div className="tip">• Pinch to zoom in/out</div>
                      <div className="tip">• Tap and drag to rotate</div>
                    </div>
                  </div>
                </div>
                
                <div 
                  className="ar-biscuit"
                  style={{
                    transform: `scale(${scale}) rotate(${rotation}deg)`,
                    backgroundColor: biscuits[selectedBiscuit].color
                  }}
                >
                  <div className="ar-biscuit-icon">{biscuits[selectedBiscuit].icon}</div>
                  <div className="ar-biscuit-texture"></div>
                </div>
              </div>
            ) : (
              <div className="model-viewer">
                <div 
                  className="biscuit-model"
                  style={{
                    transform: `scale(${scale}) rotate(${rotation}deg)`,
                    backgroundColor: biscuits[selectedBiscuit].color
                  }}
                >
                  <div className="model-icon">{biscuits[selectedBiscuit].icon}</div>
                  <div className="model-texture"></div>
                  <div className="model-shine"></div>
                </div>
                
                <div className="model-floor">
                  <div className="floor-grid"></div>
                </div>
              </div>
            )}
          </div>

          <div className="viewer-controls">
            <div className="control-group">
              <h5>Scale: {scale.toFixed(1)}×</h5>
              <div className="scale-controls">
                <button 
                  className="control-btn"
                  onClick={() => handleScaleChange(scale - 0.1)}
                >
                  ➖
                </button>
                <input
                  type="range"
                  min="0.1"
                  max="3"
                  step="0.1"
                  value={scale}
                  onChange={(e) => handleScaleChange(parseFloat(e.target.value))}
                  className="scale-slider"
                />
                <button 
                  className="control-btn"
                  onClick={() => handleScaleChange(scale + 0.1)}
                >
                  ➕
                </button>
              </div>
            </div>

            <div className="control-group">
              <h5>Rotation</h5>
              <div className="rotation-controls">
                <button 
                  className="control-btn rotate-btn"
                  onClick={() => handleRotate('left')}
                >
                  ↶
                </button>
                <div className="rotation-display">{rotation}°</div>
                <button 
                  className="control-btn rotate-btn"
                  onClick={() => handleRotate('right')}
                >
                  ↷
                </button>
              </div>
            </div>

            <div className="control-group">
              <h5>View Mode</h5>
              <div className="mode-controls">
                <button 
                  className={`mode-btn ${!arMode ? 'active' : ''}`}
                  onClick={() => setArMode(false)}
                >
                  🖥️ 3D View
                </button>
                <button 
                  className={`mode-btn ${arMode ? 'active' : ''}`}
                  onClick={handleArView}
                >
                  📱 AR View
                </button>
              </div>
            </div>
          </div>

          <button className="reset-btn" onClick={resetView}>
            🔄 Reset View
          </button>
        </div>

        <div className="biscuit-details">
          <h4>Biscuit Details</h4>
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Dimensions:</span>
              <span className="detail-value">{biscuits[selectedBiscuit].dimensions}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Texture:</span>
              <span className="detail-value">{biscuits[selectedBiscuit].texture}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Color:</span>
              <span className="detail-value" style={{ color: biscuits[selectedBiscuit].color }}>
                ███
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Model Name:</span>
              <span className="detail-value">{biscuits[selectedBiscuit].model}</span>
            </div>
          </div>

          <div className="viewer-features">
            <h5>🛠️ Viewer Features</h5>
            <ul className="features-list">
              <li>360° rotation</li>
              <li>Zoom in/out for detail view</li>
              <li>AR mode for real-world placement</li>
              <li>Texture and color preview</li>
              <li>Exact dimensions display</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="ar-tips-section">
        <h4>💡 Tips for Best Experience</h4>
        <div className="tips-grid">
          <div className="tip-card">
            <div className="tip-icon">📱</div>
            <h5>Mobile AR</h5>
            <p>Use AR mode on your phone for the most immersive experience</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">💡</div>
            <h5>Good Lighting</h5>
            <p>Ensure good lighting for optimal AR tracking</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">📏</div>
            <h5>Real Scale</h5>
            <p>AR mode shows biscuits at actual size for accurate comparison</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">🔄</div>
            <h5>360° View</h5>
            <p>Rotate the biscuit to see all sides and textures</p>
          </div>
        </div>
      </div>

      <div className="ar-cta">
        <h3>Ready to Experience Biscuits Like Never Before?</h3>
        <p>Use our 3D viewer to examine every detail before you buy.</p>
        <button className="share-viewer-btn">
          🔗 Share This Viewer
        </button>
      </div>
    </div>
  );
};

export default ARBiscuitViewer;