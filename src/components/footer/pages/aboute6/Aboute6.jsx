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

function About6() {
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
            <h3 className="fw-bold">سياسة الاستبدال والإرجاع</h3>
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
                      نقدّر اختيارك فهد سمير للمجوهرات للذهب والمجوهرات الثمينة
                      كوجهة تسوقك، ونسعى لضمان رضاك التام عن مشترياتك. جميع
                      المنتجات المعروضة مطابقة للوصف المعلن وبجودة معتمدة وفق
                      سياساتنا. قد تخضع هذه السياسة للتحديث وفق سياسات الشركة أو
                      الأنظمة المحلية، وقد تختلف من بلد لآخر.{" "}
                    </p>
                  </div>
                </div>

                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(2)}>
                    الإرجاع <span>{openCard === 2 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 2 ? "open" : ""}`}
                  >
                    <p>
                      1.1 وفق أنظمة وزارة التجارة: لا تُسترجع المجوهرات إلا عند
                      وجود خلل مصنعي. عند ثبوت الخلل يمكن طلب الإرجاع خلال 24
                      ساعة من الاستلام. 1.2 يجب إرفاق التغليف الأصلي والملصقات
                      والشهادات وأي ملحقات واردة مع المنتج. 1.3 يحق لنا رفض
                      الإرجاع إذا استُخدم المنتج أو تم تعديله أو تعرض لتلف أو
                      فقد أحد مكوناته الأصلية. 1.4 لا يُقبل إرجاع المنتجات
                      المباعة ضمن عروض/خصومات. 1.5 في حال الموافقة يُرد نفس
                      المبلغ المدفوع مخصوماً منه رسوم الشحن/التسليم (إن وجدت).
                      1.6 تتم إعادة المبلغ عبر وسيلة الدفع الأصلية وقد يستغرق
                      ظهورها حتى 21 يوماً.{" "}
                    </p>
                  </div>
                </div>

                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(3)}>
                    الاستبدال
                    <span>{openCard === 3 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 3 ? "open" : ""}`}
                  >
                    <p>
                      2.1 يحق استبدال المنتج خلال يومين من الشراء بشرط سلامته
                      الكاملة وإرفاق الفاتورة الأصلية. 2.2 يجب إرفاق الملحقات
                      والتغليف الأصلي وجميع الشهادات/العلامات. 2.3 يحق لنا رفض
                      الاستبدال إذا وُجد استخدام/تعديل/تلف. 2.4 عند الاستبدال
                      بمنتج أعلى قيمة يتم دفع الفرق. 2.5 عند الاستبدال بأقل قيمة
                      يُصرف فرق السعر كقسيمة أو يُعاد الفرق (لا يشمل رسوم
                      الشحن). 2.6 يتم الإجراء حسب توفّر المخزون، وإن لم يتوفّر
                      يمكن اختيار بديل أو استرداد.
                    </p>
                  </div>
                </div>

                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(4)}>
                    الاستثناءات <span>{openCard === 4 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 4 ? "open" : ""}`}
                  >
                    <p>
                      3.1 المنتجات المخصصة لا تُسترجع/تُستبدل إلا إذا كانت
                      معيبة. 3.2 قد تختلف السياسة للمنتجات ضمن العروض
                      الخاصة/التصفية/الخصم. 3.3 عند وجود خطأ مطبعي بالبيانات لا
                      يطابق المنتج: يخيّر العميل بين تعويض لا يتجاوز 10% أو
                      الإرجاع واسترداد كامل المبلغ.{" "}
                    </p>
                  </div>
                </div>

                <div className="card-box mb-3">
                  <h5 className="accordion-title" onClick={() => toggleCard(5)}>
                    الإجراء
                    <span>{openCard === 5 ? "▼" : "▲"}</span>
                  </h5>
                  <div
                    className={`accordion-content ${openCard === 5 ? "open" : ""}`}
                  >
                    <p>
                      4.1 لبدء طلب الإرجاع/الاستبدال: تواصل عبر البريد
                      mm671mgmai@gmail.com أو الهاتف +966594241060 مع التفاصيل
                      والسبب. 4.2 يوجهك فريق خدمة العملاء بخطوات شحن/تسليم
                      المنتج ويزودك بالبيانات اللازمة. 4.3 يتحمل العميل رسوم
                      الشحن/التوصيل ما لم يثبت عيب مصنعي. 4.4 غير مسؤولين عن أي
                      خسارة/ضرر يحدث أثناء شحن المنتج إلينا.{" "}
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

export default About6;
