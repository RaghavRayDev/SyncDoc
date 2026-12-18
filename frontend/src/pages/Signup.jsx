import AuthForm from "../components/AuthForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const fields = [
  { label: "Name", name: "name", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Password", name: "password", type: "password", minLength: 6 },
];

export default function Signup() {
  const { signup } = useAuth();
  return <AuthForm title="Sign up" fields={fields} onSubmit={signup} footer={{ text: "Account hai?", to: "/login", link: "Login" }} />;
}
