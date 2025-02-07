import LogoDMS from "../assets/logo.png";
import '../App.css';

export function Launcher() {
    return (
        <div className="w-full min-h-screen bg-gradient-to-r from-accent to-primary p-4 text-white">
            <div className="flex flex-row items-center">
                <img
                    src={LogoDMS}
                    alt="Logotipo do servidor MU Dimension"
                    className="w-1/4"
                    loading="lazy"
                />
                <div className="flex flex-col items-center justify-center">
                    <h1 id="header-title" className="inline-flex gap-2 text-4xl font-black">
                        <span>MU</span>
                        <span className="text-accent">DIMENSION</span>
                    </h1>
                    <p>Agradecemos sua preferência!</p>
                </div>
            </div>
        </div>
    )
}