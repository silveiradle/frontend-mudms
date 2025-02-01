import Navbar from "../../components/Navbar";
import FooterSection from "../../components/Sections/Footer";
import HeaderSection from "../../components/Sections/HeaderSection";
import InformationSection from "../../components/Sections/InformationSection";
import RankingSection from "../../components/Sections/RankingSection";

const HomePage = () => {
    return (
        <div className="w-full min-h-screen bg-primary">
            <Navbar />
            <HeaderSection />
            <RankingSection />
            <InformationSection />
            <FooterSection />
        </div>
    );
};

export default HomePage;
