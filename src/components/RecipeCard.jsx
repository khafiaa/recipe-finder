import React from 'react';

function RecipeCard({ recipe, onClick }) {
    const { idMeal, strMeal, strMealThumb } = recipe;

    return (
        <div onClick={() => onClick(idMeal)}>
            {/* Recipe Image */}
            <img
                src={strMealThumb}
                alt={strMeal}
            />

            {/* Recipe Name */}
            <h3>{strMeal}</h3> {/* Displays the name of the recipe */}
        </div>
    );
}

export default RecipeCard;
