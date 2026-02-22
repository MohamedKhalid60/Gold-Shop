import React from "react";
import "./footer.css";
import { Link } from "react-router-dom";

import { FaWhatsapp, FaHome, FaUser, FaPaperclip } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <footer className="custom-footer pt-5">
        <div className="container">
          <div className="row text-white text-right">
            {/* تواصل معنا */}
            <div className="col-lg-4 col-md-6 mb-4">
              <h5 className="footer-title">تواصل معنا</h5>

              <ul className="list-unstyled footer-list">
                <li>0594241060</li>
                <li>mm671mgmai@gmail.com</li>
                <li>المملكة العربية السعودية</li>
              </ul>

              <a
                href="https://wa.me/966594241060"
                target="_blank"
                className="whatsapp-box mt-3 d-flex justify-content-between align-items-center"
              >
                <span>0594241060</span>
                <FaWhatsapp className="whatsapp-icon" />
              </a>
            </div>

            {/* روابط سريعة */}
            <div className="col-lg-4 col-md-6 mb-4">
              <h5 className="footer-title ">روابط سريعة</h5>

              <div className="row">
                <div className="col-lg-6 col-xs-12 mb-3">
                  <Link
                    to="/about-1"
                    className="quick-link d-flex justify-content-start align-items-center gap-2 text-decoration-none"
                  >
                    <FaPaperclip size={15} />
                    <span>من نحن</span>
                  </Link>
                </div>

                <div className="col-lg-6 col-xs-12 mb-3">
                  <Link
                    to="/about-2"
                    className="quick-link d-flex justify-content-start align-items-center gap-2 text-decoration-none"
                  >
                    <FaPaperclip size={15} />
                    <span>سياسه الخصوصيه</span>
                  </Link>
                </div>

                <div className="col-lg-6 col-xs-12 mb-3">
                  <Link
                    to="/about-3"
                    className="quick-link d-flex justify-content-start align-items-center gap-2 text-decoration-none"
                  >
                    <FaPaperclip size={15} />
                    <span>مقاس الخاتم</span>
                  </Link>
                </div>

                <div className="col-lg-6 col-xs-12 mb-3">
                  <Link
                    to="/about-4"
                    className="quick-link d-flex justify-content-start align-items-center gap-2 text-decoration-none"
                  >
                    <FaPaperclip size={15} />
                    <span> الشروط والأحكام</span>
                  </Link>
                </div>

                <div className="col-lg-6 col-xs-12 mb-3">
                  <Link
                    to="/about-5"
                    className="quick-link d-flex justify-content-start align-items-center gap-2 text-decoration-none"
                  >
                    <FaPaperclip size={15} />
                    <span>شروط التوصيل</span>
                  </Link>
                </div>

                <div className="col-lg-6 col-xs-12 mb-3">
                  <Link
                    to="/about-6"
                    className="quick-link d-flex justify-content-start align-items-center gap-2 text-decoration-none"
                  >
                    <FaPaperclip size={15} />
                    <span>الاستبدال والاسترجاع</span>
                  </Link>
                </div>

                <div className="col-lg-6 col-xs-12 mb-3">
                  <Link
                    to="/about-7"
                    className="quick-link d-flex justify-content-start align-items-center gap-2 text-decoration-none"
                  >
                    <FaPaperclip size={15} />
                    <span>الاحكام الشرعيه</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* معلومات المؤسسة */}
            <div className="col-lg-4 col-md-12 mb-4">
              <h5 className="footer-title">معلومات المؤسسة</h5>

              <p className="small">
                مؤسسة حسين إبراهيم حسين للمجوهرات الذهبية. متخصصون في بيع الذهب
                والمجوهرات والسبائك. نسعى لإرضاء عملائنا وتقديم أفضل الأسعار.
              </p>

              <div className="info-box mt-3">
                <a
                  href="https://mc.gov.sa/ar/eservices/Pages/Commercial-data.aspx"
                  target="_blank"
                >
                  <img
                    src={require("../../assets/img/saudi.webp")}
                    alt="Certification"
                    style={{ width: "100px", height: "auto" }}
                  />
                  بيانات السجل التجاري 1010088875
                </a>
              </div>

              <div className="info-box mt-3">
                <Link to="/certification" className="text-decoration-none">
                  <img
                    src={require("../../assets/img/certif.webp")}
                    alt="Certification"
                    style={{ width: "100px", height: "auto" }}
                  />
                  مسجل وموثق ضمن منصة الأعمال السعودية
                </Link>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="footer-bottom text-center mt-4 py-3">
            © 2026 مؤسسة حسين إبراهيم حسين للمجوهرات - جميع الحقوق محفوظة.
          </div>
        </div>

        {/* Bottom Icons Bar */}
        <div className="footer-icons d-flex justify-content-between px-4 py-3">
          <FaHome className="bottom-icon" />
          <FaUser className="bottom-icon" />
        </div>
      </footer>
    </>
  );
};

export default Footer;
