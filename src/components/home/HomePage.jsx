import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getBooks } from "../../services/getBooks";
// import { TbLogin } from "react-icons/tb";
// import { TbLogout } from "react-icons/tb";
// import { FiSearch } from "react-icons/fi";
import Loader from "../../utils/Loader";
import cookie from "cookiejs";
import Actions from "./Actions";
import Pagination from "./Pagination";
import AddBookForm from "./AddBookForm";
import { toast, ToastContainer } from "react-toastify";
import { MdOutlineDarkMode } from "react-icons/md";
import { MdOutlineLightMode } from "react-icons/md";
import Header from "../header/Header";
import { IoClose } from "react-icons/io5";

function HomePage() {
  const [page, setPage] = useState(1);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [isDark, setIsDark] = useState(false);
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const token = cookie.get("token");

  const navigate = useNavigate();

  const { data, isPending, error } = useQuery({
    queryKey: ["books", page],
    queryFn: () => getBooks(page),
  });

  const logoutHandler = () => {
    cookie.remove("token");
    navigate("/login");
  };

  const searchHandler = () => {
    if (!search) return;
    const newData = data?.data.filter((book) => book.title.includes(search));
    if (newData.length < 1) {
      toast.error("کتاب مورد نظر پیدا نشد", {
        position: "top-center",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
        className: "text-[16px] font-bold",
        closeButton: false,
      });
    }
    setFilteredData(newData);
  };

  useEffect(() => {
    if (!search) setFilteredData([]);
  }, [search]);

  const darkModeHandler = () => {
    const newMode = !isDark;
    setIsDark(newMode);
    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };
  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  return (
    <div className="relative px-2">
      <div className="flex flex-col items-center ">
        {/* Hamburger menu section */}
        {isOpenMenu && (
          <div className="w-[50%] absolute top-0 left-0 h-screen bg-neutral-700 dark:bg-neutral-800 z-10 text-white ">
            <div className="flex p-3 items-center justify-between">
              <IoClose
                className="text-4xl cursor-pointer"
                onClick={() => setIsOpenMenu(false)}
              />
              <div
                className="flex items-center justify-around gap-2  w-20 h-10 px-1 cursor-pointer bg-gray-300 dark:bg-gray-500  rounded-full text-gray-500 dark:text-gray-300 text-[28px] transition-all duration-300 "
                onClick={darkModeHandler}
              >
                <MdOutlineDarkMode
                  className={isDark && "bg-gray-700 rounded-full"}
                />
                <MdOutlineLightMode
                  className={!isDark && "bg-white rounded-full"}
                />
              </div>
            </div>
            <div className="mt-5 mr-3">
              {token ? (
                <Link
                  to="/login"
                  onClick={() => cookie.remove("token")}
                  className="text-(--error-red)"
                >
                  خروج از حساب کاربری
                </Link>
              ) : (
                <Link to="/login" className="text-(--primary-purple)">
                  ورود به حساب کاربری
                </Link>
              )}
            </div>
          </div>
        )}
        <Header
          data={{
            token,
            search,
            isDark,
            isOpenMenu,
            setIsOpenMenu,
            setSearch,
            darkModeHandler,
            searchHandler,
            logoutHandler,
          }}
        />
        <div className="w-full font-bold p-4 text-2xl my-2 flex justify-between items-center gap-2">
          <p className="max-sm:text-lg">مدیریت کتاب ها</p>
          <AddBookForm />
        </div>
        <div className="w-full flex items-center justify-center">
          {isPending ? (
            <div className="py-8 flex items-center justify-center">
              <Loader />
            </div>
          ) : (
            <div className="max-sm:overflow-x-scroll w-full rounded-2xl overflow-hidden">
              <table className="w-full border-collapse bg-[#efefef] dark:bg-gray-700 shadow-lg shadow-gray-200 dark:shadow-none">
                <thead className="[&_th]:text-right [&_th]:font-[300] [&_th]:p-3 [&_th]:bg-[#d7d7d7] [&_th]:dark:bg-gray-600 [&_th]:text-lg">
                  <tr>
                    <th>نام کتاب</th>
                    <th>نویسنده</th>
                    <th>موجودی</th>
                    <th>قیمت</th>
                    <th>خلاصه کتاب</th>
                    <th>عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y-1 divide-gray-300 dark:divide-gray-600">
                  {(filteredData.length > 0 ? filteredData : data?.data).map(
                    (book) => {
                      return (
                        <tr className="[&_td]:p-3.5" key={book.id}>
                          <td>{book.title}</td>
                          <td>{book.author}</td>
                          <td>{book.quantity}</td>
                          <td>{book.price}</td>
                          <td>{book.summary}</td>
                          <td>
                            <Actions book={book} />
                          </td>
                        </tr>
                      );
                    }
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <Pagination page={page} setPage={setPage} data={data} />
        <ToastContainer />
      </div>
    </div>
  );
}

export default HomePage;
