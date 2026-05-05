import React, { useState } from 'react';
import axios from 'axios';

function ExtractRecipe() {
  const [url, setUrl] = useState('');
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await axios.post('/api/extract-recipe', { url });
      setRecipe(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred');
    }
    setLoading(false);
  };

  return (
    <div>
      <h2>Extract Recipe</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste recipe URL here"
          required
          style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Extracting...' : 'Extract Recipe'}
        </button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {recipe && (
        <div style={{ textAlign: 'left', marginTop: '20px' }}>
          <h3>{recipe.title}</h3>
          <p><strong>Cuisine:</strong> {recipe.cuisine}</p>
          <p><strong>Prep Time:</strong> {recipe.prep_time}</p>
          <p><strong>Cook Time:</strong> {recipe.cook_time}</p>
          <p><strong>Total Time:</strong> {recipe.total_time}</p>
          <p><strong>Servings:</strong> {recipe.servings}</p>
          <p><strong>Difficulty:</strong> {recipe.difficulty}</p>
          <h4>Ingredients:</h4>
          <ul>
            {recipe.ingredients.map((ing, idx) => (
              <li key={idx}>{ing.quantity} {ing.unit} {ing.item}</li>
            ))}
          </ul>
          <h4>Instructions:</h4>
          <ol>
            {recipe.instructions.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
          <h4>Nutrition Estimate (per serving):</h4>
          <p>Calories: {recipe.nutrition_estimate.calories}</p>
          <p>Protein: {recipe.nutrition_estimate.protein}</p>
          <p>Carbs: {recipe.nutrition_estimate.carbs}</p>
          <p>Fat: {recipe.nutrition_estimate.fat}</p>
          <h4>Substitutions:</h4>
          <ul>
            {recipe.substitutions.map((sub, idx) => (
              <li key={idx}>{sub}</li>
            ))}
          </ul>
          <h4>Shopping List:</h4>
          {Object.entries(recipe.shopping_list).map(([category, items]) => (
            <div key={category}>
              <h5>{category.charAt(0).toUpperCase() + category.slice(1)}:</h5>
              <ul>
                {items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <h4>Related Recipes:</h4>
          <ul>
            {recipe.related_recipes.map((rel, idx) => (
              <li key={idx}>{rel}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ExtractRecipe;