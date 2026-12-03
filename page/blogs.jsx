"use client";

import React from 'react'

import ratecalculator from "@/asset/rate-calculator.png";

import { motion } from "framer-motion";

import Image from 'next/image';

import Link from 'next/link';

import aboutmobile from "@/asset/shippment/rate-caluculator.svg";

import bangalore from "@/asset/blog/blog-one.png";

import baggageOne from "@/asset/blog/excess-baggage/baggage-one.png";

import blog3 from "@/asset/blog/blog3.2.png";





const blogs = [

    {

        image: bangalore,

        title: "Moving to Bangalore? Here's the Easiest Way to Transport Your Luggage",

        day: "13",

        month: "Jul",

        year: "2026",

        description:

            "Moving to Bangalore is exciting. A new job, a new college, a fresh start in India's Silicon Valley, the city pulls in lakhs of people every year. But between booking a place to stay, planning your travel, and saying goodbye to your old city, one question quietly stresses everyone out: how do I get all my luggage there without losing my mind?",

        slug: "/blog/moving-to-bangalore-luggage-transport",

        ariaLabel: "Read more about moving to Bangalore luggage transport",

    },

    {

        image: baggageOne,

        title: "How to Avoid Excess Baggage Charges on Domestic Flights in India",

        day: "26",

        month: "Jul",

        year: "2026",

        description:

            "You pack carefully, reach the airport early, and then the check-in scale stops you cold: your bag is 4 kilos over, and you owe more than you paid for half your ticket. Excess baggage charges have quietly become one of the most frustrating costs of flying within India, and most travellers only discover them at the counter when it is too late to do anything about it",

        slug: "/blog/how-to-avoid-excess-baggage-charges-india",

        ariaLabel: "Read more about how to avoid excess baggage charges on domestic flights in India",

    },
    
    {
         image: blog3,

        title: " Luggage Packing Guide for Pickup and Delivery in Bangalore",

        day: "13",

        month: "Nov",

        year: "2026",

        description:

            "Complete luggage packing guide for pickup and delivery in Bangalore. Learn how to pack suitcases, boxes and bags safely before door-to-door luggage pickup with Frisbi",

        slug: "/blog/luggage-packing-guide-bangalore",
        

        ariaLabel: "Read more about moving to Bangalore luggage transport",

    },

    //   {

    //     image: "/blogs/student.jpg",

    //     title: "Why Students Prefer Luggage Transport Services in India",

    //     day: "17",

    //     month: "Jul",

    //     year: "2026",

    //     description:

    //       "Students moving between cities can benefit from affordable luggage transport services.",

    //     slug: "/blog/student-luggage-service",

    //   },

    //   {

    //     image: "/blogs/family.jpg",

    //     title: "Safe & Affordable Parcel Delivery for Families Relocating",

    //     day: "18",

    //     month: "Jul",

    //     year: "2026",

    //     description:

    //       "Relocating with family? Explore cost-effective parcel and luggage transportation solutions.",

    //     slug: "/blog/family-relocation",

    //   },

];



function Blogs() {

    return (

        <div>

            <div className="-mt-24 -mt-16 ">

                <motion.section

                    initial={{ opacity: 0, y: -20 }}

                    whileInView={{ opacity: 1, y: 0 }}

                    transition={{ duration: 0.6 }}

                    viewport={{ once: true }}

                    className="relative w-full h-[460px] md:h-[460px] overflow-hidden  block "

                >

                    {/* Background Image */}

                    <Image

                        src={ratecalculator} // your hero image path

                        alt="About Background"

                        fill

                        priority

                        className="md:object-contain object-cover bg-center"

                    />



                    {/* Gradient Overlay */}

                    {/* <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-blue-700/90"></div> */}



                    {/* CONTENT */}

                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 max-w-3xl mx-auto">

                        <h1 className="text-black text-[32px] font-semibold leading-[44.8px] mb-4 md:text-[36px] md:font-semibold md:leading-[40px]">Luggage Travel Tips & Guides</h1>

                        <p className="text-black/80 text-base md:text-lg">

                            Insights, tips, and guides on luggage transportation, relocation, and hassle-free travel.

                        </p>





                    </div>

                </motion.section>



                {/* mobile section */}

            </div>



            <section className="container mx-auto relative px-4 py-12 md:py-20 sm:px-6 lg:px-8 bg-gray-50">

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

                    {blogs.map((blog, index) => (

                        <div key={index} className="bg-white p-5">

                            {/* Blog Image */}

                            <Image

                                src={blog.image}

                                alt={blog.title}

                                className="w-full md:h-[220px] sm:h-[220px] h-auto object-cover"

                            />



                            {/* Title */}

                            <h3 className="mt-4 text-[24px] font-semibold leading-snug">

                                {blog.title}

                            </h3>



                            {/* Date */}

                            <div className="flex justify-center mt-6">

                                <div className="flex bg-[#013efe] text-white overflow-hidden">

                                    <span className="px-5 py-3 border-r border-white/20">

                                        {blog.day}

                                    </span>

                                    <span className="px-5 py-3 border-r border-white/20">

                                        {blog.month}

                                    </span>

                                    <span className="px-5 py-3">

                                        {blog.year}

                                    </span>

                                </div>

                            </div>



                            {/* Description */}

                            <p className="mt-6 text-gray-700 leading-8 text-[16px]">

                                {blog.description}

                            </p>



                            {/* Read More */}

                            <a

                                href={blog.slug}

                                className="inline-block mt-4 font-semibold text-[#013efe] hover:underline"

                                aria-label={blog.ariaLabel || `Read more about ${blog.title}`}
                            >

                                Read more... <span className="sr-only"> about {blog.title}</span>

                            </a>

                        </div>

                    ))}

                </div>

            </section>





        </div>

    )

}



export default Blogs;