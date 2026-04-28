const WhyThisPlace = () => {
    const points = [
        {
            title: "DEV BHOOMI",
            desc: `Located in the heart of the "Land of the Gods", a spiritually charged sanctuary offering ultimate peace and pure energy.`,
        },
        {
            title: "FOUR DHAMS PROXIMITY",
            desc: `Strategically positioned near the sacred Char Dham routes, anchoring you to an eternal hub of spiritual wealth.`,
        },
        {
            title: "GOVERNMENT MASTERPLAN",
            desc: `Backed by massive State & Central government investment aimed at transforming Tehri into a premier international wellness and tourism destination.`,
        },
        {
            title: "SEAPLANE & TUNNEL ACCESS",
            desc: `Upcoming UDAN seaplane services directly landing on Tehri Lake, coupled with the Rani Pokhari tunnel, will drastically slash travel time from major hubs.`,
        },
    ];

    const benefits = [
        {
            title: "High Returns",
            desc: "A scarce asset class in a high demand region, ensuring significant capital appreciation over time.",
        },
        {
            title: "Legacy Property",
            desc: "A generational wealth asset built to be passed down. It is a lasting inheritance of peace and absolute prestige.",
        },
        {
            title: "Five Star Servicing",
            desc: "Your estate operates as a fully serviced luxury hospitality unit, bringing global standard living to the mountains.",
        },
        {
            title: "Fully Managed",
            desc: "Managed by a premier facility management company. Even if you do not live there, your estate will be immaculately maintained.",
        },
    ];

    return (
        <section className="min-h-screen bg-[#06121a] text-white px-6 py-24">
            <div className="max-w-7xl mx-auto">

                {/* TOP LABEL */}
                <p className="text-xs tracking-[4px] text-[#c6a86b] text-center mb-6">
                    03 · THE DESTINATION
                </p>

                {/* HEADING */}
                <h1 className="text-5xl md:text-6xl font-serif text-center mb-20">
                    Why This Place?
                </h1>

                {/* MAIN GRID */}
                <div className="grid md:grid-cols-2 gap-16">

                    {/* LEFT SIDE */}
                    <div>
                        <h3 className="text-xl mb-10 text-gray-300">
                            The Sacred & The Connected
                        </h3>

                        <div className="space-y-10">
                            {points.map((item, i) => (
                                <div key={i} className="flex gap-4">

                                    {/* vertical line */}
                                    <div className="w-[2px] bg-[#c6a86b] mt-2"></div>

                                    <div>
                                        <p className="text-xs tracking-[3px] text-[#c6a86b] mb-2">
                                            {item.title}
                                        </p>
                                        <p className="text-gray-400 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>

                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT CARD */}
                    <div className="border border-white/10 rounded-xl p-10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md">

                        <h3 className="text-xl text-center mb-10">
                            How Will It Benefit The Buyer?
                        </h3>

                        <div className="grid grid-cols-2 gap-8">
                            {benefits.map((item, i) => (
                                <div key={i}>
                                    <h4 className="text-[#c6a86b] text-lg mb-2">
                                        {item.title}
                                    </h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default WhyThisPlace;