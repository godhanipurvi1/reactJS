import { useNavigate } from "react-router-dom";

export default function MoodSuccess() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Mood Saved Successfully 🎉</h2>
      <button onClick={() => navigate("/home")}>Go Home</button>
    </div>
  );
}