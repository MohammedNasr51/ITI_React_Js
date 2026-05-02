import { NavLink } from "react-router";

export default function Navbar({ numOfCartItems, handleSearchQuery ,isAdmin}) {
  return (
    <div className="border-b border-gray-400 p-2 m-2">
      <ul className="grid grid-cols-8 gap-7 p-4">
        <NavLink to={"/"} className={({ isActive }) => (isActive ? "btn col-span-1 btn-active" : "btn col-span-1 btn-ghost")}>
          <li>Home</li>
        </NavLink>
        {isAdmin && <NavLink to={"/admin"} className={({ isActive }) => (isActive ? "btn col-span-1 btn-active" : "btn col-span-1 btn-ghost")}>
          <li>Admin</li>
        </NavLink>}
        <li className="col-span-4">
          <input
            type="text"
            placeholder="Search..."
            className="input input-bordered input-primary w-full active:ring-2 active:ring-primary"
            onChange={(e) => handleSearchQuery(e.target.value)}
          />
        </li>
        <NavLink
          to={"/about"}
          className={({ isActive }) => (isActive ? "btn col-span-1 btn-active" : "btn col-span-1 btn-ghost")}
        >
          <li>about</li>
        </NavLink>

        <NavLink
          to={"/cart"}
          className={({ isActive }) => (isActive ? "btn col-span-1 btn-active" : "btn col-span-1 btn-ghost")}
        >
          <li className="flex items-center gap-2 relative">
            <span className="bg-yellow-500 rounded-full size-4 text-white font-bold text-xs flex items-center justify-center absolute bottom-0 -right-2">
              {numOfCartItems}
            </span>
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
          </li>
        </NavLink>
      </ul>
    </div>
  );
}
