import { useNavigate } from "react-router-dom";
import { useQuestionnaire } from "../../context/QuestionnaireContext";

export default function SleepTime() {
  const { saveAnswer } = useQuestionnaire();
  const navigate = useNavigate();

  return (
    <div>
      <h2>What time do you sleep?</h2>
      <input
        type="time"
        onChange={(e) => saveAnswer("sleepTime", e.target.value)}
      />
      <button onClick={() => navigate("/procrastination")}>Next</button>
    </div>
  );
}