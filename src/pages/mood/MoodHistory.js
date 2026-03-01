import { useMood } from "../../context/MoodContext";

export default function MoodHistory() {
  const { moods } = useMood();

  return (
    <div>
      <h2>Mood History</h2>
      {moods.length === 0 ? (
        <p>No moods recorded yet.</p>
      ) : (
        moods.map((mood) => (
          <div key={mood.id}>
            <strong>{mood.date}</strong> - {mood.mood}
          </div>
        ))
      )}
    </div>
  );
}