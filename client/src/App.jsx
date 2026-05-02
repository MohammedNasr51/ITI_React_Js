import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
// import Game from "./components/Game";
import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import Aboute from "./pages/Aboute";
import General from "./components/General";
import Ourvision from "./components/Ourvision";
import axiosInstance from "./api/axios";
import Admin from "./pages/Admin";
import AddItemForm from "./pages/AddItemForm";

function App() {
  const [items, setItems] = useState([]);
  const [selectedCat, setSelectedCat] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const categories = [
    { id: 0, name: "All" },
    { id: 1, name: "Phones" },
    { id: 2, name: "Laptops" },
    { id: 3, name: "Tablets" },
  ];

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get("/products");
        setItems(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);
  function handleIncrease(item) {
    //~clone and edit
    const newItems = items.map((itm) => {
      if (itm.id === item.id) {
        return { ...itm, count: itm.count + 1 };
      }
      return itm;
    });
    //~set state
    setItems(newItems);
  }
  function handleDecrease(item) {
    //~clone and edit
    const newItems = items.map((itm) => {
      if (itm.id === item.id) {
        if (itm.count === 0) return itm;
        return { ...itm, count: itm.count - 1 };
      }
      return itm;
    });
    //~set state
    setItems(newItems);
  }
  function handleReset() {
    //~clone and edit
    const newItems = items.map((itm) => ({ ...itm, count: 0 }));
    //~set state
    setItems(newItems);
  }
  function handleDelete(item) {
    //~clone and edit
    const newItems = items.map((itm) => {
      if (itm.id == item.id) {
        return { ...itm, inCart: false, count: 0 };
      }
      return itm;
    });
    //~set state
    setItems(newItems);
  }
  const handleAddTOCart = (id) => {
    //~clone and edit
    const newItems = items.map((itm) => {
      if (itm.id == id) {
        return {
          ...itm,
          count: !itm.inCart ? itm.count + 1 : 0,
          inCart: !itm.inCart,
        };
      }
      return itm;
    });
    setItems(newItems);
  };
  //^categories
  function handleSelectedCat(catId) {
    setSelectedCat(catId);
    setCurrentPage(1);
  }
  function handleSearchQuery(query) {
    setSearchQuery(query);
  }
  //^pages
  const handleCurrentPage = (page) => setCurrentPage(page);

  const cartItems = items.filter((itm) => itm.inCart);
  const searchFilteredItems =
    searchQuery == ""
      ? items
      : items.filter((itm) => itm.name.includes(searchQuery));
  const filteredItems =
    selectedCat !== 0
      ? searchFilteredItems.filter((itm) => itm.categoryId == selectedCat)
      : searchFilteredItems;
  const numOfItems = filteredItems.length;
  const pageSize = 4;
  const numOfPages = Math.ceil(numOfItems / pageSize);
  const startIndex = pageSize * (currentPage - 1);
  const endIndex = startIndex + pageSize;
  const paginatedItems = filteredItems.slice(startIndex, endIndex);
  return (
    <>
      <Navbar
        numOfCartItems={items.reduce((acc, itm) => acc + itm.count, 0)}
        handleSearchQuery={handleSearchQuery}
        isAdmin
      />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              items={paginatedItems}
              categories={categories}
              selectedCat={selectedCat}
              handleSelectedCat={handleSelectedCat}
              handleAddTOCart={handleAddTOCart}
              currentPage={currentPage}
              handleCurrentPage={handleCurrentPage}
              numOfPages={numOfPages}
              loading={loading}
            />
          }
        />
        <Route path="about" element={<Aboute />}>
          <Route path="general" element={<General />} />
          <Route path="ourVision" element={<Ourvision />} />
        </Route>
        <Route
          path="/cart"
          element={
            <Cart
              items={cartItems}
              handleReset={handleReset}
              handleDecrease={handleDecrease}
              handleIncrease={handleIncrease}
              handleDelete={handleDelete}
            />
          }
        />
        <Route path="/admin" element={<Admin items={items} categories={categories} />} />
        <Route path="/admin/product-new" element={<AddItemForm categories={categories.filter(cat=> cat.id !== 0)} />} />
      </Routes>
      {/* <Game/> */}
    </>
  );
}

export default App;
