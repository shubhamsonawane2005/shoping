import React from 'react';
import { ShoppingBag, Users, Globe, ShieldCheck } from 'lucide-react';

const About = () => {
    const stats = [
        { label: 'Happy Customers', value: '100K+' },
        { label: 'Global Stores', value: '50+' },
        { label: 'Products Sold', value: '1M+' },
        { label: 'Team Members', value: '200+' },
    ];

    const values = [
        {
            title: "Quality First",
            description: "We source only the finest materials to ensure every product meets our rigorous standards.",
            icon: <ShieldCheck className="w-8 h-8 text-blue-600" />
        },
        {
            title: "Community Driven",
            description: "Our customers are at the heart of everything we do, inspiring our latest collections.",
            icon: <Users className="w-8 h-8 text-blue-600" />
        },
        {
            title: "Global Reach",
            description: "Shipping to over 120 countries, bringing premium style to your doorstep anywhere.",
            icon: <Globe className="w-8 h-8 text-blue-600" />
        }
    ];

    return (
        <div className="bg-white text-gray-900 font-sans">
            {/* Hero Section */}
            <section className="relative py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Redefining the <span className="text-[#7e4600]">Shopping Experience</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Founded in 2020, we started with a simple mission: to make premium quality products accessible to everyone, everywhere.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-[#cebdb5]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                        {stats.map((stat, index) => (
                            <div key={index}>
                                <p className="text-3xl font-bold">{stat.value}</p>
                                <p className="text-blue-100 text-sm uppercase tracking-wide">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Story & Image Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                    <div className="rounded-2xl overflow-hidden shadow-xl">
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                            alt="Our Workspace"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Our Journey</h2>
                        <p className="text-gray-600 mb-4">
                            What began as a small boutique in a garage has grown into a global community. We believe that shopping should be more than just a transaction; it should be an exploration of style and quality.
                        </p>
                        <p className="text-gray-600 mb-6">
                            Every item in our catalog is handpicked by our expert curators to ensure it aligns with our vision of durability, aesthetics, and sustainability.
                        </p>
                        <button className='flex items-center rounded-md justify-centergap-x-4 bg-[#583101] px-6 py-3 my-4 gap-x-4 active:scale-95
                                    active:rounded-md text-white '>Explore Collaction</button>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold">What We Stand For</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-10">
                        {values.map((value, index) => (
                            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="mb-4">{value.icon}</div>
                                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter/CTA */}
            <section className="py-20">
                <div className="max-w-5xl mx-auto px-6 bg-blue-50 rounded-3xl p-12 text-center">
                    <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
                    <p className="text-gray-600 mb-8">Get the latest updates on new arrivals and exclusive member-only offers.</p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="px-6 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-80"
                        />
                        <button className="bg-gray-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-black transition-colors">
                            Subscribe Now
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;