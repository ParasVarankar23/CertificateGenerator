'use client'

import { useTheme } from '@/context/ThemeContext'
import Link from 'next/link'
import { useState } from 'react'
import { FaHome } from 'react-icons/fa'
import { RiCloseLine, RiMenu3Line } from 'react-icons/ri'
import { MdInfo, MdContactPhone, MdLogin } from 'react-icons/md'

const Navbar = () => {
    const { theme, toggleTheme } = useTheme()
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const themeClasses = {
        dark: {
            nav: 'bg-[#0D0D0D] text-white border-gray-800',
            hover: 'hover:bg-gray-800',
            button: 'bg-white text-black hover:bg-gray-200',
            icon: 'hover:bg-gray-700'
        },
        light: {
            nav: 'bg-white text-black border-gray-200',
            hover: 'hover:bg-gray-100',
            button: 'bg-black text-white hover:bg-gray-800',
            icon: 'hover:bg-gray-200'
        }
    }

    const currentTheme = themeClasses[theme] || themeClasses.light

    return (
        <nav className={`fixed w-full z-50 top-0 left-0 border-b transition-colors duration-300 ${currentTheme.nav}`}>
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="text-lg md:text-xl font-bold tracking-wide whitespace-nowrap hover:opacity-80 transition-opacity duration-200"
                    >
                            Buildfy
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link href="/" className="flex items-center gap-1 py-2 px-3 rounded-md hover:text-blue-600">
                            <FaHome /> <span>Home</span>
                        </Link>

                        <Link href="/about" className="flex items-center gap-1 py-2 px-3 rounded-md hover:text-blue-600">
                            <MdInfo /> <span>About</span>
                        </Link>

                        <Link href="/contact" className="flex items-center gap-1 py-2 px-3 rounded-md hover:text-blue-600">
                            <MdContactPhone /> <span>Contact</span>
                        </Link>

                        <Link
                            href="/login"
                            className={`px-5 py-2 rounded-md font-medium transition-all duration-300 shadow-md ${currentTheme.button}`}
                        >
                            <MdLogin className="inline mr-1" /> Login
                        </Link>

                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-md transition-colors duration-200 ${currentTheme.icon}`}
                            title="Toggle Theme"
                        >
                            {theme === 'dark' ? '🌞' : '🌙'}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden ml-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <RiCloseLine size={26} /> : <RiMenu3Line size={26} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className={`md:hidden border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                    <div className="px-4 py-3 space-y-2">
                        <Link href="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 py-2 px-2 rounded-md hover:text-blue-600">
                            <FaHome /> Home
                        </Link>
                        <Link href="/about" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 py-2 px-2 rounded-md hover:text-blue-600">
                            <MdInfo /> About
                        </Link>
                        <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 py-2 px-2 rounded-md hover:text-blue-600">
                            <MdContactPhone /> Contact
                        </Link>
                        <Link href="/login" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 py-2 px-2 rounded-md hover:text-blue-600">
                            <MdLogin /> Login
                        </Link>

                        <button
                            onClick={() => { toggleTheme(); setIsMenuOpen(false) }}
                            className={`flex items-center gap-2 py-2 px-2 rounded-md w-full text-left ${currentTheme.icon}`}
                        >
                            {theme === 'dark' ? '🌞 Light Mode' : '🌙 Dark Mode'}
                        </button>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar
