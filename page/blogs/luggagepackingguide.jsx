"use client";
import React from 'react';
import info from "@/asset/blog/luggage-packing-guide.jpg";
import blogbg from "@/asset/blog/excess-baggage/blog-bg.jpg";
import Image from 'next/image';
import Link from 'next/link';

/* ------------------------------------------------------------------
   TODO: confirm these URLs match your real site routes.
   Only the home page and rate-calculator were visible in the old blog.
------------------------------------------------------------------- */
const LINKS = {
    home: "https://frisbi.in/",
    blog: "https://frisbi.in/blog",
    about: "https://frisbi.in/about-us",
    pickupBangalore: "https://frisbi.in/luggage-pickup-bangalore",
    shippingPolicy: "https://frisbi.in/shipping-policy",
    express: "https://frisbi.in/express-luggage-delivery",
    premium: "https://frisbi.in/premium-luggage-delivery",
    standard: "https://frisbi.in/standard-luggage-delivery",
    individual: "https://frisbi.in/individual-booking",
    corporate: "https://frisbi.in/corporate-luggage-delivery",
    rateCalculator: "https://frisbi.in/rate-calculator",
    book: "https://frisbi.in/book-shipment",
    tracking: "https://frisbi.in/track-luggage",
    contact: "https://frisbi.in/contact-us",
    faq: "https://frisbi.in/faq",
    services: "https://frisbi.in/services",
};

const A = ({ href, children }) => (
    <Link href={href} className="text-blue-600">{children}</Link>
);

/* ------------------------------ DATA ------------------------------ */

const toc = [
    ["what-is", "What is luggage pickup and delivery?"],
    ["why-packing", "Why proper packing matters"],
    ["choose-bag", "Choosing the right bag or box"],
    ["supplies", "Packing supplies to keep ready"],
    ["step-by-step", "Step-by-step guide to pack luggage for delivery"],
    ["different-items", "How to pack different items"],
    ["keep-with-you", "What to keep with you"],
    ["trip-type", "Packing tips by type of trip"],
    ["traveller-type", "Packing tips by type of traveller"],
    ["labelling", "Labelling and identifying your bags"],
    ["checklist", "Packing checklist"],
    ["pickup-day", "Getting ready for pickup day"],
    ["after-arrival", "After your luggage arrives"],
    ["mistakes", "Common packing mistakes to avoid"],
    ["faqs", "Frequently asked questions"],
];

const whyPacking = [
    ["Safety of your items", "Well-packed bags are less likely to get damaged during transit."],
    ["Easy handling", "Balanced, closed and labelled bags are simpler to carry and load."],
    ["Smooth pickup", "When bags are ready on time, the pickup takes only a few minutes."],
    ["Easy unpacking", "Organised bags mean you can find what you need quickly at your destination."],
    ["Peace of mind", "You know you did your part, and your luggage is ready for the journey."],
];

const bagTypes = [
    ["Hard-shell suitcase", "Clothes, shoes, personal items", "Check corners, wheels and lock"],
    ["Soft-shell suitcase", "Clothes, soft goods, everyday items", "Do not overstuff, check zips"],
    ["Carton box", "Books, kitchenware, hostel or PG items", "Use a strong box and seal all edges"],
    ["Duffel bag", "Bedding, gym gear, soft items", "Pack firmly, tie loose straps"],
    ["Backpack", "Light loads and small items", "Secure all pockets and zips"],
];

const supplies = [
    "Strong packing tape for cartons",
    "Small locks or cable ties for suitcases",
    "Zip-lock bags and pouches for small items and liquids",
    "Bubble wrap or old towels for fragile things",
    "Plastic covers or rain covers for soft bags",
    "Markers and label stickers or paper labels",
    "Old newspapers or soft clothes to fill gaps",
];

