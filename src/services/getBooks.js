import api from "../configs/api";

const getBooks = async (page) => {
  try {
    const response = await api.get(`book?page=${page}`);
    return response;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export { getBooks };
