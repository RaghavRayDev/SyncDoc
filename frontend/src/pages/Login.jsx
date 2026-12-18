import AuthForm from "../components/AuthForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const fields = [
  { label: "Email", name: "email", type: "email" },
  { label: "Password", name: "password", type: "password", minLength: 6 },
];

export default function Login() {
  const { login } = useAuth();
  return <AuthForm title="Login" fields={fields} onSubmit={login} footer={{ text: "Account nahi hai?", to: "/signup", link: "Sign up" }} />;
}
