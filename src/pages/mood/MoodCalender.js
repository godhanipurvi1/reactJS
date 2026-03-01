import { useMood } from "../../context/MoodContext";

export default function MoodCalendar() {
  const { moods } = useMood();

  return (
    <div>
      <h2>Mood Calendar</h2>
      {moods.map((mood) => (
        <p key={mood.id}>
          {mood.date} : {mood.mood}
        </p>
      ))}
    </div>
  );
}