const steps = [
    ["Start with a Clean, Empty Bag", "Empty the bag fully, wipe the inside and check for old items left behind. Starting fresh helps you use space better and avoid carrying unnecessary weight."],
    ["Decide What You Really Need", "Lay everything out on the bed or floor. Remove items you will not use. One of the biggest benefits of sending bags ahead is that you can pack what you actually need instead of packing around limits, but being organised still helps."],
    ["Place Heavy Items at the Bottom", "Put shoes, books, chargers and other heavy items at the bottom of the bag, close to the wheels. This keeps the bag balanced and stops it from tipping over when it stands upright."],
    ["Protect Fragile Items in the Centre", "Wrap fragile items in towels, sweaters or jackets. Place them in the middle of the bag, surrounded by soft clothes. Keep them away from the outer walls, zips and corners where knocks are more likely."],
    ["Roll or Fold Clothes Neatly", "Rolling clothes saves space and reduces creases. For formal wear like shirts and blazers, fold them flat and place them near the top so they stay smooth."],
    ["Fill Every Gap", "Stuff socks, belts, scarves or small clothes into shoes and into empty corners. A tightly packed bag has less room to shift, and that means fewer chances of damage."],
    ["Use Pouches for Small Items", "Group small items like cables, toiletries and accessories in separate pouches. This keeps things tidy and makes it easier to find them after delivery."],
    ["Do the Press Test", "Once packed, gently press on the bag. If it feels soft and shifts easily, add more filler. If it feels tight and about to burst, remove a few items. A bag that closes easily is usually packed just right."],
    ["Close, Lock and Seal", "Zip the bag fully and add a small lock or cable tie. For carton boxes, tape the top and bottom with a strong cross pattern. Do not leave any flaps open."],
    ["Label and Take Photos", "Add a clear label with your name and phone number. Take one or two photos of the closed bag for your records."],
];

const itemTips = [
    ["Clothes", "Group clothes by type or by person: daily wear, formal wear, winter wear and so on. Use zip-lock bags or packing pouches to keep each group together. This also makes unpacking much easier."],
    ["Shoes and Footwear", "Clean your shoes and let them dry. Put each pair in a cloth bag or a plastic cover so dirt does not spread to your clothes. Place them at the bottom or along the sides of the bag, and fill the insides with socks."],
    ["Toiletries and Liquids", "Keep bottles in sealed pouches or zip-lock bags. Make sure lids are tight, and where possible, place a small piece of plastic under the cap before closing to reduce leaks. Keep liquids away from clothes and electronics."],
    ["Electronics and Gadgets", "Wrap chargers, cables and small gadgets in soft cloth and store them together in a pouch. Place them in the middle of the bag. If you are sending larger electronics, use a strong box and add enough padding on all sides. Keep expensive or daily-use devices with you."],
    ["Books and Study Material", "Books are heavy, so pack them in small, strong cartons instead of one large box. Spread the weight evenly and fill any gaps with paper. Students shifting between home and hostel will find this especially useful."],
    ["Kitchen Items and Utensils", "Wrap glass, steel and ceramic items separately. Place soft cloth or newspaper between each piece. Pack lids and small parts in a pouch and tape it to the inside of the box."],
    ["Bedding, Blankets and Soft Items", "Compress bedding neatly and pack it in a duffel bag or a large soft bag. You can also use soft items as padding around fragile things inside a suitcase or box."],
    ["Sports and Hobby Gear", "Items like racquets, yoga mats, musical accessories or cameras need extra care. Use their own covers where possible and add padding. Tell the pickup team if something needs special handling."],
];

const keepWithYou = [
    "ID proofs, tickets and important documents",
    "Cash, jewellery and other valuables",
    "Laptop, phone, power bank and travel chargers",
    "Daily medicines and health essentials",
    "One change of clothes and basic toiletries",
    "Keys and lock codes for your bags",
];

const labelling = [
    "Write your name, phone number and destination address on a label outside the bag.",
    "Place a second copy inside the bag in case the outer label gets damaged.",
    "Number multiple bags (for example, 1 of 3, 2 of 3, 3 of 3).",
    "Add a coloured ribbon or tag so you can spot your bag quickly.",
    "Remove old airline or travel tags that may confuse handlers.",
    "Keep a note of the contact person at the destination.",
];

const checklist = [
    "Bag or box is strong, clean and in good condition",
    "Heavy items are at the bottom",
    "Fragile items are wrapped and placed in the centre",
    "All empty gaps are filled",
    "Liquids are sealed in pouches",
    "Bag closes easily without forcing",
    "Lock or cable tie is added",
    "Labels are attached inside and outside",
    "Photos of closed bags are taken",
    "Documents, valuables and medicines are with you",
    "Pickup address and contact number are confirmed",
];

const afterArrival = [
    "Check that the number of bags matches your list.",
    "Look at the outside of each bag for any visible marks or damage.",
    "Open the bags and check your items against your packing list.",
    "If you notice any issue, contact support right away with your photos.",
];

