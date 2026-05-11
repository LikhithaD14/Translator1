import { useState } from 'react';

const useTranslation = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const translate = async (text, sourceLang, targetLang) => {
    if (!text.trim()) return '';

    setIsLoading(true);
    setError(null);

    try {
      // MyMemory API
      const langPair = `${sourceLang}|${targetLang}`;
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Failed to fetch translation');
      }

      const data = await response.json();
      
      // MyMemory returns a specific format
      if (data.responseStatus !== 200) {
        throw new Error(data.responseDetails || 'Translation error');
      }

      setIsLoading(false);
      return data.responseData.translatedText;
      
    } catch (err) {
      setIsLoading(false);
      setError(err.message || 'Something went wrong');
      console.error('Translation error:', err);
      return '';
    }
  };

  return { translate, isLoading, error };
};

export default useTranslation;
