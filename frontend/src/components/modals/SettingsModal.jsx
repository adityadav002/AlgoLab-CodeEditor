import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import './Modal.css';

export default function SettingsModal({ isOpen, onClose, settings, setSettings }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" role="dialog" aria-modal="true" aria-label="Editor Settings" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Editor Settings</h2>
          <button className="icon-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          <div className="settings-form">
            <div className="setting-group">
              <label>Font Size</label>
              <select name="fontSize" value={settings.fontSize} onChange={handleChange} className="modal-input">
                <option value="12">12px</option>
                <option value="14">14px</option>
                <option value="16">16px</option>
                <option value="18">18px</option>
                <option value="20">20px</option>
              </select>
            </div>

            <div className="setting-group">
              <label>Tab Size</label>
              <select name="tabSize" value={settings.tabSize} onChange={handleChange} className="modal-input">
                <option value="2">2 spaces</option>
                <option value="4">4 spaces</option>
                <option value="8">8 spaces</option>
              </select>
            </div>

            <div className="setting-group checkbox-group">
              <label>
                <input 
                  type="checkbox" 
                  name="wordWrap" 
                  checked={settings.wordWrap === 'on'} 
                  onChange={(e) => setSettings(prev => ({ ...prev, wordWrap: e.target.checked ? 'on' : 'off' }))} 
                />
                Enable Word Wrap
              </label>
            </div>

            <div className="setting-group checkbox-group">
              <label>
                <input 
                  type="checkbox" 
                  name="minimap" 
                  checked={settings.minimap} 
                  onChange={handleChange} 
                />
                Show Minimap
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
