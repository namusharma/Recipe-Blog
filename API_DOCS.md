# Recipe Extractor & Meal Planner

## API Documentation

### POST /api/extract-recipe
Extracts and enriches a recipe from a given URL.

**Request Body:**
```json
{
  "url": "string"
}
```

**Response:**
```json
{
  "id": 1,
  "url": "string",
  "title": "string",
  "cuisine": "string",
  "prep_time": "string",
  "cook_time": "string",
  "total_time": "string",
  "servings": 2,
  "difficulty": "easy|medium|hard",
  "ingredients": [
    {
      "quantity": "string",
      "unit": "string",
      "item": "string"
    }
  ],
  "instructions": ["string"],
  "nutrition_estimate": {
    "calories": "number|string",
    "protein": "string",
    "carbs": "string",
    "fat": "string"
  },
  "substitutions": ["string"],
  "shopping_list": {
    "category": ["string"]
  },
  "related_recipes": ["string"]
}
```

### GET /api/recipes
Returns a list of saved recipes (summary view).

**Response:**
```json
[
  {
    "id": 1,
    "title": "string",
    "cuisine": "string",
    "difficulty": "string",
    "created_at": "datetime"
  }
]
```

### GET /api/recipes/{id}
Returns full details of a specific recipe.

**Response:** Same as extract-recipe response.

### POST /api/meal-plan
Generates a combined shopping list from selected recipes.

**Request Body:**
```json
{
  "recipe_ids": [1, 2, 3]
}
```

**Response:**
```json
{
  "shopping_list": {
    "category": ["string"]
  }
}
```