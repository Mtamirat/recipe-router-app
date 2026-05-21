import { useParams, Link } from "react-router";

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

export default function RecipeDetail() {
  const { id } = useParams();

  const recipe = recipes.find(
    (r) => r.id === Number(id)
  );

  if (!recipe) {
    return <h2>Recipe not found</h2>;
  }

  return (
    <div>
      <img
        src={recipe.image}
        width="300"
        alt={recipe.title}
      />

      <h2>{recipe.title}</h2>

      <p>Cooking Instructions Placeholder</p>

      <Link to="/gallery">
        Back to Gallery
      </Link>
    </div>
  );
}