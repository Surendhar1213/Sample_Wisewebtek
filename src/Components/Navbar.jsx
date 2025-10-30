import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black text-white py-4 px-6 flex justify-between items-center shadow-md  w-full top-0 z-50">
      <div className="text-2xl font-bold text-cyan-400">WISEWEBTEK</div>
      <ul className="flex space-x-6 text-lg">
        {/* using map */}
        {["/", "/about", "/services", "/contact"].map((path, index) => {    
          const names = ["Home", "About", "Services", "Contact"];
          return (
            <li key={path}>
              <Link
                to={path}
                className="hover:text-cyan-400 transition-all duration-300"
              >
                {names[index]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
