import AirQuality from "../components/AirQuality";
import Horizon from "../components/Horizon";
import Purpose from "../components/Purpose";
import RealitySection from "../components/RealitySection";
import Reflection from "../components/Reflection";
import Sanctuary from "../components/Sanctuary";
import WhyThisPlace from "../components/WhyThisPlace";

const Philosophy = () => {
    return (
        <section className="bg-[#06121a] text-white">
            <Purpose />
            <RealitySection />
            <AirQuality />
            <WhyThisPlace />
            <Sanctuary />
            <Horizon />
            <Reflection />
        </section>
    );
};

export default Philosophy;