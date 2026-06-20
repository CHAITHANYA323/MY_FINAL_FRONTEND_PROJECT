import { useDispatch, useSelector } from "react-redux";
import { removeFavorite } from "../features/favoriteSlice";

function Favorites() {
  const dispatch = useDispatch();

  const favorites = useSelector((state) => state.favorites || []);

  return (
    <div className="favorites-container">

      {favorites.length === 0 ? (

        /* ✅ EMPTY STATE */
        <div className="empty-favorites">

          <h1 className="empty-title">
            No Favorites Yet
          </h1>

          <h2 className="empty-subtitle">
            🌍 Start Your Journey
          </h2>

          <p className="empty-text">
            Start exploring products from around the world and add your favorite imports here.
          </p>

          <p className="empty-tags">
            ❤️ Discover • 🚀 Save • 🌍 Manage
          </p>

        </div>

      ) : (

        /* ✅ FAVORITES LIST */
        <div className="favorites-grid">

          {favorites.map((item) => (
            <div key={item.id} className="favorite-card">

              <img src={item.image} alt={item.name} />

              <div className="favorite-content">
                <h2>{item.name}</h2>
                <p>🌍 {item.country}</p>

                {item.description && <p>{item.description}</p>}

                <button
                  onClick={() => dispatch(removeFavorite(item.id))}
                >
                  Remove
                </button>

              </div>
            </div>
          ))}

        </div>

      )}

    </div>
  );
}

export default Favorites;