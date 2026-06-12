import React, { useState } from 'react';
import Viewer3D from './components/Viewer3D';
import UIControls from './components/UIControls';

function App() {
  const [bgType, setBgType] = useState('color'); // 'color' or 'sky'
  const [bgColor, setBgColor] = useState('#242424');
  const [ambientIntensity, setAmbientIntensity] = useState(1.0);
  const [directionalIntensity, setDirectionalIntensity] = useState(2.0);
  const [environmentIntensity, setEnvironmentIntensity] = useState(1.0);
  const [directionalColor, setDirectionalColor] = useState('#ffffff');
  const [modelFile, setModelFile] = useState(null);

  return (
    <div className="app-container">
      <Viewer3D 
        bgType={bgType}
        bgColor={bgColor}
        ambientIntensity={ambientIntensity}
        directionalIntensity={directionalIntensity}
        environmentIntensity={environmentIntensity}
        directionalColor={directionalColor}
        modelFile={modelFile}
      />
      <UIControls 
        bgType={bgType}
        setBgType={setBgType}
        bgColor={bgColor}
        setBgColor={setBgColor}
        ambientIntensity={ambientIntensity}
        setAmbientIntensity={setAmbientIntensity}
        directionalIntensity={directionalIntensity}
        setDirectionalIntensity={setDirectionalIntensity}
        environmentIntensity={environmentIntensity}
        setEnvironmentIntensity={setEnvironmentIntensity}
        directionalColor={directionalColor}
        setDirectionalColor={setDirectionalColor}
        onFileSelect={setModelFile}
      />
    </div>
  );
}

export default App;
