function Pagination({ page, setPage, data }) {
  const getPages = () => {
    const pages = [];
    for (let i = 1; i <= data?.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };
  const pages = getPages();

  return (
    <div className="mt-6 flex gap-2 items-center text-[16px] max-sm:mb-4">
      <button
        disabled={page === 1}
        onClick={() => setPage((page) => page - 1)}
        className="w-20 py-2 px-4 mx-2 border-none rounded-lg bg-(--primary-purple) text-white cursor-pointer disabled:bg-[#cccccc] dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
      >
        قبلی
      </button>
      {pages?.map((item) => (
        <span
          key={item}
          className={
            item === page
              ? "bg-(--primary-purple) text-white py-2 px-3 rounded-lg font-bold"
              : "cursor-pointer py-2 px-4"
          }
          onClick={() => setPage(item)}
        >
          {item}
        </span>
      ))}

      <button
        disabled={data?.totalPages === page}
        onClick={() => setPage((page) => page + 1)}
        className="w-20 py-2 px-4 mx-2 border-none rounded-lg bg-(--primary-purple) text-white cursor-pointer disabled:bg-[#cccccc] dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
      >
        بعدی
      </button>
    </div>
  );
}

export default Pagination;
