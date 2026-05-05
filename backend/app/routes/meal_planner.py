from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Recipe
from ..services.llm_service import get_shopping_list
from pydantic import BaseModel
from typing import List

router = APIRouter()

class MealPlan(BaseModel):
    recipe_ids: List[int]

@router.post("/meal-plan")
def create_meal_plan(meal_plan: MealPlan, db: Session = Depends(get_db)):
    recipes = db.query(Recipe).filter(Recipe.id.in_(meal_plan.recipe_ids)).all()
    if len(recipes) != len(meal_plan.recipe_ids):
        raise HTTPException(status_code=404, detail="Some recipes not found")
    
    # Combine shopping lists
    combined_list = {}
    for recipe in recipes:
        for category, items in recipe.shopping_list.items():
            if category not in combined_list:
                combined_list[category] = []
            combined_list[category].extend(items)
    
    # Remove duplicates
    for category in combined_list:
        combined_list[category] = list(set(combined_list[category]))
    
    return {"shopping_list": combined_list}