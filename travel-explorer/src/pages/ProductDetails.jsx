// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import api from "../services/api";
// import { toast } from "react-toastify";
// import { Oval } from "react-loader-spinner";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";

// function ProductDetails() {
//   // const { id } = useParams();

//   // const [product, setProduct] = useState(null);
//   // const [reviews, setReviews] = useState([]);
//   // const [comment, setComment] = useState("");
//   // const [rating, setRating] = useState(5);
//     const [product, setProduct] = useState(null);
// const [reviews, setReviews] = useState([]);
// const [comment, setComment] = useState("");
// const [rating, setRating] = useState(5);

// let user = null;

// try {
//   const storedUser = localStorage.getItem("user");
//   user = storedUser ? JSON.parse(storedUser) : null;
// } catch (error) {
//   user = null;
// }

//   useEffect(() => {
//     getProduct();
//     getReviews();
//   }, [id]);

//   async function getProduct() {
//     try {
//       const response = await api.get(`/products/${id}`);
//       setProduct(response.data);
//     } catch (error) {
//       console.log(error);
//       toast.error("❌ Failed to Load Product Details");
//     }
//   }

//   async function getReviews() {
//     try {
//       const response = await api.get(`/reviews?productId=${id}`);
//       setReviews(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   }



import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import { Oval } from "react-loader-spinner";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  let user = null;

  try {
    const storedUser = localStorage.getItem("user");
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    user = null;
  }

  useEffect(() => {
    if (id) {
      getProduct();
      getReviews();
    }
  }, [id]);

  async function getProduct() {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to Load Product Details");
    }
  }

  async function getReviews() {
    try {
      const response = await api.get(`/reviews?productId=${id}`);
      setReviews(response.data);
    } catch (error) {
      console.log(error);
    }
  }
  async function submitReview(e) {
    e.preventDefault();

    if (!comment.trim()) {
      toast.warning("Please enter a review");
      return;
    }

    try {
      await api.post("/reviews", {
        id: Date.now().toString(),
        productId: id,
        userName: "Anonymous",
        rating,
        comment,
      });

      toast.success("✅ Review Added Successfully");

      setComment("");
      setRating(5);
      getReviews();
    } catch (error) {
      console.log(error);
      toast.error("❌ Failed to Add Review");
    }
  }

  // ⭐ PDF DOWNLOAD FUNCTION
  const downloadPDF = () => {
    const input = document.getElementById("product-details");

    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${product.name}.pdf`);
    });
  };

  if (!product) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "70vh" }}>
        <Oval height={80} width={80} color="#4fa94d" secondaryColor="#4fa94d" strokeWidth={4} visible={true} />
      </div>
    );
  }

  return (
    <div className="details" id="product-details">

      {/* PDF Button */}
      <button onClick={downloadPDF} className="pdf-btn">
        📄 Export PDF
      </button>

      <img src={product.image} alt={product.name} />

      <h1>{product.name}</h1>

      <h3>Description</h3>
      <p>{product.description}</p>

      <h3>Country</h3>
      <p>{product.country}</p>

      <h3>Category</h3>
      <p>{product.category}</p>

      <h3>Supplier</h3>
      <p>{product.supplier}</p>

      <h3>Price</h3>
      <p>₹ {product.price}</p>

      <h3>Product ID</h3>
      <p>{product.id}</p>

      <hr />

      <h2>Write a Review</h2>

      <form onSubmit={submitReview} className="review-form">
        <label>Rating</label>

        <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          <option value="5">⭐⭐⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="2">⭐⭐</option>
          <option value="1">⭐</option>
        </select>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your review..."
          rows="4"
        />

        <button type="submit">Submit Review</button>
      </form>

      <hr />

      <h2>Customer Reviews</h2>

      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((review) => (
          <div key={review.id} className="review-card">
            <h4>{review.userName}</h4>
            <p>{"⭐".repeat(review.rating)}</p>
            <p>{review.comment}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default ProductDetails;