import { useNavigate } from "react-router-dom";

export default function IntroPage() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>Welcome to Habitify</h2>
      <button onClick={() => navigate("/features")}>Next</button>
    </div>
  );
}