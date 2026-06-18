import React,{ useState } from "react";

function StarRatingComponentCard() {
  const [rating, setRating] = useState(0);

  const stars = [1, 2, 3, 4, 5];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Star Rating</h2>

      {stars.map((star) => (
        <span
          key={star}
          onClick={() => setRating(star)}
          style={{
            fontSize: "40px",
            cursor: "pointer",
            color: star <= rating ? "gold" : "gray",
          }}
        >
          ★
        </span>
      ))}

      <h3>Your Rating: {rating}</h3>
    </div>
  );
}

export default StarRatingComponentCard;