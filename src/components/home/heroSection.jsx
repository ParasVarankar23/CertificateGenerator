'use client'

import { useTheme } from '@/context/ThemeContext'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function HeroSection() {
    const { theme } = useTheme()

    const themeClasses = {
        dark: {
            bg: 'bg-[#0D0D0D] text-gray-100',
            sub: 'text-gray-400',
            buttonPrimary: 'bg-gray-900 hover:bg-gray-800 text-white border border-gray-700',
            buttonSecondary:
                'border border-gray-600 text-gray-200 hover:bg-gray-800 hover:border-gray-500',
        },
        light: {
            bg: 'bg-gray-50 text-gray-900',
            sub: 'text-gray-600',
            buttonPrimary: 'bg-black hover:bg-gray-800 text-white',
            buttonSecondary:
                'border border-gray-300 text-gray-800 hover:bg-gray-100 hover:border-gray-400',
        },
    }

    const currentTheme = themeClasses[theme] || themeClasses.light

    return (
        <section
            className={`w-full min-h-[85vh] flex items-center justify-center ${currentTheme.bg} transition-colors duration-300`}
        >
            <div className="max-w-6xl px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-10">

                {/* LEFT CONTENT */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center md:text-left"
                >
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                        Build Anything. <br /> <span className="text-gray-500">All in One Place.</span>
                    </h1>

                    <p
                        className={`mt-4 text-lg md:text-xl max-w-xl mx-auto md:mx-0 ${currentTheme.sub}`}
                    >
                        Buildify helps you create stunning <strong>resumes</strong>, elegant <strong>certificates</strong>,
                        modern <strong>portfolios</strong>, and powerful <strong>documents</strong> —
                        all in one simple, beautiful workspace.
                    </p>

                    <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
                        <Link
                            href="/get-started"
                            className={`px-6 py-3 rounded-lg font-semibold shadow-md transition-all duration-300 ${currentTheme.buttonPrimary}`}
                        >
                            ⚡ Get Started
                        </Link>
                        <Link
                            href="/features"
                            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${currentTheme.buttonSecondary}`}
                        >
                            Explore Features
                        </Link>
                    </div>
                </motion.div>

                {/* RIGHT IMAGE */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center md:justify-end"
                >
                    <img
                        src="/certificate.png"
                        alt="Tech Network Black"
                        className="w-[90%] md:w-[420px] lg:w-[500px] rounded-2xl shadow-lg object-cover"
                    />
                </motion.div>
            </div>
        </section>
    )
}
