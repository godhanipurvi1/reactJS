import { useParams } from "react-router-dom";
import { useHabits } from "../../context/HabitContext";

export default function HabitStats() {
  const { id } = useParams();
  const { habits } = useHabits();

  const habit = habits.find((h) => h.id === Number(id));

  if (!habit) return <h2>No Stats</h2>;

  return (
    <div>
      <h2>{habit.name} Stats</h2>
      <p>Total Completed Days: {habit.completed.length}</p>
    </div>
  );
}