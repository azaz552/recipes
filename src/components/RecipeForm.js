// src/components/RecipeForm.js
import React, { useState } from "react";
import { useRecipes } from "../context/RecipeContext";

const RecipeForm = () => {
  const { addRecipe } = useRecipes();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [ingredients, setIngredients] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !category || !ingredients) return;
    addRecipe({
      title,
      category,
      ingredients: ingredients.split(",").map((i) => i.trim()),
    });
    setTitle("");
    setCategory("");
    setIngredients("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Catégorie"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <input
        type="text"
        placeholder="Ingrédients (séparés par ,)"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
      />
      <button type="submit">Ajouter</button>
    </form>
  );
};

export default RecipeForm;
