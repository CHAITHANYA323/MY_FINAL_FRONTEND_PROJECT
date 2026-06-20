import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Oval } from "react-loader-spinner";

function AddProduct() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    country: "",
    category: "",
    rating: "",
    image: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await api.post(
        "/products",
        formData
      );

      toast.success(
        "✅ Product Added Successfully!"
      );

      setTimeout(() => {
        navigate("/products");
      }, 1000);

    } catch (error) {
      console.log(error);

      toast.error(
        "❌ Error while adding Product"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">

      <h2>Add New Product</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="country"
          placeholder="Country"
          value={formData.country}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          placeholder="Rating"
          value={formData.rating}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {loading ? (
            <Oval
              height={20}
              width={20}
              color="#ffffff"
              secondaryColor="#ffffff"
              strokeWidth={4}
              visible={true}
            />
          ) : (
            "Add Product"
          )}
        </button>

      </form>

    </div>
  );
}

export default AddProduct;