import Navbar from "../../components/Navbar";
import HeaderSection from "../../components/Sections/HeaderSection";
import RankingSection from "../../components/Sections/RankingSection";

const HomePage = () => {
    return (
        <div className="w-full min-h-screen bg-primary">
            <Navbar />
            <HeaderSection />
            <RankingSection />
        </div>
    );
};

export default HomePage;
