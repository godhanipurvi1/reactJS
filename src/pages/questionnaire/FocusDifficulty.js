import { useNavigate } from "react-router-dom";
import { useQuestionnaire } from "../../context/QuestionnaireContext";

export default function FocusDifficulty() {
  const { saveAnswer } = useQuestionnaire();
  const navigate = useNavigate();

  return (
    <div>
      <h2>Do you find it hard to focus?</h2>
      <button onClick={() => { saveAnswer("focusDifficulty", "Frequently"); navigate("/influence"); }}>Frequently</button>
      <button onClick={() => { saveAnswer("focusDifficulty", "Occasionally"); navigate("/influence"); }}>Occasionally</button>
      <button onClick={() => { saveAnswer("focusDifficulty", "Rarely"); navigate("/influence"); }}>Rarely</button>
      <button onClick={() => { saveAnswer("focusDifficulty", "Never"); navigate("/influence"); }}>Never</button>
    </div>
  );
}