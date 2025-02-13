import Navbar from "../components/Navbar"
import AboutSection from "./About" 
import DownloadSection from "./DownloadSection"
import FooterSection from "./Footer"
import HeaderSection from "./Header"
import InformationSection from "./Information/Information"
import RankingSection from "./Ranking/Ranking"

const LandingPage = () => {
    return (
        <div className="w-full min-h-screen bg-primary relative">
            <Navbar />
            <HeaderSection />
            <RankingSection />
            <InformationSection />
            <AboutSection />
            <DownloadSection />
            <FooterSection />
        </div>
    )
}

export default LandingPage