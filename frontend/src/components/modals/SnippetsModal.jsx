import React, { useEffect, useState } from 'react';
import { X, Copy, Plus, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { INITIAL_SNIPPETS, LANGUAGE_CONFIG } from '../../utils/languageConfig';
import './Modal.css';

export default function SnippetsModal({ isOpen, onClose, currentLang, onInsert }) {
  const [snippets, setSnippets] = useLocalStorage('algo_snippets', INITIAL_SNIPPETS);
  const [newTitle, setNewTitle] = useState('');
  const [newCode, setNewCode] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentSnippets = snippets.filter(s => s.langId === currentLang);

  const handleAdd = () => {
    if (!newTitle.trim() || !newCode.trim()) return;
    const newSnippet = {
      id: Date.now().toString(),
      langId: currentLang,
      title: newTitle,
      code: newCode
    };
    setSnippets([...snippets, newSnippet]);
    setNewTitle('');
    setNewCode('');
    setIsAdding(false);
  };

  const handleDelete = (id) => {
    setSnippets(snippets.filter(s => s.id !== id));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" role="dialog" aria-modal="true" aria-label="Code Snippets" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Snippets - {LANGUAGE_CONFIG[currentLang]?.name}</h2>
          <button className="icon-btn" onClick={onClose}><X size={20} /></button>
        </div>
        
        <div className="modal-body">
          {isAdding ? (
            <div className="add-snippet-form">
              <input 
                type="text" 
                placeholder="Snippet Title" 
                value={newTitle} 
                onChange={e => setNewTitle(e.target.value)} 
                className="modal-input"
              />
              <textarea 
                placeholder="Snippet Code" 
                value={newCode} 
                onChange={e => setNewCode(e.target.value)}
                className="modal-textarea"
              />
              <div className="modal-actions">
                <button className="btn btn-secondary" onClick={() => setIsAdding(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleAdd}>Save Snippet</button>
              </div>
            </div>
          ) : (
            <>
              <button className="btn btn-primary add-btn" onClick={() => setIsAdding(true)}>
                <Plus size={16} /> Add New Snippet
              </button>
              <div className="snippets-list">
                {currentSnippets.length === 0 ? (
                  <p className="placeholder">No snippets for this language.</p>
                ) : (
                  currentSnippets.map(snippet => (
                    <div key={snippet.id} className="snippet-item">
                      <div className="snippet-info">
                        <strong>{snippet.title}</strong>
                        <pre className="snippet-preview">{snippet.code.substring(0, 50)}...</pre>
                      </div>
                      <div className="snippet-actions">
                        <button className="icon-btn" onClick={() => onInsert(snippet.code)} title="Insert">
                          <Copy size={16} />
                        </button>
                        <button className="icon-btn danger" onClick={() => handleDelete(snippet.id)} title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
