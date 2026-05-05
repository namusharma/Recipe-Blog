from langchain_google_genai import GoogleGenerativeAI
from langchain.prompts import PromptTemplate
from langchain.chains import LLMChain
import json
from ..config import GOOGLE_API_KEY
from .. import prompts

llm = GoogleGenerativeAI(model="gemini-pro", google_api_key=GOOGLE_API_KEY, temperature=0.2)

def extract_recipe_data(scraped_text: str) -> dict:
    chain = LLMChain(llm=llm, prompt=prompts.extraction_prompt)
    result = chain.run(scraped_text=scraped_text)
    try:
        return json.loads(result)
    except json.JSONDecodeError:
        raise ValueError("Failed to parse extraction result")

def get_nutrition_estimate(recipe_data: dict) -> dict:
    llm_creative = GoogleGenerativeAI(model="gemini-pro", google_api_key=GOOGLE_API_KEY, temperature=0.7)
    chain = LLMChain(llm=llm_creative, prompt=prompts.nutrition_prompt)
    result = chain.run(recipe_data=json.dumps(recipe_data))
    try:
        return json.loads(result)
    except json.JSONDecodeError:
        return {"calories": "N/A", "protein": "N/A", "carbs": "N/A", "fat": "N/A"}

def get_substitutions(recipe_data: dict) -> list:
    llm_creative = GoogleGenerativeAI(model="gemini-pro", google_api_key=GOOGLE_API_KEY, temperature=0.7)
    chain = LLMChain(llm=llm_creative, prompt=prompts.substitutions_prompt)
    result = chain.run(recipe_data=json.dumps(recipe_data))
    try:
        return json.loads(result)
    except json.JSONDecodeError:
        return ["Unable to generate substitutions"]

def get_shopping_list(recipe_data: dict) -> dict:
    chain = LLMChain(llm=llm, prompt=prompts.shopping_list_prompt)
    result = chain.run(recipe_data=json.dumps(recipe_data))
    try:
        return json.loads(result)
    except json.JSONDecodeError:
        return {"misc": ["Unable to generate shopping list"]}

def get_related_recipes(recipe_data: dict) -> list:
    llm_creative = GoogleGenerativeAI(model="gemini-pro", google_api_key=GOOGLE_API_KEY, temperature=0.7)
    chain = LLMChain(llm=llm_creative, prompt=prompts.related_recipes_prompt)
    result = chain.run(recipe_data=json.dumps(recipe_data))
    try:
        return json.loads(result)
    except json.JSONDecodeError:
        return ["Unable to generate suggestions"]