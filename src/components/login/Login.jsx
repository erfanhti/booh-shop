import { useActionState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import api from "../../configs/api";
import cookie from "cookiejs";
import { TbLogin } from "react-icons/tb";

function Login() {
  const [state, formAction, isPending] = useActionState(loginHandler, {});
  const navigate = useNavigate();

  async function loginHandler(initialState, formData) {
    const form = Object.fromEntries(formData.entries());

    try {
      const response = await api.post("auth/login", form);
      cookie.set("token", response.token, 1);
      return { token: response.token, success: "ورود با موفقیت انجام شد" };
    } catch (error) {
      return { loginError: error.response?.data?.message || error.message };
    }
  }

  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => {
        navigate("/");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [state.token]);

  return (
    <div className="p-10 w-lg max-sm:w-[95%] max-sm:px-5 max-sm:rounded-2xl my-[60px] mx-auto bg-white dark:bg-gray-700 rounded-4xl  box-border shadow-xl">
      <div className="text-center content-center text-5xl flex justify-center ">
        <TbLogin />
      </div>
      <h2 className="font-medium text-2xl leading-[38px] my-6 text-center">
        ورود به حساب کاربری
      </h2>
      <form action={formAction} className="flex flex-col gap-4.5">
        <input
          required
          type="text"
          placeholder="نام کاربری"
          name="username"
          className="h-12 bg-gray-100 dark:bg-gray-400 rounded-2xl border-none text-[16px] py-0 px-4 text-right outline-none"
        />
        <input
          required
          type="password"
          placeholder="رمز عبور"
          name="password"
          className="h-12 bg-gray-100 dark:bg-gray-400 rounded-2xl border-none text-[16px] py-0 px-4 text-right outline-none"
        />
        {state?.loginError === "Invalid credentials" && (
          <span className="text-(--error-red) mt-1 text-center">
            نام کاربری یا کلمه عبور اشتباه است !
          </span>
        )}
        {state?.success && (
          <span className="text-(--success-green) mt-1 text-center">
            {state.success}
          </span>
        )}
        <button
          disabled={!!isPending}
          type="submit"
          className="h-12 bg-(--primary-purple) hover:bg-[#7a3eea] text-white border-none rounded-2xl font-medium text-[20px] mt-2 cursor-pointer transition duration-250 ease-in disabled:bg-[#b6a5d4] disabled:hover:cursor-wait"
        >
          ورود
        </button>
        <Link
          to="/register"
          className="w-fit mx-auto text-sky-600 mt-4 no-underline"
        >
          حساب کاربری ندارید؟ ثبت نام
        </Link>
      </form>
    </div>
  );
}

export default Login;
