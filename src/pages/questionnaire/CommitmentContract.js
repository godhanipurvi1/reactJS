import { useQuestionnaire } from "../../context/QuestionnaireContext";

export default function CommitmentContract() {
  const { answers } = useQuestionnaire();

  return (
    <div>
      <h2>Commitment Contract</h2>
      <p>I commit to improving my habits.</p>

      <pre>{JSON.stringify(answers, null, 2)}</pre>

      <button>Finish</button>
    </div>
  );
}