const mistakes = [
    ["Overstuffing", "A bag that is too full can burst at the seams or damage the zip."],
    ["Leaving empty space", "Loose items shift and knock against each other."],
    ["Packing heavy items on top", "They can crush lighter things below."],
    ["Skipping labels", "A bag without a clear label is hard to identify."],
    ["Using weak or old boxes", "Soft, torn cartons may not survive transit."],
    ["Packing valuables and documents", "Keep them with you."],
    ["Forgetting the lock code or key", "Note it down or keep the key with you."],
    ["Packing at the last minute", "Rushed packing leads to missed items and poor protection."],
    ["Not reading the policy", "Restricted items can cause delays."],
];

const faqs = [
    ["How do I pack a suitcase for luggage delivery in Bangalore?", "Place heavy items at the bottom, wrap fragile items in soft clothes, fill every gap, close and lock the bag, and label it inside and outside with your name and phone number."],
    ["Is it better to send luggage in a suitcase or a carton box?", "Both work well. Suitcases suit clothes and personal items, while carton boxes are better for books, kitchen items and hostel or PG moves. Frisbi also offers professional packing using sturdy boxes if you need help."],
    ["Should I lock my bag before pickup?", "Yes, a small lock or cable tie is a good idea. Keep the key or code with you so you can open the bag after delivery."],
    ["What should I keep with me instead of packing it?", "Keep documents, ID proofs, tickets, cash, jewellery, daily medicines and travel electronics with you. Check the shipping policy for restricted items."],
    ["Can I send more than one bag?", "Yes. Number each bag, like Bag 1 of 3, and label every piece so all your bags stay together."],
    ["Can I track my luggage after pickup?", "Yes. Frisbi offers live tracking from pickup to delivery, along with SMS and WhatsApp updates. Visit the tracking page to follow your shipment."],
    ["Can I book a last-minute luggage pickup?", "Yes. Express and Premium options are built for last-minute plans, and same-day pickups are available."],
    ["Does Frisbi deliver outside Bangalore?", "Yes. Frisbi delivers across 25,000+ PIN codes in India, so you can send bags from Bangalore to other cities and towns. Visit our services page to learn more."],
];

/* --------------------------- SMALL PIECES --------------------------- */

const H2 = ({ id, children }) => (
    <h2 id={id} className="text-[25px] font-bold text-gray-900 mb-3 mt-10 scroll-mt-24">
        {children}
    </h2>
);

const H3 = ({ children }) => (
    <h3 className="!text-[20px] font-semibold text-gray-900 mt-6">{children}</h3>
);

const P = ({ children, className = "mt-4" }) => (
    <p className={`text-[16px] text-gray-700 leading-8 ${className}`}>{children}</p>
);

const Bullets = ({ items }) => (
    <ul className="mt-4 list-disc pl-6 space-y-2 text-[16px] text-gray-700 leading-8">
        {items.map((t, i) => <li key={i}>{t}</li>)}
    </ul>
);

const Callout = ({ children, tone = "bg-[#f6f8ff]" }) => (
    <div className={`mt-8 rounded-2xl border-l-4 border-[#013efe] ${tone} p-6`}>
        <p className="text-[16px] leading-8 text-gray-700">{children}</p>
    </div>
);

/* ------------------------------ PAGE ------------------------------ */

