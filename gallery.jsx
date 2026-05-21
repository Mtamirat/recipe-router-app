import { Link } from "react-router";

const recipes = [
  {
    id: 1,
    title: "Spaghetti",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9"
  },

  {
    id: 2,
    title: "Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  }
];

export default function Gallery() {
  return (
    <div>
      <h2>Recipe Gallery</h2>

      {recipes.map((recipe) => (
        <Link
          key={recipe.id}
          to={`/recipe/${recipe.id}`}
        >
          <img
            src={recipe.image}
            width="200"
            alt={recipe.title}
          />

          <h3>{recipe.title}</h3>
        </Link>
      ))}
    </div>
  );
}