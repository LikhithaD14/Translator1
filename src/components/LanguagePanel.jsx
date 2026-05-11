import React from 'react';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

const LanguagePanel = ({ title, value, onChange, placeholder, disabled }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="language-panel">
      <div className="panel-header">
        <h2>{title}</h2>
        <button 
          className="icon-button" 
          onClick={handleCopy} 
          title="Copy to clipboard"
          disabled={!value}
        >
          {copied ? <Check size={18} color="#10b981" /> : <Copy size={18} />}
        </button>
      </div>
      
      <textarea
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        spellCheck="false"
      />
      
      <div className="panel-footer">
        <span className="char-count">
          {value.length} characters
        </span>
      </div>
    </div>
  );
};

export default LanguagePanel;
