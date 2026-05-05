import React, { useState } from 'react';
import './App.css';
import ExtractRecipe from './pages/ExtractRecipe';
import SavedRecipes from './pages/SavedRecipes';

function App() {
  const [activeTab, setActiveTab] = useState('extract');

  return (
    <div className="App">
      <header className="App-header">
        <h1>Recipe Extractor & Meal Planner</h1>
        <div className="tabs">
          <button 
            className={activeTab === 'extract' ? 'active' : ''} 
            onClick={() => setActiveTab('extract')}
          >
            Extract Recipe
          </button>
          <button 
            className={activeTab === 'saved' ? 'active' : ''} 
            onClick={() => setActiveTab('saved')}
          >
            Saved Recipes
          </button>
        </div>
      </header>
      <main>
        {activeTab === 'extract' && <ExtractRecipe />}
        {activeTab === 'saved' && <SavedRecipes />}
      </main>
    </div>
  );
}

export default App;