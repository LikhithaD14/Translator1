import React from 'react';
import TranslatorCard from './components/TranslatorCard';

function App() {
  return (
    <div className="app-container">
      <header className="header fade-in">
        <h1>Kannada Translator</h1>
        <p>Seamlessly translate between English and Kannada</p>
      </header>
      
      <main className="fade-in" style={{ width: '100%', animationDelay: '0.2s' }}>
        <TranslatorCard />
      </main>
    </div>
  );
}

export default App;
