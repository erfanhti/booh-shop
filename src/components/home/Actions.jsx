import { RiDeleteBin7Line } from "react-icons/ri";
import { FiEdit } from "react-icons/fi";
import { deleteBook } from "../../services/deleteBook";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import EditBookForm from "./EditBookForm";
import { toast } from "react-toastify";
import cookie from "cookiejs";

function Actions({ book }) {
  const [modal, setModal] = useState(false);
  const [click, setClick] = useState("");
  const queryClient = useQueryClient();
  const token = cookie.get("token");

  const { mutate: mutateSync, mutateAsync } = useMutation({
    mutationFn: (bookId) => deleteBook(bookId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["books"] });
      toast.success("کتاب با موفقیت حذف شد!", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
        className: "text-[16px] font-bold",
        closeButton: false,
      });
    },
  });

  const clickHandler = (event) => {
    if (token) {
      const clickValue = event.currentTarget.id.toLocaleString();
      setClick(clickValue);
      setModal(true);
    } else {
      toast.error("لطفا ابتدا وارد شوید !", {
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
  };

  const confirmHandler = async () => {
    await mutateAsync(book.id); // حذف کتاب
    setModal(false);
    setClick("");
  };

  const cancelHandler = () => {
    setModal(false); // بستن پاپ‌آپ
    setClick("");
  };

  return (
    <div className="flex items-center gap-4 text-[20px] cursor-pointer first:w-fit last:w-fit">
      <span id="edit" onClick={clickHandler}>
        <FiEdit color="var(--success-green)" />
      </span>
      <span id="delete" onClick={clickHandler}>
        <RiDeleteBin7Line color="var(--error-red)" />
      </span>
      {modal && click === "delete" && (
        <div className="fixed px-8 mx-auto top-0 left-0 w-full h-full bg-[#0000009a] flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-700 dark:shadow-none p-5 rounded-2xl shadow-xs shadow-gray-200 text-center">
            <p className="mb-5">
              آیا مطمئن هستید که می‌خواهید کتاب {book.title} را حذف کنید؟
            </p>
            <button
              onClick={confirmHandler}
              className="py-2 px-4 w-24 border-none rounded-lg cursor-pointer mx-2 text-white bg-(--error-red)"
            >
              حذف
            </button>
            <button
              onClick={cancelHandler}
              className="py-2 px-4 w-24 border-none rounded-lg cursor-pointer mx-2 text-white bg-gray-400"
            >
              لغو
            </button>
          </div>
        </div>
      )}
      {modal && click === "edit" && (
        <div className="fixed top-0 left-0 w-full h-full bg-[#0000009a] flex items-center justify-center z-50">
          <div>
            <EditBookForm book={book} cancelHandler={cancelHandler} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Actions;
