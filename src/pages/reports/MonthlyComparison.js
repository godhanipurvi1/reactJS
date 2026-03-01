import { useQuestionnaire } from "../../context/QuestionnaireContext";

export default function FocusCompletion() {
  const { answers } = useQuestionnaire();

  return (
    <div>
      <h2>Focus Report</h2>
      <p>Focus Difficulty: {answers.focusDifficulty || "Not Provided"}</p>
      <p>Procrastination: {answers.procrastination || "Not Provided"}</p>
    </div>
  );
}