import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import "./review.css";

function Review() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]); // مصفوفة التعليقات

  const handleSubmit = (e) => {
    e.preventDefault();

    const newComment = {
      text: comment,
      rating: rating,
    };

    // نضيف التعليق الجديد في البداية
    setComments([newComment, ...comments]);

    // إعادة ضبط الحقول
    setComment("");
    setRating(0);
    setHover(null);

    alert("تم نشر تعليقك بنجاح ✨");
  };

  return (
    <>
      {/* Section: إضافة تعليق */}
      <section className="review-section py-5">
        <div className="container">
          <div className="text-end mb-4">
            <h3 className="section-title">اضافة تعليق</h3>
          </div>

          <div className="review-card p-4">
            <form onSubmit={handleSubmit}>
              {/* Comment */}
              <div className="mb-3">
                <textarea
                  className="form-control custom-textarea"
                  rows="4"
                  placeholder="اكتب تعليقك هنا..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                ></textarea>
              </div>

              {/* Star Rating */}
              <div className="mb-4 text-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    size={30}
                    className="star"
                    color={star <= (hover || rating) ? "gold" : "#444"}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(null)}
                    style={{ cursor: "pointer", marginLeft: "8px" }}
                  />
                ))}
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button type="submit" className="btn submit-btn">
                  نشر التعليق
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Section: عرض التعليقات */}
      <section className="comments-section py-5">
        <div className="container">
          <div className="text-end mb-4">
            <h3 className="section-title">التعليقات</h3>
          </div>

          {comments.length === 0 ? (
            <p className="text-muted text-end">لا توجد تعليقات بعد.</p>
          ) : (
            comments.map((c, index) => (
              <div key={index} className="comment-card p-3 mb-3 border rounded">
                <p>{c.text}</p>
                <div>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      size={20}
                      color={star <= c.rating ? "gold" : "#000000ff"}
                    />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}

export default Review;
