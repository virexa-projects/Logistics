"use client";
import React from 'react';
import blogbg from "@/asset/blog/excess-baggage/blog-bg.jpg";
import luggage from "@/asset/blog/Luggage_pickup.png";
import Image from 'next/image';
import Link from 'next/link';

function LuggagePickupAndDrop() {
    return (
        <main className="bg-white">
            { }
            <section className="relative h-[420px] md:h-[520px] overflow-hidden bg-[#e5e7eb]">
                <Image
                    src={blogbg}
                    alt="Luggage Pickup and Drop to Kempegowda International Airport (BLR) from Anywhere in Bengaluru"
                    fill
                    priority
                    className="object-cover object-right md:object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#e5e7eb]/90 via-[#e5e7eb]/60 to-transparent md:hidden" />

                <div className="relative z-10 h-full flex items-center">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl">
                            <h1 className="text-[#1a1a1a] text-[30px] sm:text-[38px] md:text-[46px] font-semibold leading-[1.2] tracking-tight">
                                Luggage Pickup and Drop to Kempegowda International Airport (BLR) from Anywhere in Bengaluru
                            </h1>

                            <div className="mt-7 inline-flex flex-wrap items-center gap-x-7 gap-y-2 rounded-full bg-white px-7 py-3.5 text-sm md:text-[15px] text-[#1a1a1a] border border-fuchsia-100 shadow-[0_4px_24px_rgba(217,70,239,0.14)]">
                                <span>Relocation Guide</span>
                                <span>Dec 09, 2026</span>
                                <span>0 Comments</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="my-5 mx-auto">
                            <Image
                                src={luggage}
                                alt="You pack carefully"
                                className="rounded-2xl w-full mx-auto"
                            />
                        </div>

                        <div className="pt-10">
                            <p className="text-[16px] text-gray-700 leading-8">Travelling through Bengaluru is exciting, but hauling heavy suitcases through the city's traffic and the long
                                stretch out to the airport is exhausting. Whether you're heading out for a corporate trip, a long-awaited vacation,
                                or flying out to study abroad, dragging multiple bags across town before you even reach the terminal is a needless
                                source of stress.</p>
                            <p className="text-[16px] text-gray-700 leading-8 mt-3"><strong>Luggage pickup and drop to Kempegowda International Airport (BLR)</strong> is the modern, hassle-free way to lighten
                                your load and make travel day genuinely seamless. For travellers who want a service built specifically for{" "}
                                <strong>luggage delivery to Bangalore airport</strong>, dedicated providers like{" "}
                                <Link href="/" className="text-blue-600 hover:underline">Frisbi</Link> offer door-to-door pickup, real-time
                                tracking, and careful handling designed for personal bags — not generic industrial cargo. Once you know how to
                                book pickup and drop in advance, your entire travel day changes from a stressful chore into a breeze.
                            </p>
                            <h2 className="!text-[25px] font-bold text-gray-900 mb-3 mt-8">
                                Why Choose Pickup and Drop Instead of Carrying Your Own Bags
                            </h2>

                            <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                Booking a <strong>luggage pickup and drop service in Bangalore</strong> before your flight gives you a few clear advantages over
                                lugging bags yourself all the way to BLR:
                            </p>
                            <ul className="list-disc space-y-2 text-[16px] text-gray-700 leading-8 mt-6 ms-5">
                                <li>Travel light around the city. Move through Bengaluru's cabs, autos, or airport shuttles without wrestling
                                    heavy, bulky suitcases in and out of the boot.
                                </li>
                                <li>Avoid airport hassles. Skip long check-in queues, heavy lifting at the counter, and the physical strain of
                                    dragging bags from your doorstep to the airport — one of the longest airport commutes of any Indian metro.
                                </li>
                                <li>Sidestep excess baggage fees. Airline excess-baggage charges vary by airline, route and fare, so check
                                    the applicable rate before travelling. Shipping ahead is often cheaper than paying at the check-in counter,
                                    especially if you're carrying 20 kg or more.
                                </li>
                                <li>Complete peace of mind. Your bags are handled by a team that specialises in personal luggage transit —
                                    with sealing, scanning, and tracking — rather than being treated like generic freight
                                </li>
                                <li>Unmatched flexibility. Early-morning and late-night pickup may be available, subject to location and
                                    booking availability — pickup and drop isn't limited to daytime — it covers early-morning and late-night
                                    flights just as easily, so you can attend a last meeting or simply sleep in instead of racing to the airport.

                                </li>
                            </ul>

                        </div>
                    </div>

                    <section className="py-16 lg:py-10">
                        <div className="mx-auto max-w-4xl ">

                            <h2 className="text-[25px] font-bold text-gray-900">
                                Comparing Your Luggage Transit Tiers
                            </h2>

                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                Not every trip needs the same speed or level of care. When planning your pickup and drop to Bangalore airport,
                                match the tier to your timeline and the value of what you're sending:
                            </p>

                            <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                                <table className="min-w-full text-left text-[15px]">
                                    <thead className="bg-blue-600 text-white">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold">Service Tier</th>
                                            <th className="px-6 py-4 font-semibold">Best Suited For</th>
                                            <th className="px-6 py-4 font-semibold">Key Characteristics</th>
                                            <th className="px-6 py-4 font-semibold">Typical Use Case</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 text-gray-700">
                                        {[
                                            [
                                                "Standard Delivery",
                                                "Planned trips, semester breaks, budget-conscious travel",
                                                "Cost-effective, reliable multi-day transit with full tracking and standard insurance",
                                                "Sending extra luggage ahead before your flight",
                                            ],
                                            [
                                                "Express Delivery",
                                                "Last-minute plans, urgent dispatch, late-night flights",
                                                "Faster transit windows, priority handling, rapid turnaround without cutting corners on safety",
                                                "A pickup at 2 AM for a red-eye or early-morning departure",
                                            ],
                                            [
                                                "Premium Delivery",
                                                "High-value gear, fragile items, international shipments",
                                                "End-to-end specialised handling, extra security, dedicated attention",
                                                "Moving expensive electronics or luggage crossing multiple countries",
                                            ],
                                        ].map(([tier, suited, characteristics, useCase]) => (
                                            <tr key={tier} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 font-medium text-gray-900 align-top whitespace-nowrap">
                                                    {tier}
                                                </td>
                                                <td className="px-6 py-4 align-top leading-7">{suited}</td>
                                                <td className="px-6 py-4 align-top leading-7">{characteristics}</td>
                                                <td className="px-6 py-4 align-top leading-7">{useCase}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                            </div>
                            <p className="mt-8 leading-8 text-gray-600 text-[16px]">
                                Not sure which tier fits your trip? Use the{" "}
                                <Link
                                    href="/rate-calculator"
                                    className="text-blue-600 hover:underline"
                                >
                                    Frisbi rate calculator
                                </Link>{" "}
                                to check pricing by pincode in seconds.
                            </p>

                            <div className="pt-3">

                                <h2 className="!text-[25px] font-bold text-gray-900 mb-3 mt-8">
                                    How Does Pickup and Drop to Bangalore Airport Actually Work?
                                </h2>

                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    A dedicated <strong>luggage courier to Bangalore airport</strong> picks up your bags directly from your home, apartment, PG,
                                    hostel, or office anywhere in Bengaluru and delivers them right on schedule to BLR — or to any of the 25,000+
                                    pincodes served across India. A seamless pickup and drop process typically includes:
                                </p>
                                <ul className="list-disc space-y-2 text-[16px] text-gray-700 leading-8 mt-6 ms-5">
                                    <li>Door-to-door pickup: Collection directly from your exact room or doorstep, no drop-off point required.
                                    </li>
                                    <li>Digital tracking: Real-time updates via SMS and WhatsApp so you always know exactly where your
                                        bags are in transit.
                                    </li>
                                    <li>Secure handling: Professional scanning, sealing, and handling designed specifically for suitcases,
                                        backpacks, trolleys, and personal gear.
                                    </li>
                                    <li>Flexible scheduling, including late-night slots: Pickup and delivery windows coordinated closely around
                                        your actual flight departure time — even if that's 1 AM for an international departure.
                                    </li>
                                    <li>A dedicated point of contact: Someone you can actually reach if your plans change, rather than a generic
                                        support queue.
                                    </li>
                                </ul>

                            </div>


                            <div className="mt-8">

                                <h3 className="text-[20px] font-semibold text-gray-900">
                                    A quick word on late-night pickup and drop
                                </h3>

                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    A large share of Kempegowda Airport's international departures — to the Gulf, Southeast Asia, Europe, and the
                                    US — leave well after midnight. Pickup and drop is built to work around this: a verified executive can collect
                                    your bag at 1 or 2 AM, track it live via WhatsApp, and have it delivered to the designated airport delivery point
                                    within the agreed timeline, so a red-eye flight doesn't mean a stressful, sleep-deprived scramble across the city
                                    beforehand.
                                </p>

                            </div>
                            <div className="mt-8">

                                <h3 className="text-[20px] font-semibold text-gray-900">
                                    A quick word on international baggage weight limits
                                </h3>

                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    If you're flying internationally, it's worth knowing that international checked-baggage allowances vary by airline,
                                    fare type and destination. Rather than getting caught out at check-in, it's worth confirming your exact allowance
                                    with your airline before you pack, and shipping any excess ahead with{" "}
                                    <Link href="/premium-delivery" className="text-blue-600 hover:underline">Premium Delivery</Link> instead of paying steep
                                    per-kilo fees at the counter.
                                </p>

                            </div>
                            <div className="pt-3">

                                <h2 className="!text-[25px] font-bold text-gray-900 mb-3 mt-8">
                                    Step-by-Step Guide: How to Send Your Luggage Ahead to BLR Airport
                                </h2>

                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    Ready to try pickup and drop for your next flight out of Kempegowda International Airport? Here's the simple process:
                                </p>
                                <ul className="list-disc space-y-2 text-[16px] text-gray-700 leading-8 mt-6 ms-5">
                                    <li>Choose your delivery service. Pick a provider that specialises in personal luggage transport and covers
                                        your specific area of Bengaluru — check pincode coverage before you book.
                                    </li>
                                    <li>Book your pickup window. Schedule pickup in advance through the provider's online portal or{" "}
                                        <Link href="/rate-calculator" className="text-blue-600 hover:underline">rate calculator</Link>,
                                        timing it to comfortably align with your travel date — including late-night slots if needed.
                                    </li>
                                    <li>Pack and label securely. Zip your bags shut, remove loose straps, and label each one clearly with your
                                        name, phone number, and flight details.
                                    </li>
                                    <li>Hand over at your doorstep. Keep your bags ready when the pickup executive arrives to scan, seal, and
                                        log your shipment, whatever the hour.
                                    </li>
                                    <li>Track and fly. Follow your luggage digitally on the{" "}
                                        <Link href="/track-your-package" className="text-blue-600 hover:underline">tracking page</Link> while you travel to the airport
                                        completely hands-free.
                                    </li>
                                </ul>

                            </div>
                            <div className="pt-3">

                                <h2 className="!text-[25px] font-bold text-gray-900 mb-3 mt-8">
                                    Who Uses Luggage Pickup and Drop to Bangalore Airport?
                                </h2>
                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    Skip the baggage struggle on your next trip out of Kempegowda International Airport. Let a dedicated luggage
                                    pickup and drop service handle the heavy lifting — from your doorstep to the airport/designated delivery point —
                                    with early-morning and late-night pickup available, subject to location and booking availability — while you
                                    enjoy a light, stress-free journey.
                                </p>
                                <p className="text-[18px] text-gray-700 leading-8 mt-6">
                                    <Link href="/rate-calculator" className="text-blue-600 font-semibold hover:underline">
                                        Get a free quote with Frisbi →
                                    </Link>
                                </p>
                            </div>
                        </div>

                    </section>



                    <section className="">
                        <div className="mx-auto max-w-4xl">

                            <div>

                                <h2 className="mt-5 text-[25px] font-bold text-gray-900">
                                    Frequently Asked Questions
                                </h2>

                                <p className="mt-4 text-[16px] text-gray-600">
                                    Find answers to the most common questions about airline excess baggage
                                    charges and luggage delivery services.
                                </p>
                            </div>

                            <div className="mt-12 space-y-4">

                                {/* FAQ 1 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        How early should I book luggage pickup before my BLR flight?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Book Standard Delivery at least 3–4 days ahead to build in a comfortable buffer for transit and city traffic. If
                                        you're short on time, <Link href="/express-delivery" className="text-blue-600 hover:underline">Express Delivery</Link> offers faster turnaround, including same-day pickup in many areas.
                                    </p>
                                </details>

                                {/* FAQ 2 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        Can I book a late-night luggage pickup for an early-morning or red-eye flight?

                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Yes — pickup and drop isn't limited to daytime hours. Late-night and pre-dawn slots are available, which is
                                        useful given how many international departures out of Kempegowda Airport leave between midnight and 5 AM.
                                    </p>
                                </details>

                                {/* FAQ 3 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        Is it cheaper to send luggage ahead than pay excess baggage fees at the airport?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        In most cases, yes. Airline excess baggage charges are often priced per kilo and add up quickly on domestic and
                                        international routes, whereas a luggage delivery service typically charges a flat rate based on weight and distance
                                        — worth checking against your airline's excess baggage rate before you fly.
                                    </p>
                                </details>

                                {/* FAQ 4 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        Does the baggage weight limit change for international flights?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Yes — international checked-baggage allowances vary by airline, fare type and destination. Always confirm the
                                        exact allowance with your airline before packing, and ship any excess ahead instead of paying at check-in.
                                    </p>
                                </details>

                                {/* FAQ 5 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        Can I track my luggage after it's picked up?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Yes. Reputable providers like Frisbi offer real-time tracking with SMS and WhatsApp updates from pickup to
                                        delivery, viewable anytime on the <Link href="/track-your-package" className="text-blue-600 hover:underline">tracking page</Link>.
                                    </p>
                                </details>

                                {/* FAQ 6 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        What should I NOT put in luggage that's being shipped ahead?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Keep your passport, ID, boarding pass, wallet, electronics you need en route, and any medication with you in a
                                        separate bag. For fragile or high-value items in your shipped luggage, choose <Link href="/premium-delivery" className="text-blue-600 hover:underline">Premium Delivery</Link> for extra care.
                                    </p>
                                </details>

                                {/* FAQ 7 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        Does luggage pickup and drop work for both domestic and international flights out of BLR?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Yes — luggage can be sent ahead for both domestic and international departures. Just make sure the provider has
                                        your correct flight number, terminal, and departure time so delivery is timed accurately.

                                    </p>
                                </details>

                            </div>

                        </div>
                    </section>


                </div>
            </section>
        </main>
    )
}

export default LuggagePickupAndDrop
