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

function About5() {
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
            <h3 className="fw-bold">شروط التوصيل</h3>
          </div>

          <div className="row g-4">
            {/* MAIN CONTENT */}
            <div className="col-lg-8">
              <div className="card p-4 mb-4">
                <h5 className="fw-bold mb-3">
                  نوفر في مؤسسة حسين ابراهيم حسين للمجوهرات خدمة توصيل سريعة
                  وآمنة لجميع أنحاء المملكة العربية السعودية، مع ضمان وصول
                  منتجاتنا بأعلى مستويات الجودة والسلامة.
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
                    التوصيل داخل مدينة الرياض
                    <span>{openCard === 1 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 1 ? "open" : ""}`}
                  >
                    <p>
                      نوفر خدمة التوصيل في نفس اليوم داخل مدينة الرياض إذا تم
                      تأكيد الطلب قبل الساعة 8:00 مساءً. تتوفر وسائل الدفع
                      المتاحة، ويشمل ذلك خيار الدفع عند الاستلام حسب المنطقة
                      وتوفّر السائق. طلبات ما بعد الساعة 8:00 مساءً تُجدول
                      تلقائيًا لليوم التالي. قد يُطلب التحقق من الهوية أو رقم
                      الجوال عند التسليم. يتم التنسيق مع العميل قبل التوصيل
                      لتأكيد العنوان وتحديد الوقت المناسب. نحن نعمل على مدار
                      الأسبوع بما في ذلك عطلات نهاية الأسبوع. ننصح بالتأكد من
                      صحة عنوان التوصيل ورقم التواصل لتجنّب أي تأخير.{" "}
                    </p>
                  </div>
                </div>

                {/* شروط الاستخدام */}
                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(2)}>
                    التوصيل خارج مدينة الرياض{" "}
                    <span>{openCard === 2 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 2 ? "open" : ""}`}
                  >
                    <p>
                      نستخدم شركات الشحن المعتمدة لدى المتجر. يتم تجهيز الطلب
                      فور تأكيد الدفع، وتصل الشحنات إلى جميع مناطق المملكة خلال
                      مدة تقديرية من 3–5 أيام عمل (قد تختلف حسب المدينة وشركة
                      الشحن). يتم إرسال رقم تتبّع بمجرد تسليم الشحنة لشركة
                      الشحن. تكاليف الشحن (إن وُجدت) تُعرض أثناء إتمام الطلب.
                      يتم تعبئة المنتجات بعناية في صناديق مخصصة للحفاظ عليها.
                      نضمن وصول المنتج بحالة ممتازة وبأعلى معايير السلامة. يمكنك
                      تتبع شحنتك عبر الرابط الذي نرسله لك بعد شحن الطلب.
                    </p>
                  </div>
                </div>
                {/* شروط الاستخدام */}
                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(2)}>
                    تنبيهات وإرشادات
                    <span>{openCard === 2 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 2 ? "open" : ""}`}
                  >
                    <p>
                      تتوقّف أغلب شركات الشحن يوم الجمعة وبعض الإجازات الرسمية،
                      وقد يؤثر ذلك على المدد. الظروف الخارجة عن الإرادة (حالة
                      جوية، إغلاق طرق، ضغط موسمي) قد تتسبب في تأخير إضافي. يرجى
                      فحص العبوة عند الاستلام؛ وفي حال وجود ملاحظة تُوثّق مباشرة
                      مع المندوب وتُبلّغ خدمة العملاء. يجب التأكد من وجود شخص
                      لتسلم الطلب في العنوان المحدد. في حال عدم التواجد في
                      العنوان، سيتم إعادة المحاولة في اليوم التالي. نسعى دائمًا
                      لتقديم أفضل تجربة توصيل، ونشكر تفهّمكم لأي تأخير طارئ{" "}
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

export default About5;
