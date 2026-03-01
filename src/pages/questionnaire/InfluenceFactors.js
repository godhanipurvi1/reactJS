import { useNavigate } from "react-router-dom";
import { useQuestionnaire } from "../../context/QuestionnaireContext";

export default function InfluenceFactors() {
  const { saveAnswer } = useQuestionnaire();
  const navigate = useNavigate();

  return (
    <div>
      <h2>What influences you to become organized?</h2>
      <select onChange={(e) => saveAnswer("influence", e.target.value)}>
        <option>Social Motivation</option>
        <option>Work Overload</option>
        <option>Digital Distractions</option>
        <option>Lack of Time</option>
      </select>
      <button onClick={() => navigate("/goal-selection")}>Next</button>
    </div>
  );
}