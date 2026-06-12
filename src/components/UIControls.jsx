import React, { useRef } from 'react';
import { Upload, Sliders, Image as ImageIcon, Sun, Palette } from 'lucide-react';

export default function UIControls({
  bgType,
  setBgType,
  bgColor,
  setBgColor,
  ambientIntensity,
  setAmbientIntensity,
  directionalIntensity,
  setDirectionalIntensity,
  environmentIntensity,
  setEnvironmentIntensity,
  directionalColor,
  setDirectionalColor,
  onFileSelect
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="ui-container">
      <h1 className="ui-header">
        <Sun size={24} color="#646cff" />
        Visor 3D Pro
      </h1>

      <div className="ui-section">
        <h2 className="ui-section-title">
          <Upload size={16} /> Modelo 3D
        </h2>
        <button className="file-upload-btn" onClick={() => fileInputRef.current.click()}>
          <Upload size={18} /> Cargar Archivo (.glb)
        </button>
        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginTop: '8px', lineHeight: '1.4' }}>
          * Para que las texturas se vean correctamente, asegúrate de exportar desde Blender en formato <strong>.glb</strong> (glTF Binary) e incluir los nodos de imagen en el Principled BSDF.
        </p>
        <input 
          type="file" 
          ref={fileInputRef} 
          accept=".glb" 
          onChange={handleFileChange} 
        />
      </div>

      <div className="ui-section">
        <h2 className="ui-section-title">
          <ImageIcon size={16} /> Fondo
        </h2>
        
        <div className="control-group">
          <div className="segmented-control">
            <button 
              className={bgType === 'color' ? 'active' : ''} 
              onClick={() => setBgType('color')}
            >
              Color
            </button>
            <button 
              className={bgType === 'sky' ? 'active' : ''} 
              onClick={() => setBgType('sky')}
            >
              Cielo
            </button>
          </div>
        </div>

        {bgType === 'color' && (
          <div className="control-group">
            <label>Color de fondo</label>
            <input 
              type="color" 
              value={bgColor} 
              onChange={(e) => setBgColor(e.target.value)} 
            />
          </div>
        )}
      </div>

      <div className="ui-section">
        <h2 className="ui-section-title">
          <Sliders size={16} /> Iluminación
        </h2>
        
        <div className="control-group">
          <label>Luz Ambiental ({ambientIntensity})</label>
          <input 
            type="range" 
            min="0" max="2" step="0.1" 
            value={ambientIntensity} 
            onChange={(e) => setAmbientIntensity(parseFloat(e.target.value))} 
          />
        </div>

        <div className="control-group">
          <label>Luz Direccional ({directionalIntensity})</label>
          <input 
            type="range" 
            min="0" max="5" step="0.1" 
            value={directionalIntensity} 
            onChange={(e) => setDirectionalIntensity(parseFloat(e.target.value))} 
          />
        </div>

        <div className="control-group">
          <label>Reflejos / Entorno (IBL) ({environmentIntensity})</label>
          <input 
            type="range" 
            min="0" max="3" step="0.1" 
            value={environmentIntensity} 
            onChange={(e) => setEnvironmentIntensity(parseFloat(e.target.value))} 
          />
        </div>

        <div className="control-group">
          <label>Color de Luz Direccional</label>
          <input 
            type="color" 
            value={directionalColor} 
            onChange={(e) => setDirectionalColor(e.target.value)} 
          />
        </div>
      </div>
      
    </div>
  );
}
