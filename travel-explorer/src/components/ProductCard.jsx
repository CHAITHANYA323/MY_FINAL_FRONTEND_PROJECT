import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  addFavorite,
  removeFavorite,
} from "../features/favoriteSlice";

function ProductCard({ product, onDelete }) {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites
  );

  const isFavorite = favorites.some(
    (item) => item.id === product.id
  );

  const handleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(product.id));
      toast.info("💔 Removed from Favorites");
    } else {
      dispatch(addFavorite(product));
      toast.success("❤️ Added to Favorites");
    }
  };

  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.name}
      />

      <div className="card-content">
        <h3>{product.name}</h3>

        <p>
          <strong>Country:</strong>{" "}
          {product.country}
        </p>

        <p>
          <strong>Category:</strong>{" "}
          {product.category}
        </p>

        <p>
          <strong>Price:</strong> ₹
          {product.price}
        </p>

        {/* Budget display (optional) */}
        {product.budget && (
          <p>
            <strong>Budget:</strong>{" "}
            {product.budget}
          </p>
        )}

        <div className="card-actions">
          <Link
            to={`/products/${product.id}`}
            className="view-btn"
          >
            View
          </Link>

          <Link
            to={`/edit-product/${product.id}`}
            className="edit-btn"
          >
            Edit
          </Link>

          <button
            className="delete-btn"
            onClick={() => onDelete(product.id)}
          >
            Delete
          </button>

          <button
            className="favorite-btn"
            onClick={handleFavorite}
          >
            {isFavorite
              ? "❤️ Remove Favorite"
              : "🤍 Add Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;