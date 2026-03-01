import { useNavigate } from "react-router-dom";

export default function MoodSelection() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Select Mood</h2>
      <button onClick={() => navigate("/mood-today")}>
        Track Today's Mood
      </button>
      <button onClick={() => navigate("/mood-history")}>
        View History
      </button>
    </div>
  );
}