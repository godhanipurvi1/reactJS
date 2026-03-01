import { Link } from "react-router-dom";

export default function SignupPage() {
  return (
    <div>
      <h2>Signup</h2>
      <Link to="/dashboard">Create Account</Link>
    </div>
  );
}