import ReflectionImg from "../assets/reflection.png";

const Reflection = () => {
    const points = [
        {
            title: "A True Destination:",
            desc: "Tehri has evolved from a stopover into an exclusive retreat.",
        },
        {
            title: "Expressway Access:",
            desc: "Sleek 6 hour reach from Delhi via the new Dehradun Expressway.",
        },
        {
            title: "Future Connectivity:",
            desc: "The 2029 Rani Pokhari Tunnel will calibrate the journey to just 4 hours.",
        },
    ];

    return (
        <section className="min-h-screen bg-[#06121a] text-white px-6 py-24">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                {/* LEFT IMAGE */}
                <div>
                    <img
                        src={ReflectionImg} // replace with your image
                        alt="Tehri Night View"
                        className="w-full h-[600px] object-cover rounded-xl border border-white/10"
                    />
                </div>

                {/* RIGHT CONTENT */}
                <div>

                    {/* LABEL */}
                    <p className="text-xs tracking-[4px] text-[#c6a86b] mb-6">
                        05 · THE NARRATIVE
                    </p>

                    {/* HEADING */}
                    <h1 className="text-5xl md:text-6xl font-serif leading-tight mb-8">
                        A Rhythm of <br /> Reflection
                    </h1>

                    {/* QUOTE */}
                    <p className="italic text-gray-300 text-xl mb-10 leading-relaxed">
                        "Five years from now, this will either be obvious or it will be unavailable."
                    </p>

                    {/* BULLETS */}
                    <div className="space-y-6">
                        {points.map((item, i) => (
                            <div key={i} className="flex gap-4 items-start">

                                {/* GOLD DOT */}
                                <div className="w-2 h-2 bg-[#c6a86b] rounded-full mt-2"></div>

                                <div>
                                    <p className="text-lg text-white mb-1">
                                        {item.title}
                                    </p>
                                    <p className="text-gray-400 text-sm">
                                        {item.desc}
                                    </p>
                                </div>

                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Reflection;