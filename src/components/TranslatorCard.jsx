import React, { useState } from 'react';
import { ArrowLeftRight, Loader2, Languages } from 'lucide-react';
import LanguagePanel from './LanguagePanel';
import useTranslation from '../hooks/useTranslation';

const TranslatorCard = () => {
  const { translate, isLoading, error } = useTranslation();
  
  const [sourceText, setSourceText] = useState('');
  const [targetText, setTargetText] = useState('');
  
  // true = English to Kannada, false = Kannada to English
  const [isEnglishToKannada, setIsEnglishToKannada] = useState(true);

  const handleSwap = () => {
    setIsEnglishToKannada(!isEnglishToKannada);
    // Swap text as well
    setSourceText(targetText);
    setTargetText(sourceText);
  };

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;
    
    const sourceLang = isEnglishToKannada ? 'en' : 'kn';
    const targetLang = isEnglishToKannada ? 'kn' : 'en';
    
    const result = await translate(sourceText, sourceLang, targetLang);
    if (result) {
      setTargetText(result);
    }
  };

  return (
    <div className="glass-card">
      <div className="translator-grid">
        <LanguagePanel
          title={isEnglishToKannada ? 'English' : 'Kannada'}
          value={sourceText}
          onChange={setSourceText}
          placeholder={isEnglishToKannada ? "Type English here..." : "ಕನ್ನಡದಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ..."}
          disabled={false}
        />
        
        <div className="swap-container">
          <button 
            className="swap-button" 
            onClick={handleSwap}
            title="Swap Languages"
            aria-label="Swap Languages"
          >
            <ArrowLeftRight size={24} />
          </button>
        </div>

        <LanguagePanel
          title={isEnglishToKannada ? 'Kannada' : 'English'}
          value={targetText}
          placeholder="Translation will appear here..."
          disabled={true}
        />
      </div>

      {error && (
        <div style={{ color: '#ef4444', textAlign: 'center', marginTop: '1rem' }}>
          {error}
        </div>
      )}

      <div className="translate-btn-container">
        <button 
          className="translate-btn" 
          onClick={handleTranslate}
          disabled={isLoading || !sourceText.trim()}
        >
          {isLoading ? (
            <>
              <Loader2 size={20} className="spinner" />
              Translating...
            </>
          ) : (
            <>
              <Languages size={20} />
              Translate to {isEnglishToKannada ? 'Kannada' : 'English'}
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default TranslatorCard;
