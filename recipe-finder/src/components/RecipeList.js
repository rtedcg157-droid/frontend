import React from "react";
import RecipeCard from './RecipeCard'


function RecipeList({recipes, onSelectRecipe}) {
  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <RecipeCard 
        key = {recipe.idMeal}
        recipe = {recipe}
        onClick = {() => onSelectRecipe(recipe)}
        />
      ))}
    </div>
  );
}


export default RecipeList;