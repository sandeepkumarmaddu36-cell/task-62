// components/RecipeCard.js
import React, { useState } from 'react';

const RecipeCard = () => {
  const [activeRecipe, setActiveRecipe] = useState(0);
  
  const recipes = [
    {
      id: 1,
      title: "Biscuit Trifle",
      description: "Layer biscuits with cream and fruit for a stunning dessert",
      prepTime: "20 mins",
      difficulty: "Easy",
      ingredients: ["Assorted biscuits", "Whipped cream", "Fresh berries", "Chocolate sauce"],
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 2,
      title: "Ice Cream Sandwiches",
      description: "Create delicious ice cream sandwiches with your favorite biscuits",
      prepTime: "15 mins",
      difficulty: "Easy",
      ingredients: ["Chocolate biscuits", "Vanilla ice cream", "Sprinkles", "Caramel sauce"],
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 3,
      title: "Biscuit Tiramisu",
      description: "Classic Italian dessert with a biscuit twist",
      prepTime: "30 mins",
      difficulty: "Medium",
      ingredients: ["Ladyfinger biscuits", "Mascarpone", "Coffee", "Cocoa powder"],
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
  ];

  return (
    <div className="recipe-card">
      <div className="recipe-header">
        <h2>🍽️ Recipes Using Our Biscuits</h2>
        <p className="subtitle">Get creative with these delicious recipes</p>
      </div>
      
      <div className="recipe-navigation">
        {recipes.map((recipe, index) => (
          <button
            key={recipe.id}
            className={`recipe-tab ${activeRecipe === index ? 'active' : ''}`}
            onClick={() => setActiveRecipe(index)}
          >
            {recipe.title}
          </button>
        ))}
      </div>
      
      <div className="recipe-content">
        <div className="recipe-image">
          <img src={recipes[activeRecipe].image} alt={recipes[activeRecipe].title} />
        </div>
        
        <div className="recipe-details">
          <h3>{recipes[activeRecipe].title}</h3>
          <p className="recipe-description">{recipes[activeRecipe].description}</p>
          
          <div className="recipe-meta">
            <div className="meta-item">
              <span className="meta-icon">⏱️</span>
              <div>
                <div className="meta-label">Prep Time</div>
                <div className="meta-value">{recipes[activeRecipe].prepTime}</div>
              </div>
            </div>
            <div className="meta-item">
              <span className="meta-icon">🎯</span>
              <div>
                <div className="meta-label">Difficulty</div>
                <div className="meta-value">{recipes[activeRecipe].difficulty}</div>
              </div>
            </div>
          </div>
          
          <div className="recipe-ingredients">
            <h4>Ingredients</h4>
            <ul>
              {recipes[activeRecipe].ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
          
          <div className="recipe-steps">
            <h4>Quick Steps</h4>
            <ol>
              <li>Prepare your biscuits as the base</li>
              <li>Layer with other ingredients</li>
              <li>Chill for best results</li>
              <li>Serve and enjoy!</li>
            </ol>
          </div>
          
          <button className="recipe-print-btn">
            📄 Print Recipe
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;