function LuggagePackingGuideBangalore() {
    return (
        <main className="bg-white">
            {/* Hero */}
            <section className="relative h-[420px] md:h-[520px] overflow-hidden bg-[#e5e7eb]">
                <Image
                    src={blogbg}
                    alt="Luggage packing guide for pickup and delivery in Bangalore"
                    fill
                    priority
                    className="object-cover object-right md:object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#e5e7eb]/90 via-[#e5e7eb]/60 to-transparent md:hidden" />

                <div className="relative z-10 h-full flex items-center">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl">
                            <h1 className="text-[#1a1a1a] text-[30px] sm:text-[38px] md:text-[46px] font-semibold leading-[1.2] tracking-tight">
                                Luggage Packing Guide for Pickup and Delivery in Bangalore: How to Pack Your Bags Safely
                            </h1>

                            <div className="mt-7 inline-flex flex-wrap items-center gap-x-7 gap-y-2 rounded-full bg-white px-7 py-3.5 text-sm md:text-[15px] text-[#1a1a1a] border border-fuchsia-100 shadow-[0_4px_24px_rgba(217,70,239,0.14)]">
                                <span>Travel &amp; Packing Tips</span>
                                <span>November 13, 2026</span>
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
                                src={info}
                                alt="Packing a suitcase for luggage delivery"
                                className="rounded-2xl w-full mx-auto"
                            />
                        </div>
                        {/* Intro */}
                        <p className="text-[16px] text-gray-700 leading-8">
                            Travelling with heavy bags is tiring. Long queues, crowded stations, stairs, cabs and airport counters can turn a simple trip into a stressful one. That is why more people now send their bags ahead and travel hands-free. But there is one thing that decides how smooth this experience will be: <strong>how well your luggage is packed</strong>.
                        </p>
                        <P>
                            This luggage packing guide for pickup and delivery in Bangalore covers everything in one place. You will learn what to pack, how to pack it, which bag or box to choose, what to keep with you, and how to get ready for pickup day. Whether you are a student, a working professional, a family or a team, these tips are easy to follow and work for almost every trip.
                        </P>
                        <P>
                            When your bags are ready, you can book <A href={LINKS.pickupBangalore}>luggage pickup in Bangalore</A> from your doorstep, and Frisbi will take care of the rest.
                        </P>

                        {/* Table of contents */}
                        <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6">
                            <h2 className="!text-[20px] font-semibold text-gray-900">What&apos;s inside this guide</h2>
                            <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-gray-700">
                                {toc.map(([id, label]) => (
                                    <li key={id}>
                                        <a href={`#${id}`} className="text-blue-600 hover:underline">{label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* What is */}
                        <H2 id="what-is">What Is Luggage Pickup and Delivery?</H2>
                        <P className="">
                            Luggage pickup and delivery is a simple service where a professional team collects your bags from your home, hostel, PG, office or hotel and delivers them safely to your destination. You do not have to carry heavy suitcases through traffic, railway stations or airports.
                        </P>
                        <P>
                            With a door to door luggage delivery service in Bangalore, the process is easy. You get a quote, schedule a pickup, hand over your bags, track them online and receive them at the destination. If you want to understand the full process, you can read more about <A href={LINKS.about}>Frisbi and how the service works</A>.
                        </P>
                        <P>
                            People use this service for many reasons: flying without excess baggage, moving to a new city, going home during semester breaks, sending items for events, or simply travelling without the burden of heavy bags.
                        </P>

                        {/* Why packing matters */}
                        <H2 id="why-packing">Why Proper Packing Matters Before Luggage Delivery</H2>
                        <P className="">
                            Your bag goes through several stages: pickup, loading, sorting, transit and final delivery. At each stage it may be lifted, stacked, moved and carried. Good packing protects your belongings through all of it.
                        </P>
                        <P>Here is what proper packing helps you with:</P>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                            {whyPacking.map(([title, text]) => (
                                <div key={title} className="rounded-2xl border-l-4 border-[#013efe] bg-[#f6f8ff] p-6">
                                    <h3 className="!text-[19px] font-semibold text-gray-900">{title}</h3>
                                    <p className="mt-2.5 text-[15px] leading-7 text-gray-700">{text}</p>
                                </div>
                            ))}
                        </div>

                        <P>
                            Even the best service works better when the packing is done right. That is why every traveller should learn how to pack luggage for delivery before booking a pickup.
                        </P>

                        {/* Choosing bag */}
                        <H2 id="choose-bag">Choosing the Right Bag or Box for Luggage Delivery</H2>
                        <P className="">
                            The first step is choosing the right container. Not every bag is suitable for transit, so take a few minutes to check what you have.
                        </P>

                        <H3>Suitcases and Trolley Bags</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Hard-shell and strong soft-shell suitcases are great for clothes, footwear and personal items. Before packing, check the zips, wheels, handles and corners. A suitcase with a broken zip or loose wheel may not hold up well during transit.
                        </p>

                        <H3>Carton Boxes</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Cartons are ideal for books, kitchen items, small appliances, decor and hostel or PG shifting. Use strong, clean boxes that are not soft or torn. Seal all edges with good quality tape. If you do not have boxes, Frisbi offers professional packing using sturdy boxes that you can request while booking.
                        </p>

                        <H3>Duffel Bags and Backpacks</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            These work well for softer items like clothes, bedding and sports gear. Pack them firmly so they keep their shape, and avoid loose or dangling straps that can get caught during handling.
                        </p>

                        {/* Table */}
                        <div className="mt-10 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                            <table className="min-w-full text-left">
                                <thead className="bg-blue-600 text-white">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">Bag type</th>
                                        <th className="px-6 py-4 font-semibold">Best for</th>
                                        <th className="px-6 py-4 font-semibold">Keep in mind</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {bagTypes.map(([type, best, note]) => (
                                        <tr key={type} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium">{type}</td>
                                            <td className="px-6 py-4">{best}</td>
                                            <td className="px-6 py-4">{note}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Supplies */}
                        <H2 id="supplies">Packing Supplies to Keep Ready</H2>
                        <P className="">
                            You do not need anything fancy. A few basic supplies make packing much easier:
                        </P>
                        <Bullets items={supplies} />
                        <P>
                            Arranging these in advance saves time and stops last-minute running around on the day of pickup.
                        </P>

                        {/* Steps */}
                        <H2 id="step-by-step">Step-by-Step Guide: How to Pack a Suitcase for Courier or Luggage Delivery</H2>
                        <P className="">
                            Follow this simple method to pack your bag safely and neatly. It works for both short trips and long moves.
                        </P>

                        {steps.map(([title, text], i) => (
                            <div key={title} className="mt-6">
                                <H3>Step {i + 1}: {title}</H3>
                                <p className="mt-3 leading-8 text-gray-600">{text}</p>
                            </div>
                        ))}

                        <Callout>
                            <strong>Quick tip:</strong> Pack your bag a day before pickup if you can. It gives you time to fix mistakes, remember missing items and avoid last-minute stress.
                        </Callout>

                        {/* Different items */}
                        <H2 id="different-items">How to Pack Different Items for Luggage Delivery</H2>
                        {itemTips.map(([title, text]) => (
                            <div key={title} className="mt-6">
                                <H3>{title}</H3>
                                <p className="mt-3 leading-8 text-gray-600">{text}</p>
                            </div>
                        ))}

                        {/* Keep with you */}
                        <H2 id="keep-with-you">What to Keep With You Instead of Packing</H2>
                        <P className="">
                            Some things are better kept in your personal bag, even when your luggage is travelling separately:
                        </P>
                        <Bullets items={keepWithYou} />
                        <P>
                            Also read our <A href={LINKS.shippingPolicy}>shipping policy</A> to know which items are restricted and should not be packed at all. This helps avoid delays and keeps every shipment safe.
                        </P>

                        {/* Trip type */}
                        <H2 id="trip-type">Packing Tips by Type of Trip</H2>

                        <H3>Sending Luggage Ahead of a Flight</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Flying from Bangalore and want to skip excess baggage stress? Pack your main bags for delivery and travel with just a cabin bag. Many people use luggage delivery for flights from Bangalore to arrive at the airport without dragging heavy suitcases. Keep your ID, ticket and essentials in your hand luggage.
                        </p>

                        <H3>Travelling by Train or Bus</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Long-distance journeys are far more comfortable without heavy bags to lift onto racks. Send your main luggage ahead and carry only a small bag with water, snacks, charger and a change of clothes.
                        </p>

                        <H3>Moving to a New City</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Relocating for a job or study? Pack in stages. Start with off-season and rarely used items, and keep daily essentials for last. Number your boxes so you know exactly how many to expect.
                        </p>

                        <H3>Semester Breaks and Hostel Moves</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Students can pack bedding, books and clothes in separate bags or boxes. Label each one clearly, like &quot;Books&quot; or &quot;Clothes,&quot; so unpacking at home or in the hostel is quick.
                        </p>

                        <H3>Holiday and Long Vacations</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Going on a long holiday? Send your bags ahead to your hotel or home and enjoy the journey without hauling luggage. Keep sightseeing essentials with you.
                        </p>

                        <H3>Last-Minute Plans</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Plans change, and that is okay. If time is short, choose <A href={LINKS.express}>express luggage delivery</A> for faster movement. If you want extra care for special belongings, take a look at our <A href={LINKS.premium}>premium delivery service</A>. For trips you have planned early, <A href={LINKS.standard}>standard delivery</A> is a reliable and simple option.
                        </p>

                        {/* Traveller type */}
                        <H2 id="traveller-type">Packing Tips by Type of Traveller</H2>

                        <H3>For Students</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Students often carry a mix of clothes, books, bedding and kitchen basics. Use suitcases for clothes and cartons for heavy or bulky items. If you are looking for a luggage delivery service for students in Bangalore, plan your pickup a few days in advance so you have time to pack calmly. You can check pickup options through our <A href={LINKS.individual}>individual booking page</A>.
                        </p>

                        <H3>For Families</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Give each family member their own bag or box and number every piece, like Bag 1 of 5. Pack children&apos;s essentials, snacks and comfort items in a small bag that stays with you. Take photos of all closed bags before pickup.
                        </p>

                        <H3>For Working Professionals</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Keep work clothes together and pack formal wear on top so it stays neat. Store laptops, documents and important accessories in your personal bag. If you travel often, keep a ready-to-go packing pouch for chargers and toiletries.
                        </p>

                        <H3>For Teams, Events and Corporate Trips</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Sending bags for a team, conference or company offsite? Label each bag with the name of the employee or guest, and keep a shared list with all names, contact numbers and destinations. Businesses can use our <A href={LINKS.corporate}>corporate luggage delivery</A> option to manage multiple pickups and drops without confusion.
                        </p>

                        {/* Labelling */}
                        <H2 id="labelling">Labelling and Identifying Your Bags</H2>
                        <P className="">
                            A clear label is a small step that makes a big difference. Here is what to do:
                        </P>
                        <Bullets items={labelling} />

                        {/* Checklist */}
                        <H2 id="checklist">Luggage Packing Checklist for Delivery</H2>
                        <P className="">Use this quick list before you book or hand over your bags:</P>
                        <ul className="mt-4 space-y-2 text-[16px] text-gray-700 leading-8">
                            {checklist.map((t, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <span aria-hidden="true">☐</span>
                                    <span>{t}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Pickup day */}
                        <H2 id="pickup-day">Getting Ready for Pickup Day</H2>

                        <H3>Check the Price and Book Your Slot</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Use the <A href={LINKS.rateCalculator}>rate calculator</A> by entering your pickup and drop PIN codes to get an idea before booking. When you are ready, <A href={LINKS.book}>book your shipment online</A> in a few simple steps and choose a pickup time that works for you.
                        </p>

                        <H3>Keep Everything Ready at the Door</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Have your bags packed, closed and labelled before the team arrives. Keep your phone nearby and make sure someone is available at the pickup address to hand over the luggage.
                        </p>

                        <H3>Confirm the Pickup</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            At handover, the team scans, seals and confirms the pickup. Take a moment to check the number of bags and make sure everything has been noted.
                        </p>

                        <H3>Track Your Luggage</H3>
                        <p className="mt-3 leading-8 text-gray-600">
                            Once your luggage is on its way, follow it any time on our <A href={LINKS.tracking}>luggage tracking page</A>. You also receive SMS and WhatsApp updates until delivery.
                        </p>

                        {/* After arrival */}
                        <H2 id="after-arrival">After Your Luggage Arrives</H2>
                        <P className="">
                            Once your bags reach the destination, take a few minutes to verify everything:
                        </P>
                        <Bullets items={afterArrival} />

                        {/* Mistakes */}
                        <H2 id="mistakes">Common Packing Mistakes to Avoid</H2>
                        <P className="">
                            Avoid these simple errors to keep your bags safe during transit:
                        </P>
                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                            {mistakes.map(([title, text]) => (
                                <div key={title} className="rounded-2xl border-l-4 border-[#013efe] bg-[#f6f8ff] p-6">
                                    <h3 className="!text-[19px] font-semibold text-gray-900">{title}</h3>
                                    <p className="mt-2.5 text-[15px] leading-7 text-gray-700">{text}</p>
                                </div>
                            ))}
                        </div>

                        {/* FAQs */}
                        <H2 id="faqs">Frequently Asked Questions</H2>
                        <div className="mt-6 space-y-6">
                            {faqs.map(([question, answer]) => (
                                <div key={question} className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                                    <h3 className="!text-[20px] font-semibold text-gray-900">{question}</h3>
                                    <p className="mt-2 text-gray-600 leading-8">{answer}</p>
                                </div>
                            ))}
                        </div>

                        {/* Closing CTA */}
                        <Callout>
                            Ready to travel hands-free? Check your route on our <A href={LINKS.rateCalculator}>rate calculator</A>, <A href={LINKS.book}>book your luggage pickup</A>, or <A href={LINKS.contact}>contact our team</A> if you have questions before pickup day.
                        </Callout>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default LuggagePackingGuideBangalore;