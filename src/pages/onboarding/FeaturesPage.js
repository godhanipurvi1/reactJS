import { useNavigate } from "react-router-dom";

export default function FeaturesPage() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>Explore Features</h2>
      <button onClick={() => navigate("/unlock")}>Next</button>
    </div>
  );
}