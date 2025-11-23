import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
      isActive
        ? "bg-white text-black shadow-lg"
        : "text-black hover:bg-white/20"
    }`;

  return (
    <nav className="bg-gradient-to-r from-orange-400 to-red-500 shadow-lg p-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-white flex items-center gap-2">Kantin Unklab</h1>
      <div className="space-x-2 sm:space-x-4 flex flex-wrap justify-center">
        <NavLink to="/" className={linkClass}>
          Beranda
        </NavLink>
        <NavLink to="/market-kantin" className={linkClass}>
          Menu Kantin
        </NavLink>
        <NavLink to="/table-management" className={linkClass}>
          Meja
        </NavLink>
        <NavLink to="/order-history" className={linkClass}>
          Riwayat
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
