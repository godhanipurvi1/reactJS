import { useParams } from "react-router-dom";
import { useHabits } from "../../context/HabitContext";

export default function HabitDetails() {
  const { id } = useParams();
  const { habits, toggleComplete } = useHabits();

  const habit = habits.find((h) => h.id === Number(id));
  const today = new Date().toISOString().split("T")[0];

  if (!habit) return <h2>Habit Not Found</h2>;

  return (
    <div>
      <h2>{habit.name}</h2>
      <button onClick={() => toggleComplete(habit.id, today)}>
        {habit.completed.includes(today) ? "Mark Incomplete" : "Mark Complete"}
      </button>
    </div>
  );
}