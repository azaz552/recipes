// src/components/RecipeList.js
import React, { useState } from "react";
import { useRecipes } from "../context/RecipeContext";

const RecipeList = () => {
  const { recipes, removeRecipe, toggleFavorite } = useRecipes();
  const [filter, setFilter] = useState("");

  const filteredRecipes = recipes.filter((r) =>
    r.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Filtrer par catégorie..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: "15px" }}
      />

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredRecipes.map((r) => (
          <li
            key={r.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              marginBottom: "10px",
              backgroundColor: "#fff2e6",
              borderRadius: "8px",
            }}
          >
            <div>
              <h4>{r.title}</h4>
              <p>
                {r.category} | {r.ingredients.join(", ")}
              </p>
            </div>
            <div>
              <button onClick={() => toggleFavorite(r.id)}>
                {r.favorite ? "⭐" : "☆"}
              </button>
              <button onClick={() => removeRecipe(r.id)}>Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecipeList;
