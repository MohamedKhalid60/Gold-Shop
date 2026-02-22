import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../header/Navbar";
import Footer from "../../Footer";
// import "./about1.css";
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
function About3() {
  const [openCard, setOpenCard] = useState(null);

  const toggleCard = (id) => {
    setOpenCard(openCard === id ? null : id);
  };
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
            <h3 className="fw-bold"> طريقة معرفة مقاس الخاتم</h3>
          </div>

          <div className="row g-4 .whoAre ">
            {/* المحتوى الرئيسي (يمين) */}
            <div className="container my-5">
              <div className="row">
                {/* المحتوى الرئيسي */}
                <div className="col-lg-8 justify-content-center text-left">
                  <div className="card p-4 mb-4 text-right">
                    <h5 className="fw-bold mb-3">
                      الخواتم من أجمل الهدايا، واختيار المقاس الصحيح مهم لراحة
                      الاستخدام. هنا طرق بسيطة وسريعة لمعرفة القياس الصحيح
                      لخاتمك.
                    </h5>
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

                {/* السايد بار */}
                <div className="col-lg-4">
                  <div className="sidebar p-3">
                    <h6 className="fw-bold mb-3">الأقسام</h6>

                    {/* كارت Accordion */}
                    <div className="card-box mb-3">
                      <h5
                        className="accordion-title"
                        onClick={() => toggleCard(1)}
                      >
                        مقدمة <span>{openCard === 1 ? "▼" : "▲"}</span>
                      </h5>
                      <div
                        className={`accordion-content ${
                          openCard === 1 ? "open" : ""
                        }`}
                      >
                        <p>
                          الخواتم من أجمل الهدايا، واختيار المقاس الصحيح مهم
                          لراحة الاستخدام. للحصول على قياس أدق، يُفضّل القياس في
                          نهاية اليوم وتجنب القياس في أيام شديدة الحرارة أو
                          البرودة. لو المقاس بيحيرك، هنا طرق بسيطة وسريعة لمعرفة
                          القياس الصحيح لخاتمك.
                        </p>
                      </div>
                    </div>

                    <div className="card-box mb-3">
                      <h5
                        className="accordion-title"
                        onClick={() => toggleCard(2)}
                      >
                        الطريقة الأولى: باستخدام خيط/ورقة{" "}
                        <span>{openCard === 2 ? "▼" : "▲"}</span>
                      </h5>
                      <div
                        className={`accordion-content ${
                          openCard === 2 ? "open" : ""
                        }`}
                      >
                        <p>
                          <ul>
                            <li>
                              اقطعي شريط ورق أو خيط بطول كافٍ ولفّيه حول الإصبع
                              بإحكام مريح.
                            </li>
                            <li>علّمي نقطة التقاء الطرفين على الشريط.</li>
                            <li>قيسي طول الشريط حتى العلامة بالمليمتر.</li>
                            <li> قارني الطول بجدول المقاسات عند الطلب.</li>
                          </ul>
                          <img
                            src={require("../../../../assets/img/khatm.webp")}
                            alt="قياس المقاس"
                          />
                        </p>
                      </div>
                    </div>

                    <div className="card-box mb-3">
                      <h5
                        className="accordion-title"
                        onClick={() => toggleCard(3)}
                      >
                        الطريقة الثانية: باستخدام خاتم لديكِ
                        <span>{openCard === 3 ? "▼" : "▲"}</span>
                      </h5>
                      <div
                        className={`accordion-content ${
                          openCard === 3 ? "open" : ""
                        }`}
                      >
                        <p>
                          <ul>
                            <li>تأكدي أن الخاتم دائري غير معوّج.</li>
                            <li>قيسي القطر الداخلي من المنتصف بالمليمتر.</li>
                            <li>حوّلي القطر إلى مقاس عبر الجدول.</li>
                          </ul>
                          <img
                            src={require("../../../../assets/img/khatm2.webp")}
                            alt="قياس المقاس"
                          />
                        </p>
                      </div>
                    </div>

                    <div className="card-box mb-3">
                      <h5
                        className="accordion-title"
                        onClick={() => toggleCard(4)}
                      >
                        الطريقة الثالثة: تطبيق Ring Sizer{" "}
                        <span>{openCard === 4 ? "▼" : "▲"}</span>
                      </h5>
                      <div
                        className={`accordion-content ${
                          openCard === 4 ? "open" : ""
                        }`}
                      >
                        <p>
                          يمكنك استخدام تطبيق لقياس المقاس مباشرة على شاشة
                          الهاتف:
                        </p>
                        <a
                          target="_blank"
                          href="https://apps.apple.com/us/app/ring-sizer-by-jason-withers/id795721582"
                        >
                          <img
                            src={require("../../../../assets/img/app.webp")}
                            alt="تطبيق Ring Sizer"
                          />
                        </a>
                        <p>
                          بعد التحميل: ضعي الخاتم على شاشة الجوال وحدّدي المقاس
                          بدقة.
                        </p>
                      </div>
                    </div>
                    <div className="card-box mb-3">
                      <h5
                        className="accordion-title"
                        onClick={() => toggleCard(4)}
                      >
                        دليل قياس الخاتم
                        <span>{openCard === 4 ? "▼" : "▲"}</span>
                      </h5>
                      <div
                        className={`accordion-content ${
                          openCard === 4 ? "open" : ""
                        }`}
                      >
                        <img
                          src={require("../../../../assets/img/dalel.webp")}
                          alt="دليل قياس الخاتم"
                        />
                      </div>
                      <p>
                        لو كنتِ بين مقاسين، ننصح باختيار المقاس الأكبر قليلًا
                        لضمان سهولة اللبس والخلع.
                      </p>
                      <h5>نتمنى لكِ دائمًا أناقة متجددة ✨</h5>
                    </div>
                  </div>
                </div>
              </div>

              {/* CSS داخل JSX (يمكن تحركه لملف CSS خارجي) */}
              <style jsx>{`
                .sidebar {
                  background-color: #1e1e1e;
                  color: #fff;
                  border-radius: 10px;
                  padding: 15px;
                }
                .card-box {
                  background-color: #2a2a2a;
                  border-radius: 8px;
                  padding: 10px 15px;
                }
                .accordion-title {
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  cursor: pointer;
                  font-size: 14px;
                  font-weight: bold;
                }
                .accordion-content {
                  max-height: 0;
                  overflow: hidden;
                  transition:
                    max-height 0.3s ease,
                    padding 0.3s ease;
                }
                .accordion-content.open {
                  max-height: 500px; /* أكبر من المحتوى */
                  padding-top: 10px;
                }
                .card-box p,
                .card-box a {
                  font-size: 13px;
                  line-height: 1.4;
                }
                .card-box a {
                  color: #ffd700;
                  text-decoration: underline;
                }
              `}</style>
            </div>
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
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About3;
