import cookie from "cookiejs";

const deleteBook = async (bookId) => {
  const token = cookie.get("token");
  await fetch(`http://localhost:3000/book/${bookId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export { deleteBook };
