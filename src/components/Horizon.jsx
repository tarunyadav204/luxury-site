import Lake from "../assets/lake.jpg";
const Horizon = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden">

            {/* BACKGROUND IMAGE */}
            <img
                src={Lake} // replace with your image
                alt="Tehri Lake"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* CONTENT */}
            <div className="relative z-10 h-full flex items-center px-6">

                <div className="max-w-xl bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-xl">

                    {/* LABEL */}
                    <p className="text-xs tracking-[4px] text-[#c6a86b] mb-6">
                        05 · A NEW HORIZON
                    </p>

                    {/* TITLE */}
                    <h2 className="text-3xl md:text-4xl font-serif mb-4">
                        The Shift.
                    </h2>

                    {/* TEXT */}
                    <p className="text-gray-300 leading-relaxed">
                        The next decade will not reward more construction. It will reward access.
                        Access to clean air, water, and silence.
                    </p>

                </div>
            </div>
        </section>
    );
};

export default Horizon;