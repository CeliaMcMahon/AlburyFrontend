import { ReactElement } from "react";
import { NavLink } from "react-router-dom";

export interface NavBarItem {
  title: string | ReactElement;
  key: string;
  onClick?: () => void;
  path: string; // Add a path property for routing
}

/**
 *
 * @param Object NavBar Props
 * @param Object.items Items in the navBar.
 * @param Object.icon Icon to display at the top level of the menu (think albury logo)
 * @returns
 */
export function NavBar({
  items,
  icon,
}: {
  items: NavBarItem[];
  icon: ReactElement;
}) {
  return (
    <nav className="min-w-[100vw] bg-AlburyNavy h-[60px] flex items-center gap-2">
      <div className="mx-1 md:mx-4 md:my-10 w-[55px] text-2xl">{icon}</div>
      <ul className="flex items-center h-full gap-1 md:gap-2">
        {items.map((item) => (
          <li key={item.key} className={"flex items-center h-full"}>
            <NavLink
              to={item.path}
              onClick={item?.onClick}
              className={({ isActive }) =>
                isActive
                  ? " flex justify-center items-center min-w-[160px] text-white h-full border-b-4 pt-1 border-AlburyAqua"
                  : " flex justify-center items-center min-w-[160px] text-white h-full"
              }
            >
              {item.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
