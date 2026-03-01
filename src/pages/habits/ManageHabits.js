import { useHabits } from "../../context/HabitContext";
import { useNavigate } from "react-router-dom";

export default function ManageHabits() {
  const { habits, deleteHabit } = useHabits();
  const navigate = useNavigate();

  return (
    <div>
      <h2>Manage Habits</h2>
      <button onClick={() => navigate("/create-habit")}>+ Add Habit</button>

      {habits.map((habit) => (
        <div key={habit.id}>
          <span>{habit.name}</span>
          <button onClick={() => navigate(`/edit-habit/${habit.id}`)}>Edit</button>
          <button onClick={() => deleteHabit(habit.id)}>Delete</button>
          <button onClick={() => navigate(`/habit-details/${habit.id}`)}>
            View
          </button>
        </div>
      ))}
    </div>
  );
}