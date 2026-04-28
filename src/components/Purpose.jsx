const Philosophy = () => {
    return (
        <section className="bg-gradient-to-b from-[#06121a] to-[#071d29] px-6 py-50 ">

            <div className="max-w-7xl mx-auto">

                {/* TOP CONTENT */}
                <div className="max-w-4xl mx-auto text-center mb-24">
                    <p className="text-[11px] tracking-[6px] text-[#c6a15b] mb-6 uppercase">
                        The Purpose
                    </p>

                    <h1 className="text-[48px] md:text-[90px] font-serif font-light leading-[1.1] text-white mb-8">
                        Why This Exists
                    </h1>

                    <p className="text-gray-300 text-[17px] md:text-[20px] leading-[1.9]">
                        We are not merely building homes. We are crafting private, fully serviced
                        estates for the world's most discerning families. A timeless sanctuary
                        where architecture respects the landscape, and ownership becomes a
                        legacy passed down through generations.
                    </p>
                </div>

                {/* 👇 IMPORTANT: SAME WIDTH AS TEXT */}
                <div className="max-w-4xl mx-auto">

                    <div className="grid md:grid-cols-2 gap-12">

                        {/* CARD 1 */}
                        <div className="border border-white/10 p-15 md:p-12">
                            <p className="text-[11px] tracking-[5px] text-[#c6a15b] mb-5 uppercase">
                                For Who
                            </p>

                            <h2 className="text-3xl font-serif mb-5 text-white">
                                The Custodians
                            </h2>

                            <p className="text-gray-300 leading-[1.8] text-[15px]">
                                Designed for those who view real estate not as a transaction, but as a
                                legacy. For families seeking a private retreat that functions with the
                                precision of a luxury hotel.
                            </p>
                        </div>

                        {/* CARD 2 */}
                        <div className="border border-white/10 p-10 md:p-12">
                            <p className="text-[11px] tracking-[5px] text-[#c6a15b] mb-5 uppercase">
                                The Difference
                            </p>

                            <h2 className="text-3xl font-serif mb-5 text-white">
                                The Estate Mindset
                            </h2>

                            <p className="text-gray-300 leading-[1.8] text-[15px]">
                                Unlike traditional developments, this enclave is fully managed,
                                low density, and situated in the heart of Dev Bhoomi. It is a rare
                                convergence of nature, health, and absolute privacy.
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Philosophy;