import { useHabits } from "../../context/HabitContext";
import { useMood } from "../../context/MoodContext";

export default function ReportOverview() {
  const { habits } = useHabits();
  const { moods } = useMood();

  return (
    <div>
      <h2>Report Overview</h2>
      <p>Total Habits: {habits.length}</p>
      <p>Total Mood Entries: {moods.length}</p>
    </div>
  );
}