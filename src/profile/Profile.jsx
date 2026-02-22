import React, { useEffect, useState } from "react";
import Navbar from "../components/header/Navbar";
import "./Profile.css";
import Footer from "../components/footer/Footer";
import {
  FaWallet,
  FaBell,
  FaLock,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaStar,
  FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setUserData(currentUser);
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  if (!userData) {
    return <p className="text-center py-5">جاري تحميل البيانات...</p>;
  }

  return (
    <>
      <Navbar />
      <div className="dashboard-wrapper1 py-5">
        <div className="container">
          <div className="card-box p-4 mb-4">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
              <div className="avatar-box">
                {userData.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h5 className="mb-1 gold-text">أهلاً, {userData.name}</h5>
                <small>
                  {userData.email} - عضو منذ {new Date().getFullYear()}
                </small>
                <div className="mt-2 d-flex gap-2 flex-wrap">
                  <span className="badge-gold">حساب موثق</span>
                  <span className="badge-gold">لوحة تحكم حديثة</span>
                  <span className="badge-gold">VIP عميل</span>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <div className="card-box p-4 text-center">
                <FaWallet className="icon-gold mb-2" />
                <h6>إجمالي المبالغ</h6>
                <h4 className="gold-text">0 ريال</h4>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card-box p-4 text-center">
                <FaBell className="icon-gold mb-2" />
                <h6>غير مقروء</h6>
                <h4 className="gold-text">0</h4>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card-box p-4 text-center">
                <FaLock className="icon-gold mb-2" />
                <h6>عدد الطلبات</h6>
                <h4 className="gold-text">0</h4>
              </div>
            </div>
          </div>

          <div className="card-box p-4">
            <h5 className="mb-4 gold-text">لوحة الحساب</h5>
            <div className="row g-3 justify-content-center text-center">
              <div className="col-md-6">
                <div className="info-box">
                  <FaUser />
                  <span>الاسم</span>
                  <strong>{userData.name}</strong>
                </div>
              </div>
              <div className="col-md-6">
                <div className="info-box">
                  <FaEnvelope />
                  <span>البريد الإلكتروني</span>
                  <strong>{userData.email}</strong>
                </div>
              </div>
              <div className="col-md-6">
                <div className="info-box">
                  <FaPhone />
                  <span>رقم الهاتف</span>
                  <strong>{userData.phone}</strong>
                </div>
              </div>
              <div className="col-md-6">
                <div className="info-box">
                  <FaStar />
                  <span>حالة الحساب</span>
                  <strong>نشط</strong>
                </div>
              </div>
            </div>

            <button className="logout-btn mt-4 w-100" onClick={handleLogout}>
              <FaSignOutAlt /> تسجيل الخروج
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
