import { Link, useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { setSearchTerm } from "../redux/productSlice";
import { useDispatch, useSelector } from "react-redux";
import { MdContactMail, MdMiscellaneousServices } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { FaBars, FaBoxOpen, FaSearch } from "react-icons/fa";
import {
  FaArrowRightFromBracket,
  FaCartShopping,
  FaShop,
} from "react-icons/fa6";
import { AiOutlineLogin } from "react-icons/ai";
import { FaTimes } from "react-icons/fa";
import { IoHome } from "react-icons/io5";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.cart.products);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      dispatch(setSearchTerm(search));
      navigate("/filter-data");
      setMenuOpen(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setDropdownOpen(false);
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link to="/">
            <img src={logo} alt="Logo" className="h-10 hover:scale-105" />
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Center Nav + Search (Desktop) */}
        <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
          <nav className="flex gap-6 font-semibold text-sm lg:text-base">
            <Link to="/" className="hover:text-orange-400">
              Home
            </Link>
            <Link to="/services" className="hover:text-orange-400">
              Services
            </Link>
            <Link to="/shop" className="hover:text-orange-400">
              Shop
            </Link>
            <Link to="/contact" className="hover:text-orange-400">
              Contact
            </Link>
          </nav>

          <form onSubmit={handleSearch} className="relative w-64">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 py-1.5 rounded-full text-black text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              type="submit"
              className="absolute right-3 top-2 text-gray-600"
            >
              <FaSearch size={14} />
            </button>
          </form>
        </div>

        {/* Right: Cart + Auth/Profile */}
        <div className="flex items-center gap-4">
          <Link
            to="/buynow"
            className="relative p-2 bg-white text-blue-900 rounded-full hover:bg-gray-100"
          >
            <FaCartShopping />
            {products?.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1 rounded-full">
                {products.length}
              </span>
            )}
          </Link>

          {!user ? (
            <Link
              to="/signin"
              className="bg-orange-500 px-3 py-1.5 rounded-full text-sm flex items-center gap-1 hover:bg-orange-600"
            >
              <AiOutlineLogin /> Sign In
            </Link>
          ) : (
            <div
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
              className="relative"
            >
              <img
                src={user.profilePic || "https://via.placeholder.com/40"}
                alt="Profile"
                className="w-9 h-9 rounded-full border-2 border-white object-cover cursor-pointer"
              />
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 bg-white text-black rounded-xl shadow-xl w-48 z-50">
                  <Link
                    to="/porfile"
                    className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-sm"
                  >
                    <RiContactsFill /> Profile
                  </Link>
                  <Link
                    to="/Myorder"
                    className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-sm"
                  >
                    <FaBoxOpen /> Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 text-sm"
                  >
                    <FaArrowRightFromBracket /> Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3 bg-blue-900 text-sm font-medium">
          <form onSubmit={handleSearch} className="relative mb-3">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 py-2 rounded-full text-black"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              type="submit"
              className="absolute right-3 top-2 text-gray-600"
            >
              <FaSearch size={14} />
            </button>
          </form>

          <Link
            to="/"
            className="flex items-center gap-2 text-white hover:text-orange-400"
            onClick={() => setMenuOpen(false)}
          >
            <IoHome /> <span>Home</span>
          </Link>
          <Link
            to="/services"
            className="flex items-center gap-2 text-white hover:text-orange-400"
            onClick={() => setMenuOpen(false)}
          >
            <MdMiscellaneousServices /> <span>Services</span>
          </Link>
          <Link
            to="/shop"
            className="flex items-center gap-2 text-white hover:text-orange-400"
            onClick={() => setMenuOpen(false)}
          >
            <FaShop /> <span>Shop</span>
          </Link>
          <Link
            to="/contact"
            className="flex items-center gap-2 text-white hover:text-orange-400"
            onClick={() => setMenuOpen(false)}
          >
            <MdContactMail /> <span>Contact</span>
          </Link>

          {!user ? (
            <>
              <Link
                to="/signin"
                className="flex items-center gap-2 text-white hover:text-orange-400"
                onClick={() => setMenuOpen(false)}
              >
                <IoLogInSharp /> <span>Sign In</span>
              </Link>
              <Link
                to="/buynow"
                className="flex items-center gap-2 text-white hover:text-orange-400"
                onClick={() => setMenuOpen(false)}
              >
                <FaCartShopping /> <span>Buy Now</span>
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/porfile"
                className="flex items-center gap-2 text-white hover:text-orange-400"
                onClick={() => setMenuOpen(false)}
              >
                <RiContactsFill /> <span>Profile</span>
              </Link>
              <Link
                to="/Myorder"
                className="flex items-center gap-2 text-white hover:text-orange-400"
                onClick={() => setMenuOpen(false)}
              >
                <FaBoxOpen /> <span>Orders</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 w-full text-left text-white hover:text-orange-400"
              >
                <FaArrowRightFromBracket /> <span>Logout</span>
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
