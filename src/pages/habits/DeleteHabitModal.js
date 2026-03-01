export default function DeleteHabitModal({ onConfirm, onCancel }) {
  return (
    <div>
      <h3>Are you sure?</h3>
      <button onClick={onConfirm}>Yes</button>
      <button onClick={onCancel}>Cancel</button>
    </div>
  );
}