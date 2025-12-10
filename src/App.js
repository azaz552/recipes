// src/App.js
import React from "react";
import { RecipeProvider } from "./context/RecipeContext";
import RecipeForm from "./components/RecipeForm";
import RecipeList from "./components/RecipeList";
import "./App.css";

function App() {
  return (
    <RecipeProvider>
      <div style={{ maxWidth: "700px", margin: "50px auto", padding: "20px" }}>
        <h1 style={{ color: "#ff6f3c", textAlign: "center" }}>Gestion de Recettes</h1>
        <RecipeForm />
        <RecipeList />
      </div>
    </RecipeProvider>
  );
}

export default App;
