import React from "react";
import "./certif.css";

const Certif = () => {
  return (
    <div className="profile-page2 py-4">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-4">
          <img
            src={require("../assets/img/certif.webp")}
            alt="Certification"
            style={{ width: "100px", height: "auto", marginBottom: "15px" }}
          />
          <h5 className="fw-bold">المركز السعودي للأعمال</h5>
          <small className="text-muted">Saudi Business Center</small>
        </div>
        {/* بيانات التوثيق */}
        <div className="card custom-card mb-3">
          <div className="card-body">
            <h6 className="section-title">بيانات التوثيق</h6>

            <div className="info-row2">
              <span>رقم التوثيق</span>
              <span>0000091863</span>
            </div>

            <div className="info-row2">
              <span>رقم السجل التجاري</span>
              <span>1010088875</span>
            </div>
            <div className="info-row2">
              <span>رقم الوطنى الموحد للمنشأه</span>
              <span>7002149412</span>
            </div>

            <div className="info-row2">
              <span>رقم الجوال</span>
              <span>0594241060</span>
            </div>

            <div className="info-row2">
              <span>تاريخ الإنشاء</span>
              <span>2026 / 02 / 18</span>
            </div>

            <div className="info-row2">
              <span>الحالة</span>
              <button className="btn btn-success btn-sm bttn">فعال</button>
            </div>

            <div className="info-row2">
              <span>تاريخ الانتهاء</span>
              <span>2027 / 12 / 24</span>
            </div>
          </div>
        </div>
        {/* رقم السجل */}
        <div className="card custom-card mb-3">
          <div className="card-body">
            <h6 className="section-title"> نوع الوثيقه</h6>
            <p className="text-muted">سجل تجارى</p>
          </div>
          <div className="card-body">
            <h6 className="section-title"> الأنشطة التجارية الموثقة</h6>
            <p className="text-muted">
              تجارة الذهب والأحجار الكريمة وخدمات تابي وتمارا
            </p>
          </div>
        </div>
        {/* الحسابات البنكية */}
        <div className="card custom-card mb-3">
          <div className="card-body">
            <h6 className="section-title">الحسابات البنكية</h6>

            <div className="bank-box2">
              <div>
                <strong>رقم الآيبان</strong>
                <div className="small text-muted">
                  SA24 8000 0618 6080 1626 8678
                </div>
              </div>
              <button className="btn btn-success btn-sm bttn">فعال</button>
            </div>
          </div>
        </div>
        {/* معلومات المتجر */}
        <div className="card custom-card mb-3">
          <div className="card-body">
            <h6 className="section-title">معلومات المتجر</h6>

            <div className="row g-2">
              <div className="col-6">
                <div className="info-box2">Jawhara Hussien Ibrahim Hussien</div>
              </div>
              <div className="col-6">
                <div className="info-box2">
                  مؤسسه حسين ابراهيم حسين للمجوهرات
                </div>
              </div>
              <div className="col-12">
                <div className="info-box2">تم تفعيل نشاط المتجر</div>
              </div>
            </div>
          </div>
        </div>
        {/* معلومات التواصل */}
        <div className="card custom-card mb-3">
          <div className="card-body">
            <h6 className="section-title">معلومات التواصل</h6>

            <div className="info-row">
              <span>البريد الإلكتروني</span>
              <span>allysahbn@gmail.com</span>
            </div>

            <div className="info-row">
              <span>رقم الهاتف</span>
              <span>0567475562</span>
            </div>

            <div className="mt-2">
              <input
                className="form-control text-center"
                value="https://alshdiah.shop"
                readOnly
              />
            </div>
          </div>
        </div>
        {/* تقييم المتجر */}
        <div className="card custom-card mb-3 text-center">
          <div className="card-body">
            <h6 className="section-title">تقييم المتجر الإلكتروني</h6>

            <div className="progress-circle"></div>

            <p className="small">عدد المهام المكتملة: 1/1/1 </p>
          </div>
        </div>
        {/* Footer */}

        <div className="custom-footer2">
          <div className="container my-5" dir="rtl">
            <div className="custom-footer1 shadow-sm text-center">
              <img
                src={require("../assets/img/sdaia.webp")}
                alt="SDAIA Logo"
                width="160"
                className="mb-3"
              />

              <h5 className="fw-bold mb-4">
                تطوير الهيئة السعودية للبيانات والذكاء الاصطناعي
              </h5>

              <div className="footer-links mb-3">
                <a href="https://business.sa/privacy/">سياسة الخصوصية</a>
                <a href="https://business.sa/terms/">الشروط والأحكام</a>
                <a href="https://business.sa/faqs/">الأسئلة الشائعة</a>
              </div>

              <div className="footer-text">
                جميع الحقوق محفوظة للمركز السعودي للأعمال الاقتصادية © 2024
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certif;
