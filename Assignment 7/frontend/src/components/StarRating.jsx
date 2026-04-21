import { Star } from "lucide-react";

function StarRating({ rating, setRating, readOnly = false }) {
  return (
    <div style={{ display: 'flex', gap: '0.25rem' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={24}
          style={{ 
            cursor: readOnly ? 'default' : 'pointer',
            transition: 'all 0.2s ease'
          }}
          fill={star <= rating ? "gold" : "transparent"}
          color={star <= rating ? "gold" : "var(--text-muted)"}
          onClick={() => !readOnly && setRating(star)}
        />
      ))}
    </div>
  );
}

export default StarRating;
