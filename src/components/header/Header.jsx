import { FiSearch } from "react-icons/fi";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import { TbLogin, TbLogout } from "react-icons/tb";
import { useNavigate } from "react-router";
import { HiMenu } from "react-icons/hi";
import { useState } from "react";

function Header({
  data: {
    token,
    search,
    isDark,
    setSearch,
    darkModeHandler,
    searchHandler,
    isOpenMenu,
    setIsOpenMenu,
    logoutHandler,
  },
}) {
  const navigate = useNavigate();

  return (
    <div className="w-full h-20 rounded-3xl mt-2 bg-white dark:bg-gray-700 py-3 px-6 shadow-lg shadow-gray-200 dark:shadow-none flex items-center justify-between max-sm:gap-2">
      <div className="bg-[#f2f2f2] dark:bg-gray-600 max-sm:w-[80%] flex items-center justify-between px-4 rounded-2xl">
        <input
          type="text"
          placeholder="جستجو در نام کتاب ها ..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-86 max-sm:w-[75%] h-14 border-none rounded-2xl text-lg bg-[#f2f2f2] dark:bg-gray-600 outline-none"
        />
        <FiSearch
          fontSize={32}
          onClick={searchHandler}
          className="cursor-pointer text-(--primary-purple) transition-all duration-200 ease-in hover:scale-[1.1]"
        />
      </div>
      <div className="sm:hidden">
        <HiMenu
          className="text-4xl cursor-pointer text-gray-500 dark:text-gray-300"
          onClick={() => setIsOpenMenu(!isOpenMenu)}
        />
      </div>

      <div className="flex items-center gap-6 max-sm:hidden">
        {/* Dark mode section */}
        <div
          className="flex items-center justify-around gap-2  w-20 h-10 px-1 cursor-pointer bg-gray-300 dark:bg-gray-500  rounded-full text-gray-500 dark:text-gray-300 text-[28px] transition-all duration-300 "
          onClick={darkModeHandler}
        >
          <MdOutlineDarkMode className={isDark && "bg-gray-700 rounded-full"} />
          <MdOutlineLightMode className={!isDark && "bg-white rounded-full"} />
        </div>
        {token ? (
          <div className="flex items-center gap-8 ">
            <div className="flex items-center gap-1.5 text-lg text-(--error-red) cursor-pointer">
              <span onClick={logoutHandler}>خروج</span>
              <TbLogout />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-lg text-(--primary-purple) cursor-pointer">
            <span onClick={() => navigate("/login")}>ورود</span>
            <TbLogin />
          </div>
        )}
      </div>
    </div>
  );
}

export default Header;
