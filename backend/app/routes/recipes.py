from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Recipe
from ..services.scraper import scrape_recipe
from ..services.llm_service import (
    extract_recipe_data,
    get_nutrition_estimate,
    get_substitutions,
    get_shopping_list,
    get_related_recipes
)
from pydantic import BaseModel

router = APIRouter()

class RecipeURL(BaseModel):
    url: str

@router.post("/extract-recipe")
def extract_recipe(recipe_url: RecipeURL, db: Session = Depends(get_db)):
    try:
        # Check if recipe already exists
        existing = db.query(Recipe).filter(Recipe.url == recipe_url.url).first()
        if existing:
            return existing.__dict__
        
        # Scrape
        scraped_text = scrape_recipe(recipe_url.url)
        
        # Extract
        recipe_data = extract_recipe_data(scraped_text)
        
        # Enrich
        recipe_data["nutrition_estimate"] = get_nutrition_estimate(recipe_data)
        recipe_data["substitutions"] = get_substitutions(recipe_data)
        recipe_data["shopping_list"] = get_shopping_list(recipe_data)
        recipe_data["related_recipes"] = get_related_recipes(recipe_data)
        
        # Save
        recipe = Recipe(
            url=recipe_url.url,
            **recipe_data
        )
        db.add(recipe)
        db.commit()
        db.refresh(recipe)
        
        return recipe.__dict__
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/recipes")
def get_recipes(db: Session = Depends(get_db)):
    recipes = db.query(Recipe).all()
    return [{"id": r.id, "title": r.title, "cuisine": r.cuisine, "difficulty": r.difficulty, "created_at": r.created_at} for r in recipes]

@router.get("/recipes/{recipe_id}")
def get_recipe(recipe_id: int, db: Session = Depends(get_db)):
    recipe = db.query(Recipe).filter(Recipe.id == recipe_id).first()
    if not recipe:
        raise HTTPException(status_code=404, detail="Recipe not found")
    return recipe.__dict__