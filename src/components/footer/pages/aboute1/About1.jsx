import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../header/Navbar";
import Footer from "../../Footer";
import "./about1.css";
import { FaWhatsapp } from "react-icons/fa";
const products = [
  {
    id: 1,

    image: require("../../../../assets/img/pay1.webp"),
  },
  {
    id: 2,

    image: require("../../../../assets/img/pay2.webp"),
  },
  {
    id: 3,

    image: require("../../../../assets/img/pay3.webp"),
  },
  {
    id: 4,

    image: require("../../../../assets/img/pay4.webp"),
  },
  {
    id: 5,

    image: require("../../../../assets/img/pay5.webp"),
  },
  {
    id: 6,

    image: require("../../../../assets/img/pay6.webp"),
  },
  {
    id: 7,

    image: require("../../../../assets/img/pay7.webp"),
  },
  {
    id: 8,

    image: require("../../../../assets/img/pay8.webp"),
  },
  {
    id: 9,

    image: require("../../../../assets/img/pay9.webp"),
  },
  {
    id: 10,

    image: require("../../../../assets/img/pay10.webp"),
  },
  {
    id: 11,

    image: require("../../../../assets/img/pay11.webp"),
  },
  {
    id: 12,

    image: require("../../../../assets/img/pay12.webp"),
  },
];
function About1() {
  return (
    <>
      <Navbar />
      <div className="whoAre py-5 ">
        <div className="container">
          {/* العنوان */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <Link to="/" className="btn btn-outline-secondary btn-sm">
              عودة للرئيسية
            </Link>
            <h3 className="fw-bold">من نحن</h3>
          </div>

          <div className="row g-4 .whoAre ">
            {/* السايدبار (شمال) */}
            <div className="col-lg-4">
              {/* تواصل معنا */}
              <div className="card p-3 mb-4">
                <h6 className="fw-bold mb-3">تواصل معنا</h6>
                <a
                  href="https://wa.me/966594241060"
                  target="_blank"
                  className="whatsapp-box mt-3 d-flex justify-content-between align-items-center"
                >
                  <button className="btn btn-dark w-100">
                    {" "}
                    <FaWhatsapp className="whatsapp-icon" />
                  </button>
                </a>
              </div>

              {/* طرق الدفع */}
              <div className="card p-3 mb-4">
                <h6 className="fw-bold mb-3">طرق الدفع</h6>
                <div className="scroll-container d-flex justify-content-between">
                  {products.map((product) => (
                    <div className="product-wrapper" key={product.id}>
                      <div className="gold-card">
                        <img
                          src={product.image}
                          alt={product.name || "gold"}
                          className="gold-img"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            
            </div>
            {/* المحتوى الرئيسي (يمين) */}
            <div className="col-lg-8 justify-content-center text-left">
              <div className="card p-4 mb-4 text-right ">
                <h5 className="fw-bold mb-3">قصتنا</h5>
                <p>
                  نحن متجر متخصص في تقديم أفضل المنتجات بأعلى جودة. نحرص على
                  اختيار منتجاتنا بعناية لضمان رضا عملائنا.
                </p>
              </div>

              <div className="card p-4">
                <h5 className="fw-bold mb-3">معلومات المؤسسة</h5>
                <p>
                  اسم المؤسسة: متجر المجوهرات
                  <br />
                  النشاط: بيع المجوهرات والمنتجات الفاخرة
                  <br />
                  بلد المنشأ: المملكة العربية السعودية
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About1;
