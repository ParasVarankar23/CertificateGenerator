'use client'

import { useTheme } from '@/context/ThemeContext'
import Link from 'next/link'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

export default function Footer() {
    const { theme } = useTheme()

    const themeClasses = {
        dark: {
            bg: 'bg-[#0D0D0D] text-gray-300 border-gray-800',
            heading: 'text-gray-100',
            link: 'hover:text-blue-400',
            border: 'border-gray-700'
        },
        light: {
            bg: 'bg-gray-50 text-gray-700 border-gray-200',
            heading: 'text-gray-900',
            link: 'hover:text-indigo-600',
            border: 'border-gray-300'
        }
    }

    const currentTheme = themeClasses[theme] || themeClasses.light

    return (
        <footer className={`w-full border-t mt-16 ${currentTheme.bg} transition-colors duration-300`}>
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

                {/* About Section */}
                <div>
                    <h2 className={`text-xl font-semibold mb-4 ${currentTheme.heading}`}>
                        About Generator
                    </h2>
                    <p className="text-sm leading-relaxed">
                        Buildfy is a platform designed to help users create and customize certificates,
                        designs, and web templates efficiently with modern tools and responsive layouts.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h2 className={`text-xl font-semibold mb-4 ${currentTheme.heading}`}>Quick Links</h2>
                    <ul className="space-y-2">
                        <li><Link href="/" className={`${currentTheme.link}`}>Home</Link></li>
                        <li><Link href="/about" className={`${currentTheme.link}`}>About</Link></li>
                        <li><Link href="/contact" className={`${currentTheme.link}`}>Contact</Link></li>
                        <li><Link href="/login" className={`${currentTheme.link}`}>Login</Link></li>
                    </ul>
                </div>

                {/* Contact & Socials */}
                <div>
                    <h2 className={`text-xl font-semibold mb-4 ${currentTheme.heading}`}>Contact Us</h2>
                    <p className="text-sm">📍 Navi Mumbai, Maharashtra, India</p>
                    <p className="text-sm">📧 support@generator.in</p>
                    <p className="text-sm mb-3">📞 +91 93099 40782</p>

                    <div className="flex space-x-4 mt-2">
                        <Link href="#" className={`${currentTheme.link}`}><FaFacebook size={20} /></Link>
                        <Link href="#" className={`${currentTheme.link}`}><FaInstagram size={20} /></Link>
                        <Link href="#" className={`${currentTheme.link}`}><FaTwitter size={20} /></Link>
                        <Link href="#" className={`${currentTheme.link}`}><FaYoutube size={20} /></Link>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className={`border-t ${currentTheme.border} text-center text-sm py-4`}>
                <p>
                    © {new Date().getFullYear()} <strong>Buildfy</strong>. All Rights Reserved.
                </p>
                <p className="text-xs mt-1 italic">
                    Designed & Developed by <strong>Paras Varankar</strong>
                </p>
            </div>
        </footer>
    )
}
