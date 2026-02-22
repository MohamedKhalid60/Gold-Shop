import React, { useEffect, useState } from "react";
import { db } from "../Data/firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  getDocs,
  doc,
  updateDoc,
  query,
  orderBy,
} from "firebase/firestore";
import Navbar from "../components/header/Navbar";
import Footer from "../components/footer/Footer";

const Dashboard = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [installments, setInstallments] = useState(""); // عدد الدفعات
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  // جلب المنتجات مرتبة بالأحدث
  const fetchProducts = async () => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    const data = snapshot.docs.map((docItem) => ({
      id: docItem.id,
      ...docItem.data(),
    }));
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // إضافة أو تعديل
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !price || !installments) {
      alert("من فضلك املى كل البيانات");
      return;
    }

    try {
      if (editId) {
        await updateDoc(doc(db, "posts", editId), {
          title,
          price: Number(price),
          installments: Number(installments),
        });
        alert("تم تعديل المنتج ✅");
        setEditId(null);
      } else {
        await addDoc(collection(db, "posts"), {
          title,
          price: Number(price),
          installments: Number(installments),
          createdAt: new Date(),
        });
        alert("تم إضافة المنتج ✅");
      }

      setTitle("");
      setPrice("");
      setInstallments("");
      fetchProducts();
    } catch (error) {
      console.error(error);
      alert("حصل خطأ");
    }
  };

  // حذف
  const handleDelete = async (id) => {
    if (window.confirm("هل انت متأكد من الحذف؟")) {
      await deleteDoc(doc(db, "posts", id));
      fetchProducts();
    }
  };

  // تجهيز التعديل
  const handleEdit = (product) => {
    setTitle(product.title);
    setPrice(product.price);
    setInstallments(product.installments);
    setEditId(product.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <Navbar />

      <div className="container py-5">
        {/* Form إضافة / تعديل المنتج */}
        <div className="card shadow-sm mb-5">
          <div className="card-body">
            <h2 className="card-title text-center mb-4">
              {editId ? "تعديل المنتج" : "إضافة منتج جديد"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-bold">اسم المنتج</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="ادخل اسم المنتج"
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">السعر</label>
                <input
                  type="number"
                  className="form-control form-control-lg"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="ادخل سعر المنتج"
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">عدد الدفعات شهريًا</label>
                <input
                  type="number"
                  className="form-control form-control-lg"
                  value={installments}
                  onChange={(e) => setInstallments(e.target.value)}
                  placeholder="ادخل عدد الدفعات"
                />
              </div>

              <button type="submit" className="btn btn-dark w-100 py-2">
                {editId ? "تحديث المنتج" : "إضافة المنتج"}
              </button>
            </form>
          </div>
        </div>

        {/* جدول المنتجات */}
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="text-center mb-4">قائمة المنتجات</h3>

            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle text-center">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>اسم المنتج</th>
                    <th>السعر</th>
                    <th>عدد الدفعات</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-muted">
                        لا يوجد منتجات
                      </td>
                    </tr>
                  ) : (
                    products.map((product, index) => (
                      <tr key={product.id}>
                        <td>{index + 1}</td>
                        <td className="fw-bold">{product.title}</td>
                        <td>{product.price} ريال</td>
                        <td>{product.installments} </td>
                        <td>
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() => handleEdit(product)}
                          >
                            تعديل
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(product.id)}
                          >
                            حذف
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
