from fastapi import FastAPI
from .database import engine, Base
from .routes import recipes, meal_planner

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Recipe Extractor & Meal Planner", version="1.0.0")

app.include_router(recipes.router, prefix="/api", tags=["recipes"])
app.include_router(meal_planner.router, prefix="/api", tags=["meal_planner"])

@app.get("/")
def read_root():
    return {"message": "Recipe Extractor & Meal Planner API"}