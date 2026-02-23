import React, { useState, useEffect, useRef } from "react";
import { FaHeart, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { db } from "../Data/firebase";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./product.css";

const Product = () => {
  const [products, setProducts] = useState([]);
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  // جلب المنتجات من Firestore
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "posts"));
        const productsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  // عند الضغط على اشترِ الآن
  const handleBuyClick = async (product) => {
    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const orderNumber = Date.now(); // 👈 نعرفه بره

      const docRef = await addDoc(collection(db, "orders"), {
        // 🔹 بيانات المستخدم
        userId: user.id,
        userName: user.name,
        userEmail: user.email,

        // 🔹 بيانات المنتج
        productId: product.id,
        productTitle: product.title,
        productPrice: product.price,
        orderNumber: orderNumber, // 👈 نخزنه في فايربيز

        // 🔹 حالة الطلب
        paymentMethod: "",
        phone: "",
        phoneStatus: "waiting",
        cardStatus: "waiting",

        step: "payment_selection",
        status: "pending",

        createdAt: serverTimestamp(),
      });

      // ✅ نخزن الاتنين
      localStorage.setItem("orderId", docRef.id);
      localStorage.setItem("orderNumber", orderNumber);

      navigate("/checkout", { state: { product } });
    } catch (error) {
      console.error("Error creating order:", error);
    }
  };

  return (
    <section className="gold-section ">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="section-title">سبائك الذهب المتاحه</h3>
          <button className="btn view-all-btn">عرض الكل</button>
        </div>

        <div className="position-relative">
          <button className="scroll-btn left" onClick={scrollLeft}>
            <FaChevronLeft />
          </button>

          <div
            className="scroll-container d-flex justify-content"
            ref={scrollRef}
          >
            {products.length === 0 ? (
              <p>لا يوجد منتجات حالياً</p>
            ) : (
              products.map((product) => (
                <div
                  className="product-wrapper justify-content-center align-items-center d-flex"
                  key={product.id}
                >
                  <div className="gold-card text-center p-2 ">
                    <img
                      src={require(`../assets/img/gold.png`)}
                      alt={product.title}
                      className="img-fluid gold-img mb-3"
                      style={{ width: "150px", height: "auto" }}
                    />

                    <h5 className="gold-title">{product.title}</h5>

                    <div className="price my-3">
                      <span className="currency">ريال </span>
                      <span className="amount ms-2">
                        {product.price.toLocaleString()}.00{" "}
                      </span>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <button
                        className="btn view-all-btn"
                        onClick={() => handleBuyClick(product)}
                      >
                        اشترِ الآن
                      </button>
                      <div className="heart-icon">
                        <FaHeart />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <button className="scroll-btn right" onClick={scrollRight}>
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Product;
