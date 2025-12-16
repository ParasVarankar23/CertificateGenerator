'use client'

import React, { useState } from 'react'
import { useTheme } from '@/context/ThemeContext'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

export default function ChargesSection() {
    const { theme } = useTheme()
    const [billing, setBilling] = useState('monthly')

    const themeClasses = {
        dark: {
            bg: 'bg-[#0D0D0D] text-gray-200',
            card: 'bg-[#1A1A1A] border-gray-800 hover:border-indigo-500',
            heading: 'text-gray-100',
            text: 'text-gray-400'
        },
        light: {
            bg: 'bg-gray-50 text-gray-800',
            card: 'bg-white border-gray-200 hover:border-indigo-400',
            heading: 'text-gray-900',
            text: 'text-gray-600'
        }
    }

    const currentTheme = themeClasses[theme] || themeClasses.light

    const plans = [
        {
            name: 'Free',
            price: 0,
            features: [
                'Access basic tools',
                'Limited document downloads',
                'Community support'
            ]
        },
        {
            name: 'Pro',
            price: billing === 'monthly' ? 299 : 2990,
            features: [
                'Unlimited access to all tools',
                'Custom templates & certificates',
                'Priority email support'
            ],
            highlight: true
        },
        {
            name: 'Max',
            price: billing === 'monthly' ? 499 : 4990,
            features: [
                'Everything in Pro',
                'AI-assisted document generator',
                'Premium support + early access features'
            ]
        }
    ]

    return (
        <section className={`py-16 px-6 transition-colors duration-300 ${currentTheme.bg}`}>
            {/* Header */}
            <div className="max-w-5xl mx-auto text-center mb-12">
                <h2 className={`text-3xl font-bold mb-3 ${currentTheme.heading}`}>
                    Choose Your Plan
                </h2>
                <p className={`${currentTheme.text}`}>
                    Simple, transparent pricing — upgrade anytime.
                </p>

                {/* Billing Toggle */}
                <div className="mt-6 flex justify-center items-center gap-3">
                    <span
                        className={`text-sm ${billing === 'monthly' ? 'text-indigo-600 font-semibold' : ''
                            }`}
                    >
                        Monthly
                    </span>
                    <button
                        onClick={() => setBilling(billing === 'monthly' ? 'yearly' : 'monthly')}
                        className="relative w-12 h-6 bg-gray-300 dark:bg-gray-700 rounded-full transition-colors duration-300"
                    >
                        <motion.div
                            layout
                            className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-md"
                            animate={{ x: billing === 'yearly' ? 24 : 0 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        />
                    </button>
                    <span
                        className={`text-sm ${billing === 'yearly' ? 'text-indigo-600 font-semibold' : ''
                            }`}
                    >
                        Yearly
                    </span>
                </div>
            </div>

            {/* Plans Grid */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {plans.map((plan, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ scale: 1.03 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className={`border rounded-2xl p-8 text-center shadow-md transition-all duration-300 ${currentTheme.card} ${plan.highlight
                                ? 'border-indigo-500 shadow-lg ring-1 ring-indigo-500/40'
                                : ''
                            }`}
                    >
                        <h3 className={`text-xl font-bold mb-3 ${currentTheme.heading}`}>
                            {plan.name}
                        </h3>
                        <p className="text-3xl font-extrabold text-indigo-600 mb-6">
                            ₹{plan.price}
                            <span className="text-base font-medium text-gray-400">
                                /{billing === 'monthly' ? 'mo' : 'yr'}
                            </span>
                        </p>

                        <ul className="space-y-3 text-left">
                            {plan.features.map((feat, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm">
                                    <CheckCircle className="text-green-500 w-4 h-4" />
                                    <span>{feat}</span>
                                </li>
                            ))}
                        </ul>

                        <button
                            className={`mt-8 w-full py-2 rounded-md font-semibold transition-all ${plan.highlight
                                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                                    : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200 hover:bg-indigo-600 hover:text-white'
                                }`}
                        >
                            {plan.price === 0 ? 'Get Started' : 'Subscribe'}
                        </button>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
