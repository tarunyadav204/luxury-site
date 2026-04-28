import Lake from "../assets/lake.jpg"; 
const Sanctuary = () => {
    const points = [
        {
            title: "EMOTIONAL SANCTUARY",
            desc: "An escape from the weight of urban pollution into the crisp, high altitude air of the Himalayas. A place where health and spirit converge.",
        },
        {
            title: "FUNCTIONAL CONNECTION",
            desc: "The Dobra Chanti bridge and upcoming tunnel connectivity ensure that while you are isolated from the noise, you are never far from the world.",
        },
        {
            title: "WATER SPORT LEGACY",
            desc: "As Tehri scales into a premier water sport destination, your estate remains the quiet anchor of the region.",
        },
    ];

    return (
        <section className="min-h-screen bg-[#06121a] text-white px-6 py-24">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                {/* LEFT CONTENT */}
                <div>
                    {/* LABEL */}
                    <p className="text-xs tracking-[4px] text-[#c6a86b] mb-6">
                        04 · THE TEHRI CANVAS
                    </p>

                    {/* HEADING */}
                    <h1 className="text-5xl md:text-6xl font-serif leading-tight mb-8">
                        A Sanctuary in <br /> Dev Bhoomi
                    </h1>

                    {/* DESCRIPTION */}
                    <p className="text-gray-400 text-lg mb-12 leading-relaxed">
                        Tehri Lake is not just a body of water; it is a micro climate of absolute stillness.
                        Situated in the sacred landscape of Dev Bhoomi, it offers a scale of waterfront living
                        that serves as an antidote to the modern world.
                    </p>

                    {/* POINTS */}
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

                {/* RIGHT IMAGE */}
                <div className="relative">
                    <img
                        src={Lake} // replace with your image
                        alt="Tehri Lake"
                        className="w-full h-[600px] object-cover rounded-xl border border-white/10"
                    />
                </div>

            </div>
        </section>
    );
};

export default Sanctuary;