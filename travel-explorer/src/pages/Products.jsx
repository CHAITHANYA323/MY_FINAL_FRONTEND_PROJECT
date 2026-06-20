import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { toast } from "react-toastify";
import { Oval } from "react-loader-spinner";

function Products() {
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);

const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");
const [country, setCountry] = useState("All");
const [sort, setSort] = useState("");

useEffect(() => {
fetchProducts();
}, []);

const fetchProducts = async () => {
try {
const res = await api.get("/products");
setProducts(res.data || []);
} catch (err) {
console.error(err);
toast.error("Failed to Load Products");
} finally {
setLoading(false);
}
};

const deleteProduct = async (id) => {
const ok = window.confirm("Delete this product?");
if (!ok) return;

try {
  await api.delete(`/products/${id}`);

  setProducts((prev) =>
    prev.filter((p) => p.id !== id)
  );

  toast.success("Product Deleted");
} catch (err) {
  console.error(err);
  toast.error("Delete Failed");
}

};

const filtered = (products || []).filter((p) => {
const matchSearch = p.name
?.toLowerCase()
.includes(search.toLowerCase());

const matchCategory =
  category === "All" || p.category === category;

const matchCountry =
  country === "All" || p.country === country;

return matchSearch && matchCategory && matchCountry;

});

let finalProducts = [...filtered];

if (sort === "high") {
finalProducts.sort((a, b) => b.price - a.price);
} else if (sort === "low") {
finalProducts.sort((a, b) => a.price - b.price);
}

const countries = [
...new Set(
(products || []).map((p) => p.country)
),
];

if (loading) {
return (
<div
style={{
display: "flex",
justifyContent: "center",
alignItems: "center",
height: "70vh",
}}
>
<Oval
height={80}
width={80}
color="#4fa94d"
secondaryColor="#4fa94d"
strokeWidth={4}
/>
</div>
);
}

return (
<main className="products-page">
<div className="page-header">
<h1>Imported Products</h1>

    <Link
      to="/add-product"
      className="add-btn"
    >
      Add Product
    </Link>
  </div>

  <div className="filters">
    <input
      type="text"
      placeholder="Search Product..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />

    <select
      value={category}
      onChange={(e) =>
        setCategory(e.target.value)
      }
    >
      <option value="All">
        All Categories
      </option>
      <option value="Industrial">
        Industrial
      </option>
      <option value="Jewelry">
        Jewelry
      </option>
      <option value="Cosmetics">
        Cosmetics
      </option>
      <option value="Textiles">
        Textiles
      </option>
      <option value="Food">
        Food
      </option>
    </select>

    <select
      value={country}
      onChange={(e) =>
        setCountry(e.target.value)
      }
    >
      <option value="All">
        All Countries
      </option>

      {countries.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>

    <select
      value={sort}
      onChange={(e) =>
        setSort(e.target.value)
      }
    >
      <option value="">
        Sort By Price
      </option>
      <option value="high">
        High → Low
      </option>
      <option value="low">
        Low → High
      </option>
    </select>
  </div>

  <p
    style={{
      marginBottom: "15px",
      fontWeight: "600",
    }}
  >
    Total Products:
    {finalProducts.length}
  </p>

  <div className="products">
    {finalProducts.length > 0 ? (
      finalProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={deleteProduct}
        />
      ))
    ) : (
      <h2>No Products Found</h2>
    )}
  </div>
</main>

);
}

export default Products;