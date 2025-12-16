'use client'

import { useTheme } from '@/context/ThemeContext'
import Link from 'next/link'
export default function FeatureSection() {
    const { theme } = useTheme()

    const themeClasses = {
        dark: {
            bg: 'bg-[#0D0D0D] text-gray-200',
            box: 'bg-[#1A1A1A] text-gray-200 hover:bg-[#222]',
            heading: 'text-gray-100',
            text: 'text-gray-400'
        },
        light: {
            bg: 'bg-gray-50 text-gray-800',
            box: 'bg-white text-gray-800 hover:bg-gray-100',
            heading: 'text-gray-900',
            text: 'text-gray-600'
        }
    }

    const currentTheme = themeClasses[theme] || themeClasses.light

    const features = [
        {
            title: 'Resume Builder',
            description:
                'Create professional resumes with customizable, ATS-friendly templates.',
            link: '/resume'
        },
        {
            title: 'Certificate Builder',
            description:
                'Design and download verified certificates for courses, internships, or achievements.',
            link: '/certificate'
        },
        {
            title: 'Portfolio Builder',
            description:
                'Build an impressive online portfolio to showcase your projects and skills.',
            link: '/portofolio'
        },
        {
            title: 'Docs Generator',
            description:
                'Instantly generate formatted documents like project reports, letters, and summaries.',
            link: '/docs'
        }
    ]

    return (
        <section className={`py-16 px-6 transition-colors duration-300 ${currentTheme.bg}`}>
            <div className="max-w-6xl mx-auto text-center mb-12">
                <h2 className={`text-3xl font-bold mb-3 ${currentTheme.heading}`}>
                    Explore Our Features
                </h2>
                <p className={`${currentTheme.text}`}>
                    Tools that make building your career materials effortless.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {features.map((feature, index) => (
                    <Link
                        href={feature.link}
                        key={index}
                        className="block"
                    >
                        <div
                            className={`p-8 rounded-2xl shadow-md border border-gray-200 dark:border-gray-800 
            transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer ${currentTheme.box}`}
                        >
                            <h3 className={`text-xl font-semibold mb-2 ${currentTheme.heading}`}>
                                {feature.title}
                            </h3>
                            <p className={`text-sm ${currentTheme.text}`}>{feature.description}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}
