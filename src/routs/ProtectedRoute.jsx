import React from "react";
import { Navigate } from "react-router-dom";

// المستخدمين المسموح لهم بالدخول لل Dashboard
const allowedUsers = [
  {
  name: "hussien",
  email: "mm671mgmai@gmail.com",
  phone: "0594241060",
}
];

const ProtectedRoute = ({ children }) => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    // لو مفيش مستخدم مسجل، رجعه للصفحة Login
    return <Navigate to="/login" replace />;
  }

  // شوف لو currentUser موجود ضمن allowedUsers
  const isAllowed = allowedUsers.some(
    (user) =>
      user.email === currentUser.email && user.phone === currentUser.phone
  );

  if (!isAllowed) {
    // لو مش من ال allowedUsers، رجعه للصفحة الرئيسية أو خليها مخفية
    return <Navigate to="/" replace />;
  }

  // لو موجود ومسموح له، خلي الصفحة تتحمل
  return children;
};

export default ProtectedRoute;
