import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../Data/firebase";
import axios from "axios";
import { BOT_TOKEN, CHAT_ID } from "../telegrambot/TeleAPi";
import "./payPlan.css";

const PayPlan = () => {
  const navigate = useNavigate();
  const orderId = localStorage.getItem("orderId");

  const product = JSON.parse(localStorage.getItem("currentProduct")) || {
    price: 0,
    installments: 1,
  };

  const total = product.price;
  const months = product.installments || 1;

  // نسبة عمولة حسب عدد الشهور
  const getCommissionRate = (months) => {
    if (months <= 4) return 0.05;
    if (months <= 6) return 0.06;
    if (months <= 12) return 0.07;
    if (months <= 24) return 0.08;
    return 0.09;
  };

  const commissionRate = getCommissionRate(months);

  const [showDetails, setShowDetails] = useState(false);

  const monthly = Math.round(total / months);
  const commission = Math.round(total * commissionRate);
  const net = total - commission;

  const handleContinue = async () => {
    if (!orderId) return alert("لا يوجد طلب");

    try {
      await updateDoc(doc(db, "orders", orderId), {
        installments: {
          total,
          months,
          monthly,
          commission,
          net,
        },
        step: "installments_selected",
      });

      const message = `
📦 تم اختيار خطة تقسيط

💰 السعر الكلي: ${total} ريال
📆 عدد الدفعات: ${months}
💵 القسط الشهري: ${monthly} ريال
⭐️ العمولة: ${commission} ريال
💰 صافي التحويل: ${net} ريال
🆔 ID الطلب: ${orderId}
      `;

      await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        chat_id: CHAT_ID,
        text: message,
      });

      navigate("/card", { state: { product } });
    } catch (err) {
      console.error(err);
      alert("حدث خطأ أثناء المتابعة");
    }
  };

  return (
    <div className="plans ">
      <img src={require("../assets/img/images.png")} alt="Plan Icon" />
      <h2>خطة الدفع الخاصة بالمنتج</h2>
      <p>طريقة الدفع لـ {total}.00 ريال</p>

      <div className="install-wrapper">
        <div className="plan-card">
          <div className="d-flex justify-content-between align-items-start">
            <h5>{months} دفعات</h5>
            <h3>ادفع {monthly}.00 ريال اليوم</h3>
          </div>

          <div className="installments">
            <div className="installment"> ريال {monthly}.00 </div>
          </div>

          <p className="details-toggle">هذه الخطة لا تشمل رسوم المعالجة</p>

          <div
            className="details-toggle"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? "إخفاء التفاصيل" : "عرض التفاصيل"}
          </div>

          {showDetails && (
            <div className="plan-details">
              <p>📆 {months} دفعات</p>
              <p>💵 كل دفعة {monthly} ريال</p>
              <p>⭐️ العمولة {commission} ريال</p>
              <p>💰 صافي التحويل {net} ريال</p>
            </div>
          )}
        </div>

        <button className="continue-btn" onClick={handleContinue}>
          متابعة الدفع
        </button>
      </div>
    </div>
  );
};

export default PayPlan;
