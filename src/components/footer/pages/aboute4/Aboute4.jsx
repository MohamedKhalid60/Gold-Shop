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

function About4() {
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
            <h3 className="fw-bold">الشروط والأحكام</h3>
          </div>

          <div className="row g-4">
            {/* MAIN CONTENT */}
            <div className="col-lg-8">
              <div className="card p-4 mb-4">
                <h5 className="fw-bold mb-3">
                  يرجى قراءة البنود التالية بعناية. باستخدامك للموقع أو إتمامك
                  لأي عملية شراء، فأنت توافق على الالتزام بهذه الشروط.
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
                    مقدمة
                    <span>{openCard === 1 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 1 ? "open" : ""}`}
                  >
                    <p>
                      نرحب بكم إلى موقع المبيعات الإلكترونية لمؤسسة فهد سمير
                      للمجوهرات (الموقع الإلكتروني/مبيعات الأونلاين)، وهي خدمة
                      مقدمة من محلات فهد سمير للمجوهرات للذهب والمجوهرات
                      الثمينة. تقع المؤسسة في المملكة العربية السعودية – ظهرة
                      لبن سوق شهد شارع ينبع – رقم السجل التجاري 1010088875. يتم
                      تشغيل الموقع من قبل فهد سمير للمجوهرات للذهب والمجوهرات
                      الثمينة (يُشار إليه بـ نحن/لنا). باستخدامك للموقع
                      الإلكتروني (يُشار إليك بـ أنت/الزبون) فأنت توافق على
                      الشروط والأحكام التالية.
                    </p>
                  </div>
                </div>

                {/* شروط الاستخدام */}
                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(2)}>
                    شروط الاستخدام
                    <span>{openCard === 2 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 2 ? "open" : ""}`}
                  >
                    <p>
                      خدمات الموقع متاحة لمن يملك الأهلية النظامية. إن كنت
                      قاصرًا (أقل من 18 عامًا) فيجب استخدام الخدمات تحت إشراف
                      ولي الأمر أو الوصي مع موافقته على الالتزام بالشروط. يُعد
                      استخدامك للموقع قبولًا لهذه الشروط، وهي تُلغي ما سبقها من
                      تمثيلات أو اتفاقات ما لم تُحدد شروط إضافية خاصة بمنتج أو
                      خدمة.
                    </p>
                  </div>
                </div>

                {/* الحماية الأمنية */}
                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(3)}>
                    الحماية الأمنية للبريد الإلكتروني والموقع
                    <span>{openCard === 3 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 3 ? "open" : ""}`}
                  >
                    <p>
                      يُحظر تمامًا انتهاك أو محاولة انتهاك أمن الموقع، بما في
                      ذلك:
                    </p>
                    <ul>
                      <li>
                        الوصول غير المصرح به للمعلومات أو الخوادم أو الحسابات.
                      </li>
                      <li>
                        اختبار أو محاولة اختراق أنظمة أو شبكات الحماية دون
                        تفويض.
                      </li>
                      <li>
                        التشويش على الخدمات أو إرسال فيروسات أو رسائل مزعجة.
                      </li>
                      <li>
                        انتحال عناوين بروتوكول الإنترنت أو البريد الإلكتروني.
                      </li>
                    </ul>
                    <p>
                      نحتفظ بحق التقصي عن الانتهاكات والتعاون مع الجهات المختصة.
                    </p>
                  </div>
                </div>

                {/* عربة التسوق */}
                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(4)}>
                    عربة التسوق
                    <span>{openCard === 4 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 4 ? "open" : ""}`}
                  >
                    <p>
                      نحتفظ بحق تحديد عدد المواد لكل عميل أو أسرة أو طلب. قد
                      يُطبق التحديد على الطلبات التي تستخدم نفس الحساب أو
                      البطاقة أو عناوين الشحن أو الفواتير المتطابقة.
                    </p>
                  </div>
                </div>

                {/* تفاصيل المنتجات */}
                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(5)}>
                    تفاصيل المنتجات، المخزون والأسعار
                    <span>{openCard === 5 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 5 ? "open" : ""}`}
                  >
                    <p>
                      نسعى لعرض معلومات دقيقة حول المنتجات والخدمات، إلا أن
                      أخطاءً مطبعية قد تقع. ألوان المنتجات تعتمد على إعدادات
                      الشاشة ولا نضمن تطابقها تمامًا. نشر تفاصيل المنتجات لا
                      يعني ضمان التوفر أو السعر. الأسعار والمخزون قابلة للتغيير
                      دون إشعار مسبق.
                    </p>
                  </div>
                </div>

                {/* الشحن */}
                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(6)}>
                    الشحن والتوصيل والاستلام
                    <span>{openCard === 6 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 6 ? "open" : ""}`}
                  >
                    <p>
                      يرجى تزويدنا بعنوان واضح لضمان سرعة التوصيل. قد يُشترط
                      تسليم الطلب لشخص عمره 18 عامًا أو أكثر. في حال فشل التوصيل
                      بسبب خطأ في البيانات قد تُفرض رسوم إعادة.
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

export default About4;
