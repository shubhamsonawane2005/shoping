import { Heart, Menu, Search, ShoppingBag, User2, X } from "lucide-react";
import React, { useState } from "react";

const NavBar = () => {

    const [showMenu, setShowMenu] = useState(false)
    return (
        <>
            <section>
                <nav className="bg-[#f5e9de] px-8 py-4 w-full h-auto  hidden md:flex items-center justify-between">
                    <div className="flex justify-center">
                        <img
                            src="/logo.png"
                            alt="logo"
                            className="h-10 w-35 object-cover"
                        />
                    </div>

                    <ul className="flex items-center justify-center text-lg font-normal gap-x-4">
                        <li>
                            <a href="/">Home</a>
                        </li>
                        <li>
                            <a href="/collection">Collection</a>
                        </li>
                        <li>
                            <a href="/shop">Shop</a>
                        </li>
                        <li>
                            <a href="/about">About</a>
                        </li>
                        <li>
                            <a href="/contact">Contact</a>
                        </li>
                    </ul>

                    <div className="flex items-center justify-center gap-x-6">
                        <Search strokeWidth={1} />
                        <Heart strokeWidth={1} />
                        <ShoppingBag strokeWidth={1} />
                        <User2 strokeWidth={1} />
                    </div>
                </nav>

                {/* Mobie and Tablet */}
                <nav className="bg-[#f5e9de] px-8 py-4 w-full h-auto  md:hidden flex items-center justify-between">
                    <div className="flex justify-center">
                        <img
                            src="/logo.png"
                            alt="logo"
                            className="h-25 w-35 object-cover"
                        />
                    </div>

                    <div className="flex items-center justify-center gap-x-6">
                        <Heart strokeWidth={1} />
                        <ShoppingBag strokeWidth={1} />
                        <User2 strokeWidth={1} />
                        <Menu strokeWidth={1} onClick={() => {
                            setShowMenu(true);
                        }} />
                    </div>
                </nav>

                {/* side bar */}
                {showMenu && (
                    <section className="md:hidden relative flex justify-end">
                        <div className="w-[70%] z-200 bg-white/30 backdrop-blur-sm h-screen fixed top-0 items-center justify-center">
                            <div className="absolute top-2 right-4">
                                <X className="w-10 h-10" strokeWidth={4} onClick={() => {
                                    setShowMenu(false)
                                }} />
                            </div>
                            <ul className="flex flex-col items-center justify-center text-3xl font-semibold gap-y-14">
                                <li>
                                    <a href="/home">Home</a>
                                </li>
                                <li>
                                    <a href="/collection">Collection</a>
                                </li>
                                <li>
                                    <a href="/shop">Shop</a>
                                </li>
                                <li>
                                    <a href="/about">About</a>
                                </li>
                                <li>
                                    <a href="/contact">Contact</a>
                                </li>
                            </ul>
                        </div>
                    </section>
                )}

            </section>
        </>
    );
};

export default NavBar;
