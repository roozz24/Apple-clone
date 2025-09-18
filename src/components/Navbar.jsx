import { FaApple } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { BsBag } from "react-icons/bs";

const Nav = () => {
  const navLinks = [
    "Store",
    "Mac",
    "iPad",
    "iPhone",
    "Watch",
    "AirPods",
    "TV & Home",
    "Entertainment",
    "Accessories",
    "Support",
  ];

  return (
    <nav
      className="bg-opacity-80 backdrop-blur-md w-full fixed top-0 z-50 p-0"
      style={{ backgroundColor: "#F5F5F7", color: "#424245" }}
    >
      <div className="max-w-screen-lg mx-auto flex justify-between items-center px-4 py-2 text-sm">
        <a href="#" className="text-base text-gray-800 hover:text-black transition-all duration-750">
          <FaApple />
        </a>

        {navLinks.map((link) => (
          <a
            key={link}
            href="#"
            className="hover:text-black transition-colors text-xs hidden md:inline"
          >
            {link}
          </a>
        ))}

        <a href="#" className="hover:text-black transition-all duration-750">
          <IoSearchOutline size={16} />
        </a>
        <a href="#" className="hover:text-black transition-all duration-750">
          <BsBag size={14} />
        </a>
      </div>
    </nav>
  );
};

export default Nav;
