const Estates = () => {
    const cards = [
        {
            title: "Unobstructed Views",
            desc: "Every plot is strictly oriented to an unobstructed line of the lake and the illuminated iconic Dobra Chanthi bridge.",
        },
        {
            title: "Curated Exclusivity",
            desc: "A shared, lake oriented ecosystem designed for a tourism market that is scaling, not just stabilising.",
        },
        {
            title: "Long Term Scarcity",
            desc: "We are not maximizing units; we are maximizing value. Scarcity is a construction decision.",
        },
    ];

    return (
        <section className="min-h-screen bg-[#06121a] text-white px-6 py-28">

            <div className="max-w-7xl mx-auto text-center">

                {/* LABEL */}
                <p className="text-xs tracking-[4px] text-[#c6a86b] mb-6">
                    06 · THE ESTATES
                </p>

                {/* HEADING */}
                <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-8">
                    Thirty Estates. <br /> Zero Compromises.
                </h1>

                {/* SUBTEXT */}
                <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-20 leading-relaxed">
                    A low density master plan where each residence is a fully staffed sanctuary.
                    Designed to honour the lake, not compete with it.
                </p>

                {/* CARDS */}
                <div className="grid md:grid-cols-3 gap-8 text-left">
                    {cards.map((item, i) => (
                        <div
                            key={i}
                            className="p-10 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md hover:scale-105 transition duration-300"
                        >
                            <h3 className="text-2xl font-serif mb-4">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Estates;