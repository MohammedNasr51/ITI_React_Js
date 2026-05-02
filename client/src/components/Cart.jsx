import Cartitem from "./Cartitem";

export default function Cart({
  items,
  handleReset,
  handleDecrease,
  handleIncrease,
  handleDelete
}) {
  return (
    <div className="w-full px-8 text-2xl">
      {items.length > 0 ? items.map((itm) => (
        <Cartitem
          key={itm.id}
          item={itm}
          handleDecrease={handleDecrease}
          handleIncrease={handleIncrease}
          handleDelete={handleDelete}
        />
      )) : <div className="mt-3 w-full flex justify-center"><h1 className="text-2xl font-bold text-center">No Products</h1></div>}
      {items.length > 0 && <button
        className="px-6 py-4 mt-8 bg-blue-500 btn btn-lg hover:bg-blue-600 rounded-2xl text-white"
        onClick={handleReset}
      >
        Reset
      </button>}
    </div>
  );
}
