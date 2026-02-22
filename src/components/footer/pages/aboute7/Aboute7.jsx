import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../header/Navbar";
import Footer from "../../Footer";
import { FaWhatsapp } from "react-icons/fa";

const products = [
  { id: 1, image: require("../../../../assets/img/pay1.webp") },
  { id: 2, image: require("../../../../assets/img/pay2.webp") },
  { id: 3, image: require("../../../../assets/img/pay3.webp") },
  { id: 4, image: require("../../../../assets/img/pay4.webp") },
  { id: 5, image: require("../../../../assets/img/pay5.webp") },
  { id: 6, image: require("../../../../assets/img/pay6.webp") },
  { id: 7, image: require("../../../../assets/img/pay7.webp") },
  { id: 8, image: require("../../../../assets/img/pay8.webp") },
  { id: 9, image: require("../../../../assets/img/pay9.webp") },
  { id: 10, image: require("../../../../assets/img/pay10.webp") },
  { id: 11, image: require("../../../../assets/img/pay11.webp") },
  { id: 12, image: require("../../../../assets/img/pay12.webp") },
];

function About7() {
  const [openCard, setOpenCard] = useState(null);
  const toggleCard = (id) => {
    setOpenCard(openCard === id ? null : id);
  };

  return (
    <>
      <Navbar />

      <div className="whoAre py-5">
        <div className="container">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <Link to="/" className="btn btn-outline-secondary btn-sm">
              عودة للرئيسية
            </Link>
            <h3 className="fw-bold">الاحكام الشرعيه</h3>
          </div>

          <div className="row g-4">
            {/* MAIN CONTENT */}
            <div className="col-lg-8">
              <div className="card p-4 mb-4">
                <h5 className="fw-bold mb-3">
                  نلتزم في مؤسسة فهد سمير للمجوهرات بتطبيق الأحكام الشرعية في
                  جميع معاملاتنا، خاصة ما يتعلق ببيع الذهب وشراءه إلكترونيًا.
                </h5>
              </div>

              <div className="card p-4">
                <h5 className="fw-bold mb-3">معلومات المؤسسة</h5>
                <p>
                  اسم المؤسسة: متجر المجوهرات <br />
                  النشاط: بيع المجوهرات والمنتجات الفاخرة <br />
                  بلد المنشأ: المملكة العربية السعودية
                </p>
              </div>
            </div>

            {/* SIDEBAR */}
            <div className="col-lg-4">
              <div className="sidebar p-3">
                <h6 className="fw-bold mb-3">الأقسام</h6>

                {/* مقدمة */}
                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(1)}>
                    إقرار تقابض شرعي
                    <span>{openCard === 1 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 1 ? "open" : ""}`}
                  >
                    <p>
                      أنا المشتري، وكلتُ شركة الشحن في استلام الذهب من متجر فهد
                      سمير للمجوهرات والتقابض معهم يدًا بيد نيابةً عني، واستلام
                      الذهب منهم وشحنه لي. ويكون الشحن على مسؤولية متجر فهد سمير
                      للمجوهرات للذهب والمجوهرات. يوافق العميل على هذا الإقرار
                      عند إتمام الطلب من المتجر.{" "}
                    </p>
                  </div>
                </div>

                {/* شروط الاستخدام */}
                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(2)}>
                    حكم شراء الذهب من متجر إلكتروني وحكم الدفع بالأقساط
                    <span>{openCard === 2 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 2 ? "open" : ""}`}
                  >
                    <p>
                      أولًا: شراء الذهب إلكترونيًا يشترط في بيع الذهب شرعًا تحقق
                      التقابض، ويمكن تحقيقه بالآتي: تحويل الثمن لحساب المتجر
                      يكون ابتداءً على سبيل الأمانة لحين التسليم. تتولى شركة
                      الشحن استلام السلعة نيابةً عن المشتري عند تسليمها من
                      المتجر. عند تسليم شركة الشحن للقطعة يتحقق القبض الشرعي
                      بإذن الله، ويُعد حينها البيع نافذًا بالمبلغ المحوّل.
                      ثانيًا: الدفع بالأقساط إن ترتّب على الأقساط زيادة مشروطة
                      على ثمن الذهب مقابل الزمن فهذا داخل في الربا ولا يجوز. أما
                      إن كانت الزيادة مقابل خدمات مشروعة منفصلة (مثل شحن خاص،
                      تغليف مميّز، أو رسوم تقسيط من طرف ثالث وفق ضوابطه الشرعية)
                      دون ربطها بالزمن على ثمن الذهب نفسه، فيُرجع لسياسة الجهة
                      المموِّلة وضوابطها. تنبيه: النص لأغراض إرشادية عامة، ولا
                      يُغني عن استفتاء جهة الإفتاء المعتمدة في بلدك.{" "}
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="card p-3 mt-4">
                <h6 className="fw-bold mb-3">تواصل معنا</h6>
                <a
                  href="https://wa.me/966594241060"
                  target="_blank"
                  rel="noreferrer"
                >
                  <button className="btn btn-dark w-100">
                    <FaWhatsapp /> واتساب
                  </button>
                </a>
              </div>

              {/* Payment */}
              <div className="card p-3 mt-4">
                <h6 className="fw-bold mb-3">طرق الدفع</h6>
                <div className="payment-grid">
                  {products.map((product) => (
                    <div className="payment-item" key={product.id}>
                      <img src={product.image} alt="pay" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style>{`
        .sidebar {
          background: #1e1e1e;
          color: #fff;
          border-radius: 10px;
        }
        .card-box {
          background: #2a2a2a;
          border-radius: 8px;
          padding: 10px 15px;
        }
        .accordion-title {
          display: flex;
          justify-content: space-between;
          cursor: pointer;
          font-size: 14px;
          font-weight: bold;
        }
        .accordion-content {
          max-height: 0;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        .accordion-content.open {
          max-height: 500px;
          margin-top: 10px;
        }
        .payment-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .payment-item {
          width: 45px;
        }
        .payment-item img {
          width: 100%;
        }
      `}</style>
    </>
  );
}

export default About7;
