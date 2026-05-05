# Recipe Extractor & Meal Planner

A web application that extracts recipes from blog URLs using AI and provides meal planning features.

## Features

- Extract structured recipe data from any recipe blog URL
- AI-powered enrichment with nutritional estimates, substitutions, shopping lists, and related recipes
- Save and manage extracted recipes
- Generate combined shopping lists for meal planning

## Tech Stack

- **Backend**: FastAPI (Python)
- **Database**: PostgreSQL with SQLAlchemy
- **Frontend**: React
- **AI**: Google Gemini via LangChain
- **Scraping**: BeautifulSoup4

## Setup Instructions

### Prerequisites

- Python 3.8+
- Node.js 14+
- PostgreSQL
- Google Gemini API key

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Create a virtual environment:
   ```
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

4. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Fill in your PostgreSQL connection string and Google API key

5. Create the database:
   ```
   # Make sure PostgreSQL is running and create a database named 'recipe_extractor'
   createdb recipe_extractor
   ```

6. Run the backend:
   ```
   uvicorn app.main:app --reload
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

The application will be available at `http://localhost:3000` with the backend at `http://localhost:8000`.

## API Endpoints

### Extract Recipe
- **POST** `/api/extract-recipe`
- Body: `{"url": "https://example.com/recipe"}`
- Returns: Full recipe data JSON

### Get Saved Recipes
- **GET** `/api/recipes`
- Returns: List of saved recipes (summary)

### Get Recipe Details
- **GET** `/api/recipes/{id}`
- Returns: Full recipe data for the given ID

### Generate Meal Plan
- **POST** `/api/meal-plan`
- Body: `{"recipe_ids": [1, 2, 3]}`
- Returns: Combined shopping list

## Sample Data

See the `sample_data/` directory for example URLs and their extracted JSON outputs.