// src/components/RecipeList.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import the useNavigate hook
import RecipeCard from './RecipeCard'; // Import the RecipeCard component

function RecipeList({ recipes }) {
    const navigate = useNavigate();

    const handleCardClick = (recipeId) => {
        navigate(`/recipe/${recipeId}`);
    };

    return (
        <div>
            {/* Check if 'recipes' array exists and has items before mapping */}
            {recipes && recipes.length > 0 ? (
                // Use the map method to iterate over the 'recipes' array
                recipes.map((recipe) => (
                    <RecipeCard
                        key={recipe.idMeal} // IMPORTANT: Provide a unique 'key' prop for each item in a list
                        recipe={recipe} // Pass the entire recipe object to the RecipeCard
                        onClick={handleCardClick} // Pass the click handler to the RecipeCard
                    />
                ))
            ) : (
                // This message should ideally not be shown if HomePage handles the "no recipes found" error
                // But it's a good fallback for when 'recipes' prop is empty or null unexpectedly.
                <p>No recipes to display.</p>
            )}
        </div>
    );
}

export default RecipeList;
