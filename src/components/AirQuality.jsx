const AirQuality = () => {
    const data = [
        {
            city: "TEHRI, UTTARAKHAND",
            value: 33,
            status: "Pure & Pristine",
            color: "text-green-400",
        },
        {
            city: "DELHI",
            value: 152,
            status: "Unhealthy",
            color: "text-red-400",
        },
        {
            city: "GURUGRAM",
            value: 217,
            status: "Very Poor",
            color: "text-red-500",
        },
        {
            city: "NOIDA, UP",
            value: 217,
            status: "Very Poor",
            color: "text-red-500",
        },
        {
            city: "BANGALORE",
            value: 85,
            status: "Moderate",
            color: "text-yellow-400",
        },
    ];

    return (
        <section className="min-h-screen bg-[#06121a] text-white px-6 py-24">

            <div className="max-w-7xl mx-auto text-center">

                {/* TOP LABEL */}
                <p className="text-xs tracking-[4px] text-[#c6a86b] mb-6">
                    02 · THE AIR YOU BREATHE
                </p>

                {/* HEADING */}
                <h1 className="text-5xl md:text-6xl font-serif mb-6">
                    Live Air Quality
                </h1>

                {/* SUBTEXT */}
                <p className="text-gray-400 text-lg mb-16">
                    The contrast between the urban grid and the mountains, in real time.
                </p>

                {/* GRID */}
                <div className="grid md:grid-cols-3 gap-8">
                    {data.map((item, i) => (
                        <div
                            key={i}
                            className="border border-white/10 rounded-xl p-10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md hover:scale-105 transition duration-300"
                        >
                            {/* CITY */}
                            <p className="text-xs tracking-[3px] text-gray-400 mb-6">
                                {item.city}
                            </p>

                            {/* VALUE */}
                            <h2 className={`text-5xl font-light mb-6 ${item.color}`}>
                                {item.value}
                            </h2>

                            {/* STATUS BADGE */}
                            <span className="px-4 py-2 text-sm rounded-full border border-white/20 bg-white/5 text-gray-300">
                                {item.status}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default AirQuality;