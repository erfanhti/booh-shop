import cookie from "cookiejs";

const createBook = async (data) => {
  const token = cookie.get("token");
  await fetch(`http://localhost:3000/book`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export default createBook;
