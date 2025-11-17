'use client';
import Loader from '@/components/Loader';
import PrimaryButton from '@/components/PrimaryButton';
import React, { Suspense, useState } from 'react';
import { FaUser, FaPhone, FaEnvelope, FaFilePdf, FaPen } from 'react-icons/fa';

const Careers = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: '',
        cv: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        // Handle form submission logic here (API call, validation, etc.)
    };

    return (
        <Suspense fallback={<Loader />}>
            <div>
                <section
                    className="relative w-full h-[200px] flex items-center justify-center text-white overflow-hidden"
                    style={{
                        background: `linear-gradient(to right, #194a9a 35%, rgba(25,74,154,0.45) 90%), url('/ship-bg.jpg')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center right",
                        backgroundRepeat: "no-repeat",
                    }}
                >
                    {/* Overlay for better contrast */}
                    <div className="absolute inset-0 bg-black/10"></div>

                    {/* Content */}
                    <div className="relative z-10 text-center px-6 sm:px-10 max-w-5xl">
                        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
                            Careers
                        </h1>

                        <p className="text-sm sm:text-base mb-6 text-gray-200">
                            Home &gt; Careers
                        </p>
                    </div>
                </section>

                <form onSubmit={handleSubmit} className="space-y-6 container mx-auto max-w-3xl p-6 bg-white rounded-lg shadow-md my-10">
                    {/* Name */}
                    <div>
                        <label className="block mb-1 font-medium">Name</label>
                        <div className="flex items-center border rounded px-3 py-2">
                            <FaUser className="text-gray-500 mr-3" />
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full outline-none"
                                required
                            />
                        </div>
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block mb-1 font-medium">Phone</label>
                        <div className="flex items-center border rounded px-3 py-2">
                            <FaPhone className="text-gray-500 mr-3" />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Enter number"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full outline-none"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block mb-1 font-medium">Email</label>
                        <div className="flex items-center border rounded px-3 py-2">
                            <FaEnvelope className="text-gray-500 mr-3" />
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full outline-none"
                                required
                            />
                        </div>
                    </div>

                    {/* Upload CV */}
                    <div>
                        <label className="block mb-1 font-medium">Upload CV (PDF)</label>
                        <div className="flex items-center border rounded px-3 py-2">
                            <FaFilePdf className="text-gray-500 mr-3" />
                            <input
                                type="file"
                                name="cv"
                                accept=".pdf"
                                onChange={handleChange}
                                className="w-full"
                                required
                            />
                        </div>
                    </div>

                    {/* Message */}
                    <div>
                        <label className="block mb-1 font-medium">Message</label>
                        <div className="flex border rounded px-3 py-2">
                            <FaPen className="text-gray-500 mr-3 mt-1" />
                            <textarea
                                name="message"
                                rows="4"
                                placeholder="Your message"
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full outline-none resize-none"
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <PrimaryButton text="submit" color='bg-[#194a9a]' />
                </form>
            </div>
        </Suspense>
    );
};

export default Careers;
