import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";
import { Oval } from "react-loader-spinner";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    country: "",
    category: "",
    price: "",
    supplier: "",
    image: "",
    description: ""
  });

  useEffect(() => {
    getProduct();
  }, []);

  const getProduct = async () => {
    try {
      const response = await api.get(
        `/products/${id}`
      );

      setFormData(response.data);

    } catch (error) {
      console.log(error);

      toast.error(
        "❌ Failed to load product"
      );
    }
  };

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
      await api.put(
        `/products/${id}`,
        formData
      );

      toast.success(
        "✅ Product Updated Successfully!"
      );

      setTimeout(() => {
        navigate("/products");
      }, 1000);

    } catch (error) {
      console.log(error);

      toast.error(
        "❌ Failed to update product"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">

      <h1>Edit Product</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Product Name"
          required
        />

        <input
          type="text"
          name="country"
          value={formData.country}
          onChange={handleChange}
          placeholder="Country"
          required
        />

        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Category"
          required
        />

        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Price"
          required
        />

        <input
          type="text"
          name="supplier"
          value={formData.supplier}
          onChange={handleChange}
          placeholder="Supplier"
          required
        />

        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Image URL"
          required
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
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
            "Update Product"
          )}
        </button>

      </form>

    </div>
  );
}

export default EditProduct;