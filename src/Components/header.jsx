import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { FaSearch, FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import "../index.css";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const dropdownRef = useRef(null);
    const timeoutRef = useRef(null);

    // Handle clicks outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            clearTimeout(timeoutRef.current); // Clean up timeout on unmount
        };
    }, []);

    // Handle hover with delay
    const handleMouseEnter = () => {
        clearTimeout(timeoutRef.current); // Clear any pending close
        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        // Add a 200ms delay before closing
        timeoutRef.current = setTimeout(() => {
            setIsOpen(false);
        }, 200);
    };

    const handleDropdownClick = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <>
            <nav className="shadow-md bg-primary text-primary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        {/* Logo Section */}
                        <div className="flex items-center">
                            <Link to="/">
                                <img src="/public/images/Logo.jpg" alt="Logo" className="w-[50px] h-[50px] rounded-full" />
                            </Link>
                            <h1 className="text-xl font-bold px-3">AI-Solution</h1>
                        </div>

                        {/* Centered Navbar Links */}
                        <ul className="hidden md:flex space-x-8 text-lg">
                            <li><Link to="/AboutUs" className="primary-text-hover">About Us</Link></li>
                            <li><Link to="/Contact" className="primary-text-hover">Contact Us</Link></li>
                            <li className="relative" ref={dropdownRef}>
                                <button
                                    onClick={handleDropdownClick}
                                    onMouseEnter={handleMouseEnter}
                                    onMouseLeave={handleMouseLeave}
                                    className="flex items-center primary-text-hover focus:outline-none"
                                >
                                    Resources
                                    <FaChevronDown
                                        className="ml-2 transition-transform duration-300 ease-in-out"
                                        style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                                    />
                                </button>

                                {/* Dropdown Menu */}
                                {isOpen && (
                                    <div
                                        className="absolute left-0 mt-2 w-48 bg-white/5 border border-[#00f2e4] rounded-lg shadow-lg z-10 opacity-0 transition-all duration-200 ease-in-out"
                                        onMouseEnter={handleMouseEnter}
                                        onMouseLeave={handleMouseLeave}
                                        style={{ opacity: isOpen ? 1 : 0 }}
                                    >
                                        <ul className="py-2">
                                            <li className="px-4 py-2 primary-hover cursor-pointer">
                                                <Link to="/IndustriesPage" onClick={() => setIsOpen(false)}>Industries</Link>
                                            </li>
                                            <li className="px-4 py-2 primary-hover cursor-pointer">
                                                <Link to="/BlogMain" onClick={() => setIsOpen(false)}>Blogs</Link>
                                            </li>
                                            <li className="px-4 py-2 primary-hover cursor-pointer">
                                                <Link to="/CustomerFeedback" onClick={() => setIsOpen(false)}>Customer Feedback</Link>
                                            </li>
                                            <li className="px-4 py-2 primary-hover cursor-pointer">
                                                <Link to="/PhotoGallery" onClick={() => setIsOpen(false)}>Photo Gallery</Link>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </li>
                        </ul>

                        {/* Search Box */}
                        <div
                            className="hidden md:flex items-center w-[300px] max-w-sm rounded-lg overflow-hidden shadow-sm"
                            style={{
                                background: "rgba(255, 255, 255, 0.1)",
                                backdropFilter: "blur(10px)",
                                WebkitBackdropFilter: "blur(10px)",
                                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            }}
                        >
                            <input
                                type="text"
                                placeholder="Search here..."
                                className="w-full px-4 py-2 text-primary focus:outline-none"
                            />
                            <button className="px-4 py-2 text-primary">
                                <FaSearch className="icon-primary"/>
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-2xl text-primary">
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {menuOpen && (
                        <ul
                            className="md:hidden space-y-4 text-center py-4"
                            style={{
                                background: "rgba(255, 255, 255, 0.1)",
                                backdropFilter: "blur(10px)",
                                WebkitBackdropFilter: "blur(10px)",
                                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            }}
                        >
                            <li><Link to="/AboutUs" className="block text-lg primary-text-hover">About Us</Link></li>
                            <li><Link to="/Contact" className="block text-lg primary-text-hover">Contact Us</Link></li>
                            <li className="relative" ref={dropdownRef}>
                                <button
                                    onClick={handleDropdownClick}
                                    className="flex items-center justify-center w-full text-lg primary-text-hover focus:outline-none"
                                >
                                    Resources
                                    <FaChevronDown
                                        className="ml-2 transition-transform duration-300 ease-in-out"
                                        style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                                    />
                                </button>
                                {isOpen && (
                                    <div
                                        className="rounded-lg shadow-lg mt-2"
                                        style={{
                                            background: "rgba(255, 255, 255, 0.1)",
                                            backdropFilter: "blur(10px)",
                                            WebkitBackdropFilter: "blur(10px)",
                                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                                        }}
                                    >
                                        <ul className="py-2">
                                            <li className="px-4 py-2 primary-hover cursor-pointer">
                                                <Link to="/IndustriesPage" onClick={() => setIsOpen(false)}>Industries</Link>
                                            </li>
                                            <li className="px-4 py-2 primary-hover cursor-pointer">
                                                <Link to="/BlogMain" onClick={() => setIsOpen(false)}>Blogs</Link>
                                            </li>
                                            <li className="px-4 py-2 primary-hover cursor-pointer">
                                                <Link to="/CustomerFeedback" onClick={() => setIsOpen(false)}>Customer Feedback</Link>
                                            </li>
                                            <li className="px-4 py-2 primary-hover cursor-pointer">
                                                <Link to="/PhotoGallery" onClick={() => setIsOpen(false)}>Photo Gallery</Link>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </li>

                            {/* Mobile Search Box */}
                            <div
                                className="flex items-center w-full max-w-sm mx-auto rounded-lg overflow-hidden shadow-sm px-2"
                                style={{
                                    background: "rgba(255, 255, 255, 0.1)",
                                    backdropFilter: "blur(10px)",
                                    WebkitBackdropFilter: "blur(10px)",
                                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                                }}
                            >
                                <input
                                    type="text"
                                    placeholder="Search here..."
                                    className="w-full px-4 py-2 text-primary focus:outline-none"
                                />
                                <button className="px-4 py-2 text-primary">
                                    <FaSearch />
                                </button>
                            </div>
                        </ul>
                    )}
                </div>
            </nav>
        </>
    );
};

export default Header;