export default function Home(props) {
  const {
    items,
    loading,
    categories,
    selectedCat,
    handleSelectedCat,
    handleAddTOCart,
    handleCurrentPage,
    currentPage,
    numOfPages,
  } = props;
  const pages = Array.from({ length: numOfPages }, (_, i) => i + 1);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-100">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-12 px-8 pt-6">
      <div className="col-span-4 border-r-2 pr-8 border-gray-500 flex flex-col items-center">
        <h2 className="text-left w-full text-2xl font-bold">categories</h2>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`w-full px-6 py-4 mt-8 text-black bg-blue-300 btn btn-lg hover:bg-blue-600 rounded-2xl hover:text-white ${cat.id == selectedCat && "bg-blue-600 text-white shadow-md"}`}
            onClick={() => handleSelectedCat(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>
      <div className="col-span-8 px-8">
        <h2 className="capitalize text-2xl font-bold mb-8">products</h2>
        {/* render products */}
        {items.length > 0 ? (
          items.map((item) => (
            <div
              key={item.id}
              className="text-2xl flex justify-between mx-auto items-center gap-4 list-row cursor-pointer bg-gray-900 mb-3 hover:bg-gray-800 rounded-box hover:shadow-md transition-all duration-300 p-4"
            >
              <h1>{item.name}</h1>
              <button
                className={`btn btn-ghost ${item.inCart && "bg-primary text-white"}`}
                onClick={() => handleAddTOCart(item.id)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                  />
                </svg>
              </button>
            </div>
          ))
        ) : (
          <div className="mt-3 w-full flex justify-center">
            <h1 className="text-2xl font-bold text-center">No Products</h1>
          </div>
        )}
        {numOfPages > 1 && (
          <div className="join mt-3">
            {pages.map((page) => (
              <button
                onClick={() => handleCurrentPage(page)}
                key={page}
                className={`join-item btn ${currentPage == page && "btn-active"}`}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
