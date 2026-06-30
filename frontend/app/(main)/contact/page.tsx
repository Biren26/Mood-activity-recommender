'use client';

import React from 'react';
import { ArrowRight, Menu } from "lucide-react";
import { FaFacebook, FaLinkedin, FaTwitter, FaGithub,} from "react-icons/fa";


export default function Page() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            {/* Main Content */}
            <main className="flex-grow w-full max-w-7xl mx-auto px-5 md:px-12 pt-12 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-8 lg:mt-16">

                    {/* Left Side: Information */}
                    <div className="lg:col-span-5 flex flex-col gap-10">
                        <header>
                            <h1 className="font-hanken text-4xl md:text-5xl lg:text-[44px] leading-[1.1] font-bold text-slate-900 mb-6 tracking-tight">
                                Get in —<br />
                                touch with us
                            </h1>
                            <p className="text-base text-slate-600 max-w-md leading-relaxed">
                                We're here to help! Whether you have a question about our services, need assistance with your account, or want to provide feedback, our team is ready to assist you.
                            </p>
                        </header>

                        <div className="space-y-8 mt-2">
                            <div className="flex flex-col gap-1.5">
                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                                    Email:
                                </span>
                                <a
                                    className="font-hanken text-xl font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                                    href="mailto:hello@finpro.com"
                                >
                                    hello@finpro.com
                                </a>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                                    Phone:
                                </span>
                                <a
                                    className="font-hanken text-xl font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                                    href="tel:+123456778"
                                >
                                    +1 234 567 78
                                </a>
                                <p className="text-sm text-slate-500 mt-1">
                                    Available Monday to Friday, 9 AM - 6 PM GMT
                                </p>
                            </div>
                        </div>

                        <div className="mt-4">
                            <button className="inline-flex items-center gap-2 bg-[#2e3132] text-white px-8 py-3.5 rounded-full text-sm font-semibold shadow-[0_8px_16px_rgba(46,49,50,0.2)] hover:scale-[1.02] active:scale-95 transition-all">
                                Live Chat
                                <ArrowRight size={18} strokeWidth={2.5} />
                            </button>
                        </div>
                    </div>

                    {/* Right Side: Contact Form Card */}
                    <div className="lg:col-span-7 mt-8 lg:mt-0">
                        <div className="bg-white p-8 md:p-12 rounded-[32px] shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-slate-100">
                            <form
                                className="flex flex-col gap-6"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    alert('Message sent successfully!');
                                }}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-semibold text-slate-700" htmlFor="first-name">
                                            First Name
                                        </label>
                                        <input
                                            className="w-full h-[52px] px-4 rounded-lg border border-slate-200 bg-[#f8f9fa] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm placeholder:text-slate-400"
                                            id="first-name"
                                            placeholder="Enter your first name..."
                                            type="text"
                                            required
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-semibold text-slate-700" htmlFor="last-name">
                                            Last Name
                                        </label>
                                        <input
                                            className="w-full h-[52px] px-4 rounded-lg border border-slate-200 bg-[#f8f9fa] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm placeholder:text-slate-400"
                                            id="last-name"
                                            placeholder="Enter your last name..."
                                            type="text"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-semibold text-slate-700" htmlFor="email">
                                        Email Address
                                    </label>
                                    <input
                                        className="w-full h-[52px] px-4 rounded-lg border border-slate-200 bg-[#f8f9fa] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm placeholder:text-slate-400"
                                        id="email"
                                        placeholder="Enter your email address..."
                                        type="email"
                                        required
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-semibold text-slate-700" htmlFor="message">
                                        How can we help you?
                                    </label>
                                    <textarea
                                        className="w-full p-4 rounded-lg border border-slate-200 bg-[#f8f9fa] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm resize-none placeholder:text-slate-400"
                                        id="message"
                                        placeholder="Enter your message..."
                                        rows={5}
                                        required
                                    ></textarea>
                                </div>

                                <div className="flex justify-end mt-2">
                                    <button
                                        className="inline-flex items-center gap-2 bg-[#2e3132] text-white px-8 py-4 rounded-full text-sm font-semibold shadow-[0_8px_16px_rgba(46,49,50,0.2)] hover:bg-[#191c1d] transition-all group"
                                        type="submit"
                                    >
                                        Send Message
                                        <ArrowRight size={18} strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </main>

            {/* Footer */}
            <footer className="w-full py-16 border-t border-slate-200 bg-[#f8f9fa] mt-auto">
                <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">

                    {/* Brand Column */}
                    <div className="flex flex-col gap-4 pr-4">
                        <div className="font-hanken text-2xl font-bold text-slate-900 tracking-tight">Felto</div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Start by downloading the Felto mobile app from the App Store or Google Play.
                        </p>
                        <p className="text-xs font-medium text-slate-400 mt-6">
                            © 2024 Felto Financial. All rights reserved.
                        </p>
                    </div>

                    {/* Services Column */}
                    <div className="flex flex-col gap-5">
                        <h4 className="font-hanken text-lg font-bold text-slate-900">Services</h4>
                        <ul className="flex flex-col gap-3">
                            <li><a className="text-sm text-slate-600 hover:text-blue-600 transition-colors" href="#">Digital Wallet Management</a></li>
                            <li><a className="text-sm text-slate-600 hover:text-blue-600 transition-colors" href="#">Investment and Trading</a></li>
                            <li><a className="text-sm text-slate-600 hover:text-blue-600 transition-colors" href="#">Easy Money Transfer</a></li>
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div className="flex flex-col gap-5">
                        <h4 className="font-hanken text-lg font-bold text-slate-900">About us</h4>
                        <ul className="flex flex-col gap-3">
                            <li><a className="text-sm text-slate-600 hover:text-blue-600 transition-colors" href="#">Contact</a></li>
                            <li><a className="text-sm text-slate-600 hover:text-blue-600 transition-colors" href="#">FAQs</a></li>
                            <li><a className="text-sm text-slate-600 hover:text-blue-600 transition-colors" href="#">Blog</a></li>
                        </ul>
                    </div>

                    {/* Social Media Column */}
                    <div className="flex flex-col gap-5">
                        <h4 className="font-hanken text-lg font-bold text-slate-900">Social Media</h4>
                        <div className="flex gap-4 items-center">
                            <a className="text-slate-400 hover:text-blue-600 transition-colors" href="#" aria-label="LinkedIn">
                                <FaLinkedin size={22} fill="currentColor" strokeWidth={0} />
                            </a>
                            <a className="text-slate-400 hover:text-blue-600 transition-colors" href="#" aria-label="Facebook">
                                <FaFacebook size={22} fill="currentColor" strokeWidth={0} />
                            </a>
                            <a className="text-slate-400 hover:text-blue-600 transition-colors" href="#" aria-label="X (Twitter)">
                                <FaTwitter size={22} fill="currentColor" strokeWidth={0} />
                            </a>
                        </div>
                    </div>

                </div>
            </footer>
        </div>
    );
}
