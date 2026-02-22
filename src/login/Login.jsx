import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../Data/firebase";
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";
import "./login.css"; // CSS خارجي للستايل
import Footer from "../components/footer/Footer";
import Navbar from "../components/header/Navbar";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  // const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!name || !email ) {
      alert("من فضلك أكمل جميع البيانات");
      return;
    }

    try {
      const q = query(collection(db, "users"), where("email", "==", email));
      const snapshot = await getDocs(q);

      let userData;

      if (snapshot.empty) {
        const docRef = await addDoc(collection(db, "users"), {
          name,
          email,
          createdAt: new Date(),
        });
        userData = { id: docRef.id, name, email };
      } else {
        userData = snapshot.docs[0].data();
        userData.id = snapshot.docs[0].id;
      }

      localStorage.setItem("currentUser", JSON.stringify(userData));
      navigate("/profile");
    } catch (error) {
      console.error(error);
      alert("حدث خطأ، حاول مرة أخرى");
    }
  };

  return (
    <>
    <Navbar />
    <div className="login-wrapper">
      <div className="login-card p-4">
        <h2 className="text-center mb-4 gold-text">تسجيل الدخول</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">الاسم</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">البريد الإلكتروني</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
         
          <button type="submit" className="btn btn-gold w-100 mt-3">
            دخول
          </button>
        </form>
      </div>
    </div>
    <Footer />
    </>
    
  );
};

export default Login;
