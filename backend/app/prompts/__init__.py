from langchain.prompts import PromptTemplate

extraction_prompt = PromptTemplate(
    input_variables=["scraped_text"],
    template="""
You are a recipe extraction expert. Extract structured recipe data from the following scraped text.
Return ONLY valid JSON with no additional text, markdown, or commentary.

Required fields:
- title: string
- cuisine: string (e.g., Italian, Mexican, etc.)
- prep_time: string
- cook_time: string
- total_time: string
- servings: integer
- difficulty: "easy" | "medium" | "hard"
- ingredients: array of objects with "quantity", "unit", "item" (e.g., {{"quantity": "2", "unit": "cups", "item": "flour"}})
- instructions: array of strings (step-by-step)

If any field is not found, use reasonable defaults or empty values. Ground strictly in the provided text.

Scraped text:
{scraped_text}

JSON output:
"""
)

nutrition_prompt = PromptTemplate(
    input_variables=["recipe_data"],
    template="""
Estimate nutritional information per serving for this recipe. Return ONLY valid JSON.

Fields:
- calories: integer
- protein: string (e.g., "12g")
- carbs: string (e.g., "30g")
- fat: string (e.g., "20g")

Recipe data:
{recipe_data}

JSON output:
"""
)

substitutions_prompt = PromptTemplate(
    input_variables=["recipe_data"],
    template="""
Suggest 3 ingredient substitutions for this recipe with reasons. Return ONLY valid JSON array of strings.

Each string should be: "Replace [original] with [substitute] for [reason]."

Recipe data:
{recipe_data}

JSON output:
"""
)

shopping_list_prompt = PromptTemplate(
    input_variables=["recipe_data"],
    template="""
Create a shopping list grouped by categories. Return ONLY valid JSON object.

Categories: dairy, produce, pantry, bakery, meat, frozen, etc.

Recipe data:
{recipe_data}

JSON output:
"""
)

related_recipes_prompt = PromptTemplate(
    input_variables=["recipe_data"],
    template="""
Suggest 3 related recipe ideas. Return ONLY valid JSON array of strings.

Recipe data:
{recipe_data}

JSON output:
"""
)