"use client";
import React from 'react';
import blogbg from "@/asset/blog/excess-baggage/blog-bg.jpg";
import Cover from "@/asset/blog/Blog5CoverImg.png";
import table from "@/asset/blog/Blog5Img1.png";
import table2 from "@/asset/blog/Blog5Img2.png";
import table3 from "@/asset/blog/Blog5Img3.png";
import Image from 'next/image';
import Link from 'next/link';

function StandardVsPremium() {
    return (
        <main className="bg-white">
            { }
            <section className="relative h-[420px] md:h-[520px] overflow-hidden bg-[#e5e7eb]">
                <Image
                    src={blogbg}
                    alt=" Standard vs Express vs Premium Luggage Delivery: Which Service Fits Your Trip?"
                    fill
                    priority
                    className="object-cover object-right md:object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#e5e7eb]/90 via-[#e5e7eb]/60 to-transparent md:hidden" />

                <div className="relative z-10 h-full flex items-center">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl">
                            <h1 className="text-[#1a1a1a] text-[30px] sm:text-[38px] md:text-[46px] font-semibold leading-[1.2] tracking-tight">
                                Standard vs Express vs Premium Luggage Delivery: Which Service Fits Your Trip?
                            </h1>

                            <div className="mt-7 inline-flex flex-wrap items-center gap-x-7 gap-y-2 rounded-full bg-white px-7 py-3.5 text-sm md:text-[15px] text-[#1a1a1a] border border-fuchsia-100 shadow-[0_4px_24px_rgba(217,70,239,0.14)]">
                                <span>Relocation Guide</span>
                                <span>Dec 11, 2026</span>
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
                                src={Cover}
                                alt="You pack carefully"
                                className="rounded-2xl w-full mx-auto"
                            />
                        </div>

                        <div className="pt-10">
                            <p className="text-[16px] text-gray-700 leading-8">Dragging two heavy bags through a metro, a cab queue and an airport check-in is nobody’s
                                idea of a good start to a trip. That is why more travellers in Bangalore now send their
                                luggage ahead instead of carrying it. Once you decide to book, though, a second question
                                appears: Standard, Express or Premium?
                            </p>
                            <p className="text-[16px] text-gray-700 leading-8 mt-3">It matters more than it looks. Pick a service that is slower than your plans allow and your
                                bags may arrive after you need them. Pick one that is faster or more premium than you
                                need and you pay for speed or handling you never use. The right choice depends on three
                                things: how soon your bags need to arrive, how much care they need, and what you want to
                                spend.
                            </p>
                            <p className="text-[16px] text-gray-700 leading-8 mt-3">This guide explains how standard vs express vs premium luggage delivery differ, who each
                                option suits, and what to check before you book. Along the way you will find a few simple
                                graphics to help you decide, and at any point you can{" "}
                                <Link href="/rate-calculator" className="text-blue-600 hover:underline">
                                    check your luggage delivery cost
                                </Link>{" "}
                                for your own route and bag size.
                            </p>
                            <h2 className="!text-[25px] font-bold text-gray-900 mb-3 mt-8">
                                How Door-to-Door Luggage Delivery Works
                            </h2>

                            <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                Before comparing the three options, it helps to know what the process looks like. Frisbi
                                describes a simple five-step flow, and it is the same whichever speed you choose. You start
                                with an instant quote, schedule a pickup, hand over your luggage, track it on the way and
                                receive it at the destination
                            </p>
                            <div className="my-5 mx-auto">
                                <Image
                                    src={table}
                                    alt="You pack carefully"
                                    className="rounded-2xl w-full mx-auto"
                                />
                            </div>

                            <h2 className="text-[25px] font-bold text-gray-900  mt-12">
                                The five steps of Frisbi’s door-to-door luggage delivery process
                            </h2>

                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                The first step is worth pausing on. Frisbi lets you see the price before you commit, so you
                                are never booking blind. At pickup, the team scans, seals and confirms your luggage, which
                                gives you a clear record of the moment your bags were handed over. From there you can
                                follow progress in real time, and Frisbi sends SMS and WhatsApp alerts along the way.
                            </p>

                        </div>
                    </div>

                    <section className="py-16 lg:py-10">
                        <div className="mx-auto max-w-4xl ">
                            <h2 className="text-[25px] font-bold text-gray-900 mt-12">
                                What Is Standard Luggage Delivery?
                            </h2>

                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                <Link href="/standard-delivery" className="text-blue-600 hover:underline">
                                    Standard Delivery
                                </Link>{" "}
                                is Frisbi’s planned-ahead, cost-effective option. Your bags are picked up
                                from your doorstep and delivered with barcode tracking, sealed bags and trained handlers.
                                Frisbi shows the price upfront before you book, and the service page promises no hidden
                                charges and shipment updates at every movement.
                            </p>
                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                Frisbi’s Standard page names students, families, working professionals, frequent travellers,
                                hostel and PG residents, first-time movers and senior citizens as the people who get the
                                most value from it. What these groups share is flexibility. They know their dates early
                                enough that a faster service would not change much, so they can put the saving to better
                                use
                            </p>
                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                Think of Standard as the sensible default. If nothing about your plans is urgent and your
                                luggage is ordinary, there is little reason to pay for more speed or handling than you need.
                                The main discipline it asks of you is planning: book early, and ask for the expected timeline
                                when you confirm, because the website does not publish a fixed one for Standard.
                            </p>

                            <h2 className="text-[25px] font-bold text-gray-900 mt-12">
                                What Is Express Luggage Delivery?
                            </h2>

                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                <Link href="/express-delivery" className="text-blue-600 hover:underline">
                                    Express Delivery
                                </Link>{" "}
                                is the priority option for when time is tight. Frisbi states that Express
                                luggage is delivered within 3 to 5 days, with priority pickup and delivery, flexible
                                scheduling, higher handling care and minimal transit delays. Live tracking and proof of
                                delivery are part of the service, so you can see when the bags reach the door
                            </p>
                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                The situations Frisbi lists are practical ones: pilgrimage trips with fixed travel dates, tourist
                                bookings with hotel check-ins, work transfers that need quick luggage movement, and
                                festival visits with family timelines. In every one of these, the date matters more than a
                                small saving on price. Missing it means a missed ceremony, a hotel arrival with no bags, or
                                a work trip without the right equipment.
                            </p>
                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                Express is also the realistic choice when you are booking later than you would like. The
                                homepage notes that same-day pickups are available for last-minute plans, which is useful
                                if you only decide a day or two before travelling that you do not want to carry everything.
                                Availability will depend on your route, so check when you request your estimate.
                            </p>

                            <h2 className="text-[25px] font-bold text-gray-900 mt-12">
                                What Is Premium Luggage Delivery?
                            </h2>

                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                <Link href="/premium-delivery" className="text-blue-600 hover:underline">
                                    Premium Delivery
                                </Link>{" "}
                                is Frisbi’s white-glove service. The homepage describes it as end-to-end
                                care for deliveries you would rather not think twice about, and the service page positions it
                                for valuable baggage, heavy gear and sensitive items. The homepage also groups Premium
                                with Express as an option for last-minute plans, since both are meant to get luggage moving
                                quickly.
                            </p>
                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                What sets Premium apart is the promise of attention rather than speed. It suits the
                                shipment where a scratch, a knock or a delay would matter more than the extra cost:
                                expensive equipment, delicate items or a bag that is simply too important to leave to
                                chance.
                            </p>
                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                Now that you know what each option offers, you can{" "}
                                <Link href="/rate-calculator" className="text-blue-600 hover:underline">
                                    explore the available luggage delivery options
                                </Link>{" "}
                                and see how the speed you choose changes your estimate.
                            </p>

                            <h2 className="text-[25px] font-bold text-gray-900 mt-12">
                                Key Differences Between Standard, Express and Premium Delivery
                            </h2>

                            <p className="mt-4 text-[16px] leading-8 text-gray-600">
                                The simplest way to understand the three services is to ask what each is built around.
                                Standard is built around budget and planning, Express around time, and Premium around
                                care. The graphic below sums that up, using only how Frisbi describes each service.
                            </p>
                            <div className="my-5 mx-auto">
                                <Image
                                    src={table2}
                                    alt="You pack carefully"
                                    className="rounded-2xl w-full mx-auto"
                                />
                            </div>
                            <p className="text-[18px] font-bold text-gray-900  mt-8">
                                What Standard, Express and Premium luggage delivery are each built around
                            </p>
                            <p className="text-[18px] font-bold text-gray-900  mt-3">
                                The table below adds the finer detail. Where the website does not say, the cell tells you to
                                confirm rather than guess.
                            </p>


                            <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                                <table className="min-w-full text-left text-[15px]">
                                    <thead className="bg-blue-600 text-white">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold"></th>
                                            <th className="px-6 py-4 font-semibold">Standard </th>
                                            <th className="px-6 py-4 font-semibold">Express</th>
                                            <th className="px-6 py-4 font-semibold">Premium</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 text-gray-700">
                                        {[
                                            [
                                                "Best for",
                                                "Trips and moves planned ahead",
                                                "Fixed dates and tighter timelines",
                                                "Valuable, heavy or sensitive items",
                                            ],
                                            [
                                                "Speed",
                                                "Confirm the timeline at booking",
                                                "Within 3 to 5 days, per Frisbi",
                                                "Confirm with Frisbi",
                                            ],
                                            [
                                                "Handling",
                                                "Careful handling, trained delivery partners, sealed bags",
                                                "Higher handling care, minimal transit delays",
                                                "White-glove care",
                                            ],
                                            [
                                                "Tracking",
                                                "Barcode tracking and shipment updates",
                                                "Live tracking and proof of delivery",
                                                "Confirm with Frisbi",
                                            ],
                                            [
                                                "Pricing",
                                                "Upfront, no hidden charges",
                                                "Check with the calculator",
                                                "Check with the calculator",
                                            ],
                                        ].map(([feature, standard, express, premium]) => (
                                            <tr key={feature} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 font-semibold text-gray-900 align-top whitespace-nowrap">
                                                    {feature}
                                                </td>
                                                <td className="px-6 py-4 align-top leading-7">{standard}</td>
                                                <td className="px-6 py-4 align-top leading-7">{express}</td>
                                                <td className="px-6 py-4 align-top leading-7">{premium}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                            </div>
                            <p className="mt-8 leading-8 text-gray-600 text-[16px]">
                                It is tempting to read the three as good, better and best, but that is not the right way to
                                think about them. A student sending textbooks home on a planned date gains nothing from
                                white-glove handling, and a traveller with a fixed hotel check-in gains little from the
                                cheapest, slowest option. The best service is the one that matches your timeline and your
                                luggage, which is why the next section starts with your situation rather than the service
                                names.
                            </p>

                            <div className="pt-3">

                                <h2 className="!text-[25px] font-bold text-gray-900 mb-3 mt-8">
                                    Which Luggage Delivery Option Is Best for You?
                                </h2>

                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    If you would rather follow a quick path to an answer, the flowchart below works through
                                    the two questions that matter most: what you are sending, and how soon you need it to
                                    arrive.
                                </p>
                                <div className="my-5 mx-auto">
                                    <Image
                                        src={table3}
                                        alt="You pack carefully"
                                        className="rounded-2xl w-full mx-auto"
                                    />
                                </div>
                                <p className="text-[16px] text-gray-700 leading-8 mt-8">
                                    A simple chart for choosing between Standard, Express and Premium luggage delivery
                                </p>
                                <p className="text-[16px] text-gray-700 leading-8 mt-2">
                                    The chart is deliberately simple, and real plans are rarely so neat. The sections below
                                    describe the situations behind each answer, so you can see where your own trip fits.
                                </p>
                            </div>


                            <div className="mt-8">

                                <h3 className="text-[20px] font-semibold text-gray-900">
                                    When Should You Choose Standard Delivery?
                                </h3>

                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    Choose Standard when you know your dates and can send bags ahead. Picture a student
                                    moving from a hostel to home for a semester break, with a train a week away and three
                                    bags that do not need to be anywhere in particular until she arrives. Or a family sending
                                    extra suitcases ahead of a holiday so that the airport check-in is just the four of them and
                                    their hand baggage. Or someone relocating to a new city who would rather have their
                                    belongings follow in a few days than carry them on the journey.
                                </p>
                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    In all of these, time is on your side, and Standard converts that into a lower bill. If your
                                    priority is cost and your bags are not needed immediately, it is usually the sensible starting
                                    point. The best habit is to book as early as your plans allow. The earlier you schedule
                                    pickup, the more room you have if something changes, and the less you need to worry
                                    about the timeline.
                                </p>
                            </div>

                            <div className="mt-8">

                                <h3 className="text-[20px] font-semibold text-gray-900">
                                    When Is Express Delivery the Better Option?
                                </h3>

                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    Choose Express when a date is fixed and missing it would cause real trouble. Imagine a
                                    pilgrimage with a set schedule, where the family is travelling on a particular day and the
                                    bags need to be at the destination before them. Or a work transfer where a colleague needs
                                    equipment and clothes at the new location by a specific day. Or a tourist booking where you
                                    would like your luggage to be waiting at the hotel so that you can check in and head
                                    straight out.
                                </p>
                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    Express is also the safer choice when you realise late that you do not want to carry
                                    everything. A faster service gives you a realistic chance of getting the bags moving in time,
                                    where Standard might not. If you are unsure whether it is worth the difference, run your
                                    pickup and drop PIN codes through the{" "}
                                    <Link href="/rate-calculator" className="text-blue-600 hover:underline">
                                        calculator to get an estimate for your luggage delivery
                                    </Link>{" "}
                                    at each speed. Seeing the two numbers side by side usually settles the question.
                                </p>
                            </div>


                            <div className="mt-8">

                                <h3 className="text-[20px] font-semibold text-gray-900">
                                    Who Should Consider Premium Delivery?
                                </h3>

                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    Premium is for people who care more about how the bags are handled than about the price.
                                    If your luggage holds expensive equipment, delicate items or unusually heavy gear, whiteglove handling may be worth the extra cost. It also suits anyone who wants a high level of
                                    care and does not want to think twice about the shipment once it has been handed over.
                                </p>
                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    Because Premium details are not fully published, ask a few questions before you book:
                                    what is included, how the bags are handled, how tracking works, and what coverage
                                    applies if something goes wrong. A reputable provider will be happy to answer, and the
                                    answers will help you decide whether the extra cost is justified for your particular
                                    shipment.
                                </p>
                            </div>

                            <div className="mt-8">

                                <h3 className="text-[20px] font-semibold text-gray-900">
                                    What If You Are Still Not Sure?
                                </h3>

                                <p className="text-[16px] text-gray-700 leading-8 mt-6">
                                    If you are stuck between two options, the most useful step is to price both. Differences that
                                    look large in the abstract can turn out to be modest once your route and bag size are
                                    entered, and the reverse is also true. Frisbi’s calculator lets you change the delivery speed
                                    while keeping everything else the same, so you can compare Standard, Express and
                                    Premium for the same bag and the same journey in a few minutes.
                                </p>
                            </div>

                            <div className="mt-8">

                                <h2 className="text-[25px] font-bold text-gray-900">
                                    Why Door-to-Door Luggage Delivery Beats Carrying Bags Yourself
                                </h2>

                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Sending luggage ahead changes the journey itself, not just who carries the bags. The most
                                    obvious gain is physical. Stairs, crowded trains, cab boots and airport queues are all far
                                    easier with hand baggage only, and that matters most for families, older travellers and
                                    anyone with an injury or a long day ahead.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    The second gain is freedom in what you pack. Frisbi’s website says its service removes
                                    weight limits, so you can pack what you actually need instead of packing around airline
                                    allowances. For anyone relocating, travelling for a long stay or heading home after a
                                    semester, that is a real change. You stop choosing which belongings to leave behind.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    The third gain is cost, though this one needs a careful reading. Frisbi’s own examples
                                    compare delivery charges with paying for an extra bag on a flight, and the company
                                    positions itself as costing less than carrying heavy luggage. Your actual saving depends on
                                    bag weight, size and route, so the honest way to find out is to compare an airline’s excess
                                    baggage quote with your estimate from the calculator. Do that before assuming either
                                    option is cheaper.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    The fourth is peace of mind. With live tracking and SMS and WhatsApp alerts, you can see
                                    where your luggage is instead of wondering, and Frisbi says every shipment has a
                                    dedicated point of contact, with support available around the clock. Finally, doorstep
                                    pickup puts you in control of timing. You choose when and where the bags are collected,
                                    rather than building your day around a courier counter’s opening hours.

                                </p>
                            </div>

                            <div className="mt-8">

                                <h2 className="text-[25px] font-bold text-gray-900">
                                    How Frisbi Protects Your Luggage in Transit
                                </h2>

                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Handling is often the biggest worry when bags travel without you, so it is worth knowing
                                    how they are packed. Frisbi’s website describes a multi-layer approach, and it is a useful
                                    benchmark when you compare any luggage delivery service.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    The outer protection starts with heavy-duty box packaging: reinforced double-wall cartons
                                    designed to resist stacking pressure in transit. Inside, multi-layer bubble wrap absorbs
                                    shocks and protects delicate contents. Tamper-evident zip locks seal the bag so that it
                                    cannot be opened accidentally or without notice, and 360° industrial shrink wrap keeps out
                                    moisture, dust and scratches.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Suitcases get extra attention where they are most vulnerable. A high-density foam base
                                    cushions trolley bottoms from ground impacts, while reinforced corner and wheel guards
                                    protect edges and spinner wheels. None of this replaces a good question about coverage,
                                    but it shows what careful packing looks like, and it is the standard against which you can
                                    measure other providers
                                </p>
                            </div>

                            <div className="mt-8">

                                <h2 className="text-[25px] font-bold text-gray-900">
                                    What Affects Your Luggage Delivery Cost?
                                </h2>

                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Frisbi’s calculator asks for a handful of details, and each one has a reason. You enter the
                                    pickup and drop PIN codes, which define the route. You choose a package type from
                                    suitcase, trolley, backpack or box. You select the delivery speed, which is where Standard,
                                    Express and Premium come in. And you give the weight and the length, width and height of
                                    the bag.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    The dimensions surprise many people, because most expect weight to be the only factor.
                                    Frisbi explains that luggage takes up physical space in its vehicles, so a compact bag fits
                                    efficiently while an oversized bag of the same weight takes room that could hold two
                                    compact ones. In practice that means a 10 kg compact suitcase costs less than a 10 kg
                                    oversized bag.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    The practical advice is to weigh and measure your bags before you ask for a quote. A guess
                                    can produce an estimate that does not match the final charge, and measuring takes only a
                                    minute. Once you have the numbers,{" "}
                                    <Link href="/rate-calculator" className="text-blue-600 hover:underline">
                                        get an estimate for your luggage delivery
                                    </Link>{" "}
                                    for each speed and compare. Frisbi’s calculator FAQ also raises useful questions, such as what
                                    happens if your bag turns out heavier than estimated and whether remote areas cost extra.
                                    Read the answers before you book so that the final bill holds no surprises.
                                </p>
                            </div>

                            <div className="mt-8">

                                <h2 className="text-[25px] font-bold text-gray-900">
                                    How to Prepare Your Luggage for Pickup
                                </h2>

                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    A little preparation makes any luggage delivery smoother. These are general good-practice
                                    tips rather than Frisbi policies, so check with Frisbi if you are unsure about anything
                                    specific.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Start by deciding what travels with you and what goes ahead. Keep anything you cannot do
                                    without, such as travel documents, medicines, chargers and a change of clothes, in your
                                    hand baggage. Send the rest. Then weigh and measure each bag so that your quote is
                                    accurate, and take clear photos of the bags before handover. If a question ever comes up
                                    about condition, those photos are useful.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Make a simple list of what is in each bag, and avoid packing anything unusually valuable
                                    unless you have discussed coverage with the provider. Lock or secure zips if you can, and
                                    attach a clear label with the destination address and a contact number. Finally, make sure
                                    whoever will receive the luggage knows when to expect it, with a phone number that will
                                    be answered.
                                </p>
                            </div>

                            <div className="mt-8">

                                <h2 className="text-[25px] font-bold text-gray-900">
                                    Common Mistakes to Avoid When Sending Luggage Ahead
                                </h2>

                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    The most frequent mistake is leaving it too late. People often book a few days before travel,
                                    choose the slowest option to save money, and then discover the bags will arrive after they
                                    have left. Work backwards from the day you need your luggage and add a buffer, then
                                    choose the service that fits. If the timeline is tight, paying for Express is often cheaper than
                                    the trouble of waiting.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    The second mistake is guessing the size and weight of your bags. Because price depends on
                                    both weight and dimensions, a guess can lead to a quote that does not match the final
                                    charge. The third is assuming that every service covers everything. Ask about coverage,
                                    particularly for valuable items, instead of taking it for granted. Frisbi’s site mentions
                                    insurance for corporate shipments, but you should confirm the policy for individual
                                    bookings.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    The last mistake is packing the wrong things in the wrong place. Essentials belong in your
                                    hand baggage, not in the bag that is travelling separately, and fragile items need proper
                                    protection whichever service you choose.
                                </p>
                            </div>

                            <div className="mt-8">

                                <h2 className="text-[25px] font-bold text-gray-900">
                                    Group Travel, Corporate Moves and Relocations
                                </h2>

                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Luggage delivery is not only for individual travellers. Frisbi’s homepage says the service is
                                    made for group travel and corporate moves, including teams, events and group trips, with
                                    multiple shipments to multiple destinations handled without chaos. Its FAQs add that
                                    corporate bookings are assigned a dedicated account manager, that each bag in a corporate
                                    shipment can be tracked individually, and that pickups and deliveries can be scheduled
                                    around flight times, hotel bookings and event check-ins.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Corporate pricing is customised according to volume, distance, locations, service speed and
                                    any special requirements, so these bookings are quoted individually rather than through
                                    the standard flow. If you are organising luggage for a team, a conference or an employee
                                    relocation, contact Frisbi with your details to get a tailored quote.
                                </p>
                            </div>

                            <div className="mt-8">

                                <h2 className="text-[25px] font-bold text-gray-900">
                                    What to Check Before Choosing a Luggage Delivery Service
                                </h2>

                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Whichever provider you choose, a handful of questions will protect you from most
                                    problems. Start with the timeline: does it fit your travel date with a margin for delays? Then
                                    look at pricing: is the quote clear, and does it explain what happens if your bags are heavier
                                    than expected or the destination is remote? A transparent upfront price, which Frisbi
                                    promotes, is a good sign.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Next, ask about handling and packaging. You want to know how bags are sealed and
                                    protected, who handles them and what happens at each stage. Then look at tracking and
                                    support. You should be able to see where your luggage is, and you should be able to reach a
                                    real person when you have a question, which Frisbi describes as a dedicated contact and
                                    24/7 support.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Finally, ask about coverage. If you are sending anything valuable, find out what is covered
                                    and how claims work before you book. And if you are sending bags to or from a hotel or
                                    airport, confirm how access and handover work at that location. These checks take a few
                                    minutes and make the difference between a smooth delivery and an anxious wait.
                                </p>
                            </div>

                            <div className="mt-8">

                                <h2 className="text-[25px] font-bold text-gray-900">
                                    Conclusion: Choose the Delivery Option That Fits Your Plans
                                </h2>

                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    Picking between standard vs express vs premium luggage delivery is less about which tier
                                    sounds best and more about your timeline, your bags and your budget. Standard suits
                                    planned trips, Express suits fixed dates, and Premium suits items that need extra care.
                                    Whichever you choose, you swap the stress of carrying heavy bags for a tracked, door-todoor service that lets you travel lighter.
                                </p>
                                <p className="mt-3 leading-8 text-gray-600 text-[16px]">
                                    The quickest way to decide is to see real numbers.{" "}
                                    <Link href="/rate-calculator" className="text-blue-600 hover:underline">
                                        Calculate your luggage delivery charges
                                    </Link>{" "}
                                    for each speed, compare them against your travel date, and choose what works for you. You
                                    can also learn more about Frisbi’s door-to-door luggage service on the{" "}
                                    <Link href="/" className="text-blue-600 hover:underline">
                                        Frisbi homepage
                                    </Link>.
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
                                    Find answers to the most common questions about standard vs express vs
                                    premium luggage delivery.
                                </p>
                            </div>

                            <div className="mt-12 space-y-4">

                                {/* FAQ 1 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        What is the difference between standard and express luggage delivery?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Standard delivery is a cost-effective option for trips planned ahead, with careful handling,
                                        tracking and upfront pricing. Express delivery adds priority pickup and delivery, flexible
                                        scheduling and faster transit, with delivery within 3 to 5 days according to Frisbi. Choose
                                        Standard when you have time to plan and Express when a date is fixed.
                                    </p>
                                </details>

                                {/* FAQ 2 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        How long does express luggage delivery take?

                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Frisbi states that Express Delivery takes 3 to 5 days. Actual timing can depend on the route,
                                        so confirm it when you get your estimate, and book as early as you can to leave a buffer.
                                    </p>
                                </details>

                                {/* FAQ 3 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        Is premium luggage delivery worth it?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Premium makes sense if your luggage includes valuable, sensitive or heavy items and you
                                        want white-glove handling. For ordinary suitcases on a planned trip, Standard or Express
                                        may be enough. Ask Frisbi exactly what Premium includes, then compare the price with the
                                        value of what you are sending.
                                    </p>
                                </details>

                                {/* FAQ 4 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        How is luggage delivery cost calculated?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Frisbi’s calculator uses the pickup and drop PIN codes, package type, delivery speed,
                                        weight and bag dimensions. Because size matters as well as weight, a compact suitcase can
                                        cost less than an oversized bag of the same weight. You can see the price before booking.
                                    </p>
                                </details>

                                {/* FAQ 5 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        Can I send luggage from my home to a hotel or airport?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Frisbi provides door-to-door pickup and delivery based on pickup and drop PIN codes.
                                    </p>
                                </details>

                                {/* FAQ 6 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        Can I track my luggage during delivery?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Yes. Frisbi says it offers live tracking from pickup to delivery, along with SMS and
                                        WhatsApp alerts at each step.
                                    </p>
                                </details>

                                {/* FAQ 7 */}
                                <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gray-900">
                                        Is luggage insurance available?
                                        <span className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>

                                    <p className="mt-4 leading-8 text-gray-600">
                                        Frisbi’s site mentions insurance for corporate shipments based on declared value.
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

export default StandardVsPremium
