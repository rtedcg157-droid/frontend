import { useState } from "react";
import RecipeDetail from "./components/RecipeDetail";
import "./App.css";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectRecipe, setSelectRecipe] = useState(null);

  const handleSearch = async (query) => {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );

    const data = await response.json();
    setRecipes(data.meals || []);

    setSelectRecipe(null);
  };

  const handleSelectRecipe = (recipe) => {
    setSelectRecipe(recipe);
  };

  return (
    <div className="App">
      <h1>Recipe Finder</h1>
      <SearchBar onSearch={handleSearch} />
      {selectRecipe ? (
        <RecipeDetail recipe={selectRecipe} />
      ) : (
        <RecipeList recipes={recipes} onSelectRecipe={handleSelectRecipe} />
      )}
    </div>
  );
}

export default App;
