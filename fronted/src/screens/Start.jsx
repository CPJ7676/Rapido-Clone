import React from 'react';
import { Link } from 'react-router-dom';
import home_img_new from '../assets/home_img_new.webp';
import about_us_1 from '../assets/about_us_1.png';
import about_us_2 from '../assets/about_us_2.png';
import safety_features_customer from '../assets/safety-features-customer.png';
import captain_safety from '../assets/captain-safety.png';
import work_1 from '../assets/work_1.png';
import work_2 from '../assets/work_2.png';

const Start = () => {
    return (
        <div className="bg-gray-100">
            {/* Hero Section */}
            <div className="relative h-screen">
                <img
                    src={home_img_new}
                    alt="background"
                    className="absolute inset-0 w-full h-full object-cover z-0"
                />
                <div className="absolute inset-0 bg-black/50 z-10" />
                <div className="relative z-20 flex flex-col items-center justify-center h-full text-white text-center px-4">
                    <h1 className="text-6xl font-bold mb-4">Rapido</h1>
                    <p className="text-2xl mb-8">The fastest and most affordable way to get around.</p>
                    <div className="flex gap-4">
                        <Link to="/login">
                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full text-lg">
                                Login as User
                            </button>
                        </Link>
                        <Link to="/captain-login">
                            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full text-lg">
                                Login as Captain
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* About Us Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-12">About Us</h2>
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/2">
                            <img src={about_us_1} alt="About Us 1" className="rounded-lg shadow-lg"/>
                        </div>
                        <div className="md:w-1/2">
                            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                            <p className="text-gray-700">
                                We are committed to providing a safe, reliable, and affordable transportation solution for everyone. 
                                We believe in the power of technology to connect people and make cities more accessible.
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row-reverse items-center gap-12 mt-12">
                        <div className="md:w-1/2">
                            <img src={about_us_2} alt="About Us 2" className="rounded-lg shadow-lg"/>
                        </div>
                        <div className="md:w-1/2">
                            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                            <p className="text-gray-700">
                                To be the leading ride-sharing platform in the region, known for our exceptional service and commitment to our customers and captains.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Safety Section */}
            <section className="py-20 px-4 bg-white">
                <div className="container mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-12">Your Safety is Our Priority</h2>
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/2">
                            <img src={safety_features_customer} alt="Customer Safety" className="rounded-lg shadow-lg"/>
                        </div>
                        <div className="md:w-1/2">
                            <h3 className="text-2xl font-bold mb-4">For Our Customers</h3>
                            <p className="text-gray-700">
                                We have implemented a range of safety features to ensure you have a worry-free ride. From live tracking to emergency contacts, we've got you covered.
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row-reverse items-center gap-12 mt-12">
                        <div className="md:w-1/2">
                            <img src={captain_safety} alt="Captain Safety" className="rounded-lg shadow-lg"/>
                        </div>
                        <div className="md:w-1/2">
                            <h3 className="text-2xl font-bold mb-4">For Our Captains</h3>
                            <p className="text-gray-700">
                                Our captains are our partners. We provide them with the tools and support they need to stay safe on the road, including 24/7 support and insurance coverage.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Careers Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-8">Join Our Team</h2>
                    <p className="text-gray-700 mb-8">
                        We are always looking for talented individuals to join our team and help us build the future of transportation.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center gap-8">
                        <img src={work_1} alt="Career 1" className="md:w-1/3 rounded-lg shadow-lg"/>
                        <img src={work_2} alt="Career 2" className="md:w-1/3 rounded-lg shadow-lg"/>
                    </div>
                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full text-lg mt-8">
                        View Open Positions
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-8">
                <div className="container mx-auto text-center">
                    <p>&copy; 2025 Rapido. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Start;