const functions = require("firebase-functions");
const admin = require("firebase-admin");
const axios = require("axios");

admin.initializeApp();

const BOT_TOKEN = "8510791912:AAF22cKrIR4dgjGbPkUnBCutXNqTe4KNSWc";
const CHAT_ID = "8055008469";

exports.sendOrderToTelegram = functions.firestore
  .document("orders/{orderId}")
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();

    // نرسل رسالة أول مرة يوصل فيها step payment_selected
    if (
      before.step !== "payment_selected" &&
      after.step === "payment_selected"
    ) {
      const text = `
طلب جديد 🚀
👤 الاسم: ${after.userName}
📧 الإيميل: ${after.userEmail}
📦 المنتج: ${after.productTitle}
💰 السعر: ${after.productPrice}
💳 الدفع: ${after.paymentMethod}
🆔 ID: ${context.params.orderId}
`;

      try {
        await axios.post(
          `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
          {
            chat_id: CHAT_ID,
            text: text,
          },
        );
        console.log("Message sent to Telegram successfully!");
      } catch (error) {
        console.error("Error sending message to Telegram:", error);
      }
    }
  });
