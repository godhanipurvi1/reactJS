import { useNavigate } from "react-router-dom";
import { useQuestionnaire } from "../../context/QuestionnaireContext";

export default function WakeUpTime() {
  const { saveAnswer } = useQuestionnaire();
  const navigate = useNavigate();

  return (
    <div>
      <h2>What time do you wake up?</h2>
      <input
        type="time"
        onChange={(e) => saveAnswer("wakeUpTime", e.target.value)}
      />
      <button onClick={() => navigate("/sleep-time")}>Next</button>
    </div>
  );
}