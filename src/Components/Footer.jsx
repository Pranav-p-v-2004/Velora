import { Link } from "react-router-dom";
import { FiInstagram, FiFacebook, FiTwitter, FiArrowUpRight, } from "react-icons/fi";
import { FaCopyright } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-[#242424] text-white">
            <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

                    <div>
                        <h2 className="text-2xl font-bold tracking-[0.2em]"> VELORA<span className="text-[#C9A77C]">.</span></h2>



                        <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">Discover thoughtfully selected products that
                            bring style, quality and simplicity into everyday life.</p>

                        <div className="mt-6 flex gap-5 text-lg text-gray-400">
                            <FiInstagram className="cursor-pointer hover:text-white" />
                            <FiFacebook className="cursor-pointer hover:text-white" />
                            <FiTwitter className="cursor-pointer hover:text-white" />
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest"> Shopping</h3>

                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link to="/shop">All Products</Link></li>
                            <li><Link to="/shop">New Arrivals</Link></li>
                            <li><Link to="/wishlist">Wishlist</Link></li>
                            <li><Link to="/cart">Shopping Cart</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest">Information</h3>

                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link to="/">About Us</Link></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest"> Stay Connected </h3>

                        <p className="mb-5 text-sm leading-6 text-gray-400"> Subscribe to receive updates about our latest collections.</p>



                        <form className="flex border-b border-gray-600 pb-3">
                            <input type="email" placeholder="Your email address" className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500" />

                            <button type="submit" aria-label="Subscribe">
                                <FiArrowUpRight className="text-xl text-[#C9A77C]" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-16 flex flex-col justify-between gap-4 border-t border-gray-700 pt-7 text-xs text-gray-500 sm:flex-row">
                    <p className="flex items-center gap-1"><FaCopyright/> 2026 VELORA. All rights reserved.</p>
                    <p>Designed for a better shopping experience.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;