import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SavedRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [mealPlanIds, setMealPlanIds] = useState([]);
  const [mealPlan, setMealPlan] = useState(null);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const response = await axios.get('/api/recipes');
      setRecipes(response.data);
    } catch (err) {
      console.error('Error fetching recipes:', err);
    }
  };

  const viewDetails = async (id) => {
    try {
      const response = await axios.get(`/api/recipes/${id}`);
      setSelectedRecipe(response.data);
    } catch (err) {
      console.error('Error fetching recipe details:', err);
    }
  };

  const toggleMealPlan = (id) => {
    setMealPlanIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const generateMealPlan = async () => {
    if (mealPlanIds.length < 3 || mealPlanIds.length > 5) {
      alert('Select 3-5 recipes for meal planning');
      return;
    }
    try {
      const response = await axios.post('/api/meal-plan', { recipe_ids: mealPlanIds });
      setMealPlan(response.data.shopping_list);
    } catch (err) {
      console.error('Error generating meal plan:', err);
    }
  };

  return (
    <div>
      <h2>Saved Recipes</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Title</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Cuisine</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Difficulty</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Date</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map(recipe => (
            <tr key={recipe.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{recipe.title}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{recipe.cuisine}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{recipe.difficulty}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{new Date(recipe.created_at).toLocaleDateString()}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                <button onClick={() => viewDetails(recipe.id)}>Details</button>
                <input 
                  type="checkbox" 
                  checked={mealPlanIds.includes(recipe.id)} 
                  onChange={() => toggleMealPlan(recipe.id)} 
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={generateMealPlan} style={{ marginTop: '20px' }}>Generate Meal Plan</button>
      {mealPlan && (
        <div style={{ marginTop: '20px' }}>
          <h3>Combined Shopping List</h3>
          {Object.entries(mealPlan).map(([category, items]) => (
            <div key={category}>
              <h4>{category.charAt(0).toUpperCase() + category.slice(1)}:</h4>
              <ul>
                {items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {selectedRecipe && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ backgroundColor: 'white', padding: '20px', maxWidth: '80%', maxHeight: '80%', overflow: 'auto' }}>
            <button onClick={() => setSelectedRecipe(null)} style={{ float: 'right' }}>Close</button>
            <h3>{selectedRecipe.title}</h3>
            <p><strong>Cuisine:</strong> {selectedRecipe.cuisine}</p>
            <p><strong>Prep Time:</strong> {selectedRecipe.prep_time}</p>
            <p><strong>Cook Time:</strong> {selectedRecipe.cook_time}</p>
            <p><strong>Total Time:</strong> {selectedRecipe.total_time}</p>
            <p><strong>Servings:</strong> {selectedRecipe.servings}</p>
            <p><strong>Difficulty:</strong> {selectedRecipe.difficulty}</p>
            <h4>Ingredients:</h4>
            <ul>
              {selectedRecipe.ingredients.map((ing, idx) => (
                <li key={idx}>{ing.quantity} {ing.unit} {ing.item}</li>
              ))}
            </ul>
            <h4>Instructions:</h4>
            <ol>
              {selectedRecipe.instructions.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
            <h4>Nutrition Estimate (per serving):</h4>
            <p>Calories: {selectedRecipe.nutrition_estimate.calories}</p>
            <p>Protein: {selectedRecipe.nutrition_estimate.protein}</p>
            <p>Carbs: {selectedRecipe.nutrition_estimate.carbs}</p>
            <p>Fat: {selectedRecipe.nutrition_estimate.fat}</p>
            <h4>Substitutions:</h4>
            <ul>
              {selectedRecipe.substitutions.map((sub, idx) => (
                <li key={idx}>{sub}</li>
              ))}
            </ul>
            <h4>Shopping List:</h4>
            {Object.entries(selectedRecipe.shopping_list).map(([category, items]) => (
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
              {selectedRecipe.related_recipes.map((rel, idx) => (
                <li key={idx}>{rel}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default SavedRecipes;