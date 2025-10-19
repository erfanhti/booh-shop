import { useActionState } from "react";
import updateBook from "../../services/updateBook";
import Loader from "../../utils/Loader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

function EditBookForm({ book, cancelHandler }) {
  const [state, formAction, isPending] = useActionState(editHandler, {});
  const queryClient = useQueryClient();

  const { mutate: mutateSync, mutateAsync } = useMutation({
    mutationFn: ({ bookID, form }) => updateBook(bookID, form),
    onSuccess: () => {
      queryClient.invalidateQueries("books");
      toast.success("کتاب با موفقیت ویرایش شد!", {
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

  async function editHandler(initialState, formData) {
    const form = Object.fromEntries(formData.entries());
    const bookID = book.id;
    try {
      const res = await mutateAsync({ bookID, form });
      await cancelHandler();
      return { success: "ویرایش با موفقیت انجام شد", res };
    } catch (error) {
      cancelHandler();
      return { error: "خطایی رخ داده است، دوباره تلاش کنید" };
    }
  }

  return (
    <div className="max-w-[500px] max-sm:w-[90%] p-8 mx-auto bg-white dark:bg-gray-700 rounded-2xl text-[16px] shadow-sm shadow-gray-500 flex flex-col gap-5 text-right">
      <h3 className="text-2xl text-center font-bold">ویرایش اطلاعات کتاب</h3>
      <form action={formAction}>
        {isPending ? (
          <div className="w-[400px] flex items-center justify-center py-8">
            <Loader />
          </div>
        ) : (
          <div className="flex flex-col gap-3.5 [&_input,textarea]:p-3 [&_input,textarea]:border-1 [&_input,textarea]:border-solid [&_input,textarea]:border-[#d1d5db] [&_input,textarea]:rounded-[6px] [&_input,textarea]:bg-[#fafbfc] [&_input,textarea]:dark:bg-gray-600 [&_input,textarea]:dark:border-gray-600 [&_input,textarea]:dark:text-white [&_input,textarea]:transition-all [&_input,textarea]:duration-250 [&_input,textarea]:text-(--text-color) [&_input,textarea]:focus:border-(--primary-purple) [&_input,textarea]:focus:outline-none [&_label]:text-sm [&_label]:text-(#--text-color-) [&_label]:font-[500]">
            <label htmlFor="title">نام کتاب</label>
            <input
              required
              id="title"
              type="text"
              name="title"
              defaultValue={book.title}
            />
            <label htmlFor="author">نام نویسنده</label>
            <input
              required
              id="author"
              type="text"
              name="author"
              defaultValue={book.author}
            />
            <label htmlFor="summary">خلاصه کتاب</label>
            <textarea
              required
              rows={6}
              id="summary"
              name="summary"
              defaultValue={book.summary}
            />
            <div className="flex gap-3 justify-between">
              <div>
                <label htmlFor="price">قیمت (تومان)</label>
                <input
                  required
                  id="price"
                  type="number"
                  min={1}
                  name="price"
                  defaultValue={book.price}
                  className="w-full"
                />
              </div>
              <div>
                <label htmlFor="quantity">تعداد</label>
                <input
                  required
                  id="quantity"
                  type="number"
                  min={1}
                  name="quantity"
                  defaultValue={book.quantity}
                  className="w-full "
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
            اعمال تغییرات
          </button>
          <button
            disabled={isPending}
            className="py-2.5 mt-6 bg-gray-400 text-white border-none rounded-lg font-[600] w-[50%] cursor-pointer transition-all duration-200 disabled:cursor-not-allowed"
            onClick={() => cancelHandler()}
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditBookForm;
