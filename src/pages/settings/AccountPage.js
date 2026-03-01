import { useAuth } from "../../context/AuthContext";

export default function AccountPage() {
  const { user } = useAuth();

  return (
    <div>
      <h2>Account</h2>
      <p>Email: {user?.email}</p>
    </div>
  );
}