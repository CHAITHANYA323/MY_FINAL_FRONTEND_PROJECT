import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "../services/api";
function Dashboard() {
  const [products, setProducts] = useState([]);

  const favorites = useSelector(
    (state) => state.favorites
  );

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const totalProducts = products.length;

  const totalFavorites =
    favorites.length;

  const totalCountries =
    new Set(
      products.map(
        (product) => product.country
      )
    ).size;

  const averagePrice =
    totalProducts > 0
      ? Math.round(
          products.reduce(
            (sum, product) =>
              sum + product.price,
            0
          ) / totalProducts
        )
      : 0;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>📦</h2>
          <h3>{totalProducts}</h3>
          <p>Total Products</p>
        </div>

        <div className="dashboard-card">
          <h2>❤️</h2>
          <h3>{totalFavorites}</h3>
          <p>Favorites</p>
        </div>

        <div className="dashboard-card">
          <h2>🌍</h2>
          <h3>{totalCountries}</h3>
          <p>Countries</p>
        </div>

        <div className="dashboard-card">
          <h2>💰</h2>
          <h3>₹ {averagePrice}</h3>
          <p>Average Price</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;