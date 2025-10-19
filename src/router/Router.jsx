import { Routes, Route } from "react-router";
import SignUp from "../components/signUp/Signup";
import Login from "../components/login/Login";
import HomePage from "../components/home/HomePage";
import cookie from "cookiejs";

function Router() {
  // const [token, setToken] = useState(cookie.get("token") || null);
  const token = cookie.get("token") || null;

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={!!token ? <HomePage /> : <Login />} />
      <Route path="/register" element={token ? <HomePage /> : <SignUp />} />
      <Route path="*" element={<div>Not Found 404</div>} />
    </Routes>
  );
}

export default Router;
