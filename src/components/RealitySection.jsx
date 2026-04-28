const RealitySection = () => {
    return (
        <section className="min-h-screen bg-[#06121a] text-white px-8 py-20 flex items-center">

            <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16">

                {/* LEFT CONTENT */}
                <div className="flex flex-col justify-center">

                    <p className="text-xs tracking-[3px] text-[#c6a86b] mb-6">
                        01 · THE REALITY
                    </p>

                    <h1 className="text-5xl md:text-6xl font-serif leading-tight mb-6">
                        North India has <br /> mountains.
                    </h1>

                    <p className="text-gray-400 text-lg mb-10">
                        But it does not have lake led living. This is where the shift begins.
                    </p>

                    <div className="border-l border-[#c6a86b] pl-6">
                        <p className="italic text-gray-300 text-xl leading-relaxed">
                            “Every serious collector of landscapes asks the same question:
                            ‘Where is the water?’”
                        </p>
                    </div>

                </div>

                {/* RIGHT STATS GRID */}
                <div className="grid grid-cols-2 gap-6">

                    {[
                        { value: "~1,800m", label: "ELEVATION" },
                        { value: "52 km²", label: "SURFACE AREA" },
                        { value: "44 km", label: "LAKE LENGTH" },
                        { value: "853 ft", label: "MAX DEPTH" },
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="p-8 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md hover:scale-105 transition duration-300"
                        >
                            <h2 className="text-3xl md:text-4xl text-[#c6a86b] mb-4 font-light">
                                {item.value}
                            </h2>
                            <p className="text-xs tracking-[2px] text-gray-400">
                                {item.label}
                            </p>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default RealitySection;