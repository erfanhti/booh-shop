import { useActionState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import api from "../../configs/api";

function SignUp() {
  const [state, formAction, isPending] = useActionState(signUpHandler, {});
  const navigate = useNavigate();

  async function signUpHandler(initialState, formData) {
    const form = Object.fromEntries(formData.entries());
    let error = {};

    if (form.password !== form.rePassword)
      error.password = "رمز عبور مطابقت ندارد";

    if (!form.username) error.username = "نام کاربری را وارد کنید";
    if (!form.password) error.password = "رمز عبور را وارد کنید";

    if (Object.keys(error).length) return error;

    try {
      await api.post("auth/register", {
        username: form.username,
        password: form.password,
      });
      return { success: "ثبت نام با موفقیت انجام شد" };
    } catch (error) {
      return { registerError: error.response?.data?.message || error.message };
    }
  }

  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => {
        navigate("/login");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [state.success]);

  return (
    <div className="relative p-10 w-lg max-sm:w-[95%] max-sm:px-5 max-sm:rounded-2xl my-[60px] mx-auto bg-white dark:bg-gray-700 rounded-4xl  box-border shadow-xl">
      {/* <div classNameName={styles.logo}></div> */}

      <h2 className="font-medium text-2xl leading-[38px] my-6 text-center">
        ثبت نام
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
        <input
          required
          type="password"
          placeholder="تکرار رمز عبور"
          name="rePassword"
          className="h-12 bg-gray-100 dark:bg-gray-400 rounded-2xl border-none text-[16px] py-0 px-4 text-right outline-none"
        />
        {state.password && (
          <div className="text-(--error-red) mt-1 text-center">
            {state.password}
          </div>
        )}
        {state.success && (
          <div className="text-(--success-green) mt-1 text-center">
            {state.success}
          </div>
        )}
        {state.registerError && (
          <div className="text-(--error-red) mt-1 text-center">
            {state.registerError === "User already exists" &&
              "این نام کاربری قبلا ثبت شده است"}
          </div>
        )}

        <button
          disabled={!!isPending}
          type="submit"
          className="h-12 bg-(--primary-purple) hover:bg-[#7a3eea] text-white border-none rounded-2xl font-medium text-[20px] mt-2 cursor-pointer transition duration-250 ease-in disabled:bg-[#b6a5d4] disabled:hover:cursor-wait"
        >
          {isPending ? "ارسال اطلاعات" : "ثبت نام"}
        </button>
        <Link
          to="/login"
          className="w-fit mx-auto text-sky-600 mt-4 no-underline"
        >
          حساب کاربری دارید؟ وارد شوید
        </Link>
      </form>
    </div>
  );
}

export default SignUp;
