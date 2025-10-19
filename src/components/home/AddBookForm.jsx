import { useActionState, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Loader from "../../utils/Loader";
import createBook from "../../services/createBook";
import { toast } from "react-toastify";
import cookie from "cookiejs";

function AddBookForm() {
  const [modal, setModal] = useState(false);
  const [state, formAction, isPending] = useActionState(createBookHandler, {});
  const token = cookie.get("token");

  const queryClient = useQueryClient();

  const { mutate: mutateSync, mutateAsync } = useMutation({
    mutationFn: (form) => createBook(form),
    onSuccess: () => {
      queryClient.invalidateQueries("books");
      toast.success("کتاب با موفقیت اضافه شد!", {
        position: "top-center",
        autoClose: 1500,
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

  async function createBookHandler(initialState, formData) {
    const form = Object.fromEntries(formData.entries());

    try {
      const res = await mutateAsync(form);
      setModal(false);
      return { success: "ویرایش با موفقیت انجام شد", res };
    } catch (error) {
      setModal(false);
      return { error: "خطایی رخ داده است، دوباره تلاش کنید" };
    }
  }
  const clickHandler = () => {
    if (token) {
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

  return (
    <div>
      <button
        onClick={clickHandler}
        className="py-2.5 px-4 text-lg border-none bg-(--primary-purple) text-white cursor-pointer rounded-xl font-[300]"
      >
        افزودن کتاب
      </button>
      {modal && (
        <div className="fixed top-0 left-0 w-full h-full bg-[#0000009a] flex items-center justify-center z-50">
          <div className="max-w-[500px] max-sm:w-[90%] p-8 mx-auto bg-white dark:bg-gray-700 rounded-2xl text-[16px] shadow-sm shadow-gray-500 flex flex-col gap-5 text-right">
            <h3 className="text-2xl text-center font-bold">افزودن کتاب جدید</h3>
            <form action={formAction}>
              {isPending ? (
                <div className="w-[400px] flex items-center justify-center py-8">
                  <Loader />
                </div>
              ) : (
                <div className="flex flex-col gap-3.5 [&_input,textarea]:p-3 [&_input,textarea]:border-1 [&_input,textarea]:border-solid [&_input,textarea]:border-[#d1d5db] [&_input,textarea]:rounded-[6px] [&_input,textarea]:bg-[#fafbfc] [&_input,textarea]:dark:bg-gray-600 [&_input,textarea]:dark:border-gray-600 [&_input,textarea]:dark:text-white [&_input,textarea]:transition-all [&_input,textarea]:duration-250 [&_input,textarea]:text-(--text-color) [&_input,textarea]:focus:border-(--primary-purple) [&_input,textarea]:focus:outline-none [&_label]:text-sm [&_label]:text-(#--text-color-) [&_label]:font-[500]">
                  <label htmlFor="title">نام کتاب</label>
                  <input required id="title" type="text" name="title" />
                  <label htmlFor="author">نام نویسنده</label>
                  <input required id="author" type="text" name="author" />
                  <label htmlFor="summary">خلاصه کتاب</label>
                  <textarea required rows={6} id="summary" name="summary" />
                  <div className="flex gap-3">
                    <div>
                      <label htmlFor="price">قیمت (تومان)</label>
                      <input
                        className="w-full"
                        required
                        id="price"
                        type="number"
                        min={1}
                        name="price"
                      />
                    </div>
                    <div>
                      <label htmlFor="quantity">تعداد</label>
                      <input
                        className="w-full"
                        required
                        id="quantity"
                        type="number"
                        min={1}
                        name="quantity"
                      />
                    </div>
                  </div>
                </div>
              )}
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={isPending}
                  className="py-2.5 mt-6 bg-(--primary-purple) text-white border-none rounded-lg font-[600] w-[50%] cursor-pointer transition-all duration-200 disabled:cursor-not-allowed"
                >
                  افزودن کتاب
                </button>
                <button
                  disabled={isPending}
                  className="py-2.5 mt-6 bg-gray-400 text-white border-none rounded-lg font-[600] w-[50%] cursor-pointer transition-all duration-200 disabled:cursor-not-allowed"
                  onClick={() => setModal(false)}
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddBookForm;
