import { Link } from 'react-router-dom'
import "../index.css";
import { FaFacebook, FaWhatsapp, FaTwitter } from "react-icons/fa";

const footer = () => {
    return (
        <>
            <footer className="bg-primary text-primary py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center md:items-start text-center md:text-left">

                        {/* Left Section - Logo & About */}
                        <div className="md:w-1/3 mb-6 md:mb-0">
                            <div className="flex items-center justify-center md:justify-start">
                                <Link to="/">
                                    <img src="/public/images/Logo.jpg" alt="Logo" className="w-[50px] h-[50px] rounded-full" />
                                </Link>
                                <h1 className="text-xl font-bold px-3">AI-Solution</h1>
                            </div>
                            <p className="mt-3 text-primary">
                            Innovating the Future with AI. We provide cutting-edge artificial intelligence solutions to drive business efficiency and growth.
                            </p>
                        </div>

                        {/* Center Section - Quick Links */}
                        <div className="md:w-1/3 mb-6 md:mb-0 text-center">
                            <h3 className="text-lg font-bold mb-3">Quick Links</h3>
                            <ul className="space-y-2">
                                <li><Link to="/AboutUs" className="primary-text-hover">About Us</Link></li>
                                <li><Link to="/Contact" className="primary-text-hover">Contact Us</Link></li>
                                <li><Link to="/IndustriesPage" className="primary-text-hover">Industries</Link></li>
                                <li><Link to="/BlogMain" className="primary-text-hover">Blogs</Link></li>
                                <li><Link to="/customerFeedback" className="primary-text-hover">Customer Feedback</Link></li>
                                <li><Link to="/PhotoGallery" className="primary-text-hover">Photo Gallery</Link></li>
                                <li><Link to="/" className="primary-text-hover">Terms and Conditions</Link></li>
                            </ul>
                        </div>

                        {/* Right Section - Contact Info */}
                        <div className="md:w-1/3 text-center">
                            <h3 className="text-lg font-bold mb-3">Contact Us</h3>
                            <p className="text-primary  mt-[5px]">Edinburgh Building, Chester Rd, Sunderland SR1 3SD, United Kingdom</p>
                            <p className="text-primary  mt-[5px]">Email: contact@aisolution.com</p>
                            <p className="text-primary text-[18px] mt-[10px]">OR</p>
                            <ul className="flex justify-center gap-4 text-2xl mt-[20px]">
                                <li className="bg-white rounded-full w-[55px] h-[55px] flex items-center justify-center">
                                    <Link to="" className="text-blue-600 hover:text-blue-800 transition">
                                        <FaFacebook className="w-[30px] h-[30px]" />
                                    </Link>
                                </li>
                                <li className="bg-white rounded-full w-[55px] h-[55px] flex items-center justify-center">
                                    <Link to="" className="text-green-500 hover:text-green-700 transition">
                                        <FaWhatsapp className="w-[30px] h-[30px]" />
                                    </Link>
                                </li>
                                <li className="bg-white rounded-full w-[55px] h-[55px] flex items-center justify-center">
                                    <Link to="" className="text-blue-400 hover:text-blue-600 transition">
                                        <FaTwitter className="w-[30px] h-[30px]" />
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Footer Bottom Section */}
                    <div className="border-t border-[#00f2e4] mt-6 pt-4 text-center text-primary">
                        <p>&copy; {new Date().getFullYear()} AI-Solution. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default footer
