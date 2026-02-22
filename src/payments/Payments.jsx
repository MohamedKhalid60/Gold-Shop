import React, { useRef } from "react";
import "./payments.css";
// import ".././products/product.css";

const products = [
  {
    id: 1,

    image: require("../assets/img/pay1.webp"),
  },
  {
    id: 2,

    image: require("../assets/img/pay2.webp"),
  },
  {
    id: 3,

    image: require("../assets/img/pay3.webp"),
  },
  {
    id: 4,

    image: require("../assets/img/pay4.webp"),
  },
  {
    id: 5,

    image: require("../assets/img/pay5.webp"),
  },
  {
    id: 6,

    image: require("../assets/img/pay6.webp"),
  },
  {
    id: 7,

    image: require("../assets/img/pay7.webp"),
  },
  {
    id: 8,

    image: require("../assets/img/pay8.webp"),
  },
  {
    id: 9,

    image: require("../assets/img/pay9.webp"),
  },
  {
    id: 10,

    image: require("../assets/img/pay10.webp"),
  },
  {
    id: 11,

    image: require("../assets/img/pay11.webp"),
  },
  {
    id: 12,

    image: require("../assets/img/pay12.webp"),
  },
];

const Payments = () => {
  const scrollRef = useRef(null);

  return (
    <>
      <section className="gold-section py-5">
        <div className="container">
          {/* Title */}
          <div className="d-flex justify-content-between align-items-center mb-3 ">
            <h3 className="section-title">طرق الدفع الآمنة</h3>
            <button className="btn view-all-btn">عرض الكل</button>
          </div>
          <div className="position-relative">
            {/* payments */}
            <div className="scroll-container d-flex justify-content-between">
              {products.map((product) => (
                <div
                  className="product-wrapper product-wrapper1"
                  key={product.id}
                >
                  <div className="gold-card text-center p-3">
                    <img
                      src={product.image}
                      sizes="50px"
                      alt="gold"
                      className="img-fluid gold-img mb-3"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Payments;
