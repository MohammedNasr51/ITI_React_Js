import { NavLink, Outlet } from "react-router";

export default function Aboute() {
  return (
    <div className="px-3 flex gap-5 ">
      <aside className="bg-stone-600 h-full px-2 py-3 flex flex-col gap-2">
        <ul>
          <li>
            <NavLink
              to={"general"}
              className={({ isActive }) => (isActive ? "btn" : "")}
            >
              general
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"ourVision"}
              className={({ isActive }) => (isActive ? "btn" : "")}
            >
              our vision
            </NavLink>
          </li>
        </ul>
      </aside>
      <div>
        <Outlet />
      </div>
    </div>
  );
}
