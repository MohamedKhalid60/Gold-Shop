import { Route, Routes } from "react-router-dom";
import "./App.css";

// صفحات عامة
import Home from "./home/Home";
import Login from "./login/Login";
// import Register from "./register/Register";

// صفحات محتوى
import About1 from "./components/footer/pages/aboute1/About1";
import Aboute2 from "./components/footer/pages/aboute2/Aboute2";
import Aboute3 from "./components/footer/pages/aboute3/Aboute3";
import Aboute4 from "./components/footer/pages/aboute4/Aboute4";
import Aboute5 from "./components/footer/pages/aboute5/Aboute5";
import Aboute6 from "./components/footer/pages/aboute6/Aboute6";
import Aboute7 from "./components/footer/pages/aboute7/Aboute7";
import Certif from "./certification/Certif";

// صفحات محمية
import Dashboard from "./dashboard/Dashboard";
import Profile from "./profile/Profile";
import ProtectedRoute from "./routs/ProtectedRoute";
import Pays from "./pays/Pays";
import Tabby from "./tabby/Tabby";
import Tamara from "./tamara/Tamara";
import Card from "./card/Card";
// import Phone from "./phone/Phone";
import ThankYou from "./thanks/Thanks";
import Thanks from "./thanks/Thanks";
import Phone from "./phone/Phone";
import PayPlan from "./payPlan/PayPlan";
import PhoneTamara from "./phonetamara/PhoneTamara";

function App() {
  return (
    <div className="App">
      <Routes>
        {/* صفحات عامة */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        <Route path="/about-1" element={<About1 />} />
        <Route path="/about-2" element={<Aboute2 />} />
        <Route path="/about-3" element={<Aboute3 />} />
        <Route path="/about-4" element={<Aboute4 />} />
        <Route path="/about-5" element={<Aboute5 />} />
        <Route path="/about-6" element={<Aboute6 />} />
        <Route path="/about-7" element={<Aboute7 />} />
        <Route path="/certification" element={<Certif />} />

        {/* صفحات محمية لأي مستخدم مسجل دخول */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/profile" element={<Profile />} />
        <Route path="/checkout" element={<Pays />} />

        {/* صفحات الدفع بعد اختيار الطريقة */}
        <Route path="/tamara" element={<Tamara />} />
        <Route path="/tabby" element={<Tabby />} />
        <Route path="/phone" element={<Phone />} />
        <Route path="/payPlan" element={<PayPlan />} />
        <Route path="/card" element={<Card />} />
        <Route path="/thankyou" element={<Thanks />} />
        <Route path="/PhoneTamara" element={<PhoneTamara />} />
      </Routes>
    </div>
  );
}

export default App;
