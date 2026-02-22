import React from "react";
import Navbar from "../components/header/Navbar";
import "./Home.css";
import Product from "../products/Product";
// import Review from "../review/Review";
import Payments from "../payments/Payments";
import Footer from "../components/footer/Footer";

const index = () => {
  return (
    <div>
      <Navbar />
      <section className="home-bg">
        <div className="container-fluid">
          <div
            className="text-home row align-items-center justify-content-center"
            style={{ height: "80vh" }}
          >
            <div className="col-md-8 text-center">
              <h1 className="display-4">
                مرحبًا بكم في مؤسسه حسين ابراهيم حسين للمجوهرات
              </h1>
            </div>
          </div>
        </div>
      </section>
      <Product />

      <Payments />
      <Footer />
    </div>
  );
};

export default index;
