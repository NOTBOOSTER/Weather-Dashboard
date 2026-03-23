import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-base border-b border-border h-14 sticky top-0 z-50 backdrop-blur-sm">
      <div className="flex items-center justify-between h-full px-5 md:px-10">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/60">
            • WeatherDash
          </span>
        </div>
        <div className="flex items-center gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `font-sans text-xs tracking-widest uppercase transition-colors duration-200 ${
                isActive ? "text-white" : "text-muted hover:text-white"
              }`
            }
          >
            Today
          </NavLink>
          <NavLink
            to="/historical"
            className={({ isActive }) =>
              `font-sans text-xs tracking-widest uppercase transition-colors duration-200 ${
                isActive ? "text-white" : "text-muted hover:text-white"
              }`
            }
          >
            Historical
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
