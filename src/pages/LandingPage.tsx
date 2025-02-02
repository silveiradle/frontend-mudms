import Navbar from "../components/Navbar"
import AboutSection from "./About"
import DownloadSection from "./DownloadSection"
import FooterSection from "./Footer"
import HeaderSection from "./HeaderSection"
import InformationSection from "./InformationSection"
import RankingSection from "./RankingSection"

const LandingPage = () => {
    return (
        <div className="w-full min-h-screen bg-primary">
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