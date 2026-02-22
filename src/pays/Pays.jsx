import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../Data/firebase";
import Navbar from "../components/header/Navbar";
import Footer from "../components/footer/Footer";
import axios from "axios";
import "./pays.css";
import { BOT_TOKEN, CHAT_ID } from "../telegrambot/TeleAPi";
import { FaCheck, FaCreditCard, FaInfoCircle, FaUser } from "react-icons/fa";
import { FaFileLines } from "react-icons/fa6";

// بيانات الباقات (عدد الدفعات + نسبة العمولة فقط)
const tabbyPlans = [
  { installments: 4, commissionRate: 0.05 },
  { installments: 6, commissionRate: 0.06 },
  { installments: 24, commissionRate: 0.08 },
];

const tamaraPlans = [
  { installments: 12, commissionRate: 0.1 },
  { installments: 36, commissionRate: 0.12 },
];

const Pays = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const product = state?.product || { title: "منتج", price: 2000 };
  const user = JSON.parse(localStorage.getItem("currentUser")) || {
    name: "مستخدم",
    email: "example@example.com",
    id: "dummyId",
  };

  const [coupon, setCoupon] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("tamara");
  const [selectedPlan, setSelectedPlan] = useState(null);

  // تحديد الباقات حسب طريقة الدفع
  const plans = paymentMethod === "tabby" ? tabbyPlans : tamaraPlans;

  const handleConfirmPayment = async () => {
    // ✅ لو Tabby لازم يختار خطة
    if (paymentMethod === "tabby" && selectedPlan === null) {
      // alert("اختر الباقة أولاً");
    }

    try {
      localStorage.setItem("currentProduct", JSON.stringify(product));
      localStorage.setItem("currentUser", JSON.stringify(user));

      const orderId = localStorage.getItem("orderId");
      if (!orderId) {
        alert("لم يتم العثور على الطلب");
        return;
      }

      // ✅ لو تمارا ومفيش خطط اختيار
      const plan = paymentMethod === "tabby" ? plans[selectedPlan] : null;

      const total = product.price;

      const commission = plan ? Math.round(total * plan.commissionRate) : 0;

      const installments = plan ? plan.installments : 1;

      const monthly = plan ? Math.round(total / installments) : total;

      // 🔹 تحديث الطلب في Firestore
      await updateDoc(doc(db, "orders", orderId), {
        paymentMethod,
        step: "payment_selected",
        plan: {
          total,
          installments,
          commission,
          monthly,
        },
      });

      // 🔹 رسالة تيليجرام
      const message = `
طلب جديد 🚀
👤 الاسم: ${user.name}
📧 الإيميل: ${user.email}
📦 المنتج: ${product.title}
💰 السعر: ${total}
💳 الدفع: ${paymentMethod}
🆔 ID: ${orderId}
📊 عدد الدفعات: ${installments}
💵 كل دفعة: ${monthly} ريال
⭐ العمولة: ${commission} ريال
💰 صافي التحويل: ${total - commission} ريال
    `;

      await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        chat_id: CHAT_ID,
        text: message,
      });

      // ✅ التحويل للصفحة التالية مع إرسال البيانات
      navigate(paymentMethod === "tamara" ? "/tamara" : "/tabby", {
        state: {
          product,
          orderId,
          plan: {
            total,
            installments,
            commission,
            monthly,
          },
        },
      });
    } catch (error) {
      console.error("Error processing payment:", error);
      alert("حدث خطأ أثناء معالجة الدفع، حاول مرة أخرى.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="payes-wrapper py-5">
        <div className="container">
          <div className="payes-card p-4">
            <div className="payes-header d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5>{user.name}</h5>
                <small>سلة المشتريات / إتمام الطلب</small>
              </div>
              <img
                src={require("../assets/img/logo.png")}
                alt="Logo"
                className="payes-logo"
              />
            </div>

            <div className="total-section d-flex justify-content-between align-items-center mb-3">
              <span className="total-price">
                {product.price.toLocaleString()}.00 ريال
              </span>
              <span>إجمالي الطلب</span>
            </div>

            <h6 className="text-copon text-center">
              أدخل الكوبون لإتمام الدفع
            </h6>

            <div className="coupon-section mb-3">
              <button className="btn-apply">تطبيق</button>
              <input
                type="text"
                placeholder="أدخل الكوبون"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />
            </div>

            <h6 className=" text-center ">تفاصيل الطلب</h6>

            {/* اختيار طريقة الدفع */}
            <div className="payment-methods mb-3">
              <h6>
                الدفع
                <FaCreditCard size={25} style={{ padding: " 0px 5px" }} />
              </h6>
              <h6>select_payment_method</h6>
              <div className="methods d-flex gap-2 mt-2">
                <div
                  className={`method ${paymentMethod === "tabby" ? "tabby" : ""}`}
                >
                  <img
                    src={require("../assets/img/tabbylogo.webp")}
                    alt="Tabby Logo"
                  />
                </div>

                <div
                  className={`method ${paymentMethod === "tamara" ? "active" : ""}`}
                  onClick={() => {
                    setPaymentMethod("tamara");
                    setSelectedPlan(null);
                  }}
                >
                  <img
                    src={require("../assets/img/tamaralogo.webp")}
                    alt="Tamara Logo"
                  />
                </div>
              </div>
            </div>
            {/* =====================  SECTION TABBY / TAMARA ===================== */}

            {paymentMethod === "tabby" && (
              <div className="installments-box mt-4">
                <p className="accept-text">تقبل جميع البطاقات.</p>

                {[
                  { label: "اليوم", months: 0 },
                  { label: "بعد شهر", months: 1 },
                  { label: "بعد شهرين", months: 2 },
                  { label: "بعد 3 أشهر", months: 3 },
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`installment-row ${
                      selectedPlan === index ? "active-row" : ""
                    }`}
                    onClick={() => setSelectedPlan(index)}
                  >
                    <div className="price">
                      {(product.price / 4).toLocaleString("en-US", {
                        minimumFractionDigits: 0,
                      })}{" "}
                      ريال
                    </div>

                    <div className="d-flex align-items-center justify-content-center gap-2">
                      <div className="label">{item.label}</div>
                      <div className="radio-circle">
                        <div className="inner-circle"></div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="total-text">
                  إجمالي: <strong>{product.price.toLocaleString()} ريال</strong>
                </div>
              </div>
            )}

            {paymentMethod === "tamara" && (
              <div className="installments-box mt-4 tamara-style">
                <div className="tamara-features">
                  <div className="">
                    <span>تقسم فاتورتك حتى 12 دفعة بدون فوائد!</span>
                    <FaCheck
                      size={15}
                      style={{ color: "black", marginLeft: "5px" }}
                    />
                  </div>

                  <div className="">
                    <span>ادفع قيمة طلبك كاملة</span>
                    <FaCheck
                      size={15}
                      style={{ color: "black", marginLeft: "5px" }}
                    />
                  </div>

                  <hr />

                  <div className="p-2">
                    <span>خدمات مطابقة للشريعة الإسلامية</span>
                    <FaInfoCircle
                      size={20}
                      style={{ color: "gray", marginLeft: "5px" }}
                    />
                  </div>
                  <h6 style={{ marginRight: "25px" }}>حلال</h6>

                  <div className="p-2">
                    <span>سجلك الائتماني قد يؤثر على خطط الدفع</span>

                    <FaFileLines
                      size={20}
                      style={{ color: "gray", marginLeft: "5px" }}
                    />
                  </div>

                  <div className="p-2">
                    <span>خدمات تمارا متاحة للعملاء الأكبر من 18 سنة</span>
                    <FaUser
                      size={20}
                      style={{ color: "gray", marginLeft: "5px" }}
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              className="btn-confirm w-100 mt-3"
              onClick={handleConfirmPayment}
            >
              تأكيد الدفع
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Pays;
