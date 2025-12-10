// src/context/RecipeContext.js
import React, { createContext, useState, useContext } from "react";

const RecipeContext = createContext();

export function RecipeProvider({ children }) {
  const [recipes, setRecipes] = useState([
    {
      id: 1,
      title: "Spaghetti Bolognese",
      category: "Pâtes",
      ingredients: ["pâtes", "tomate", "viande hachée"],
      favorite: false,
    },
    {
      id: 2,
      title: "Salade César",
      category: "Salades",
      ingredients: ["laitue", "poulet", "fromage"],
      favorite: true,
    },
  ]);

  const addRecipe = (recipe) => {
    setRecipes([...recipes, { ...recipe, id: Date.now(), favorite: false }]);
  };

  const removeRecipe = (id) => {
    setRecipes(recipes.filter((r) => r.id !== id));
  };

  const toggleFavorite = (id) => {
    setRecipes(
      recipes.map((r) =>
        r.id === id ? { ...r, favorite: !r.favorite } : r
      )
    );
  };

  return (
    <RecipeContext.Provider
      value={{ recipes, addRecipe, removeRecipe, toggleFavorite }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  return useContext(RecipeContext);
}
