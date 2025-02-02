import { useCallback } from "react"
import DMSLogo from "../assets/logo.png"

const Navbar = () => {

    const routes = [
        { ref: "inicio", label: "Início" },
        { ref: "sobre", label: "Sobre" },
        { ref: "ranking", label: "Ranking" },
        { ref: "infos", label: "Informações" },
        { ref: "downloads", label: "Download" },
    ]

    const smoothScrollTo = (targetPosition: number, duration = 1000) => {
        const startPosition = window.scrollY;
        const distance = targetPosition - startPosition;
        let startTime: number | null = null;

        const easeInOutQuad = (t: number) => {
            return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        };

        const animation = (currentTime: number) => {
            if (startTime === null) startTime = currentTime;
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            const easing = easeInOutQuad(progress);
            window.scrollTo(0, startPosition + distance * easing);

            if (progress < 1) {
                requestAnimationFrame(animation);
            }
        };

        requestAnimationFrame(animation);
    };

    const handleScroll = useCallback((id: string) => {
        const section = document.getElementById(id);
        if (section) {
            const offsetTop = section.offsetTop;
            smoothScrollTo(offsetTop);
        }
    }, []);

    return (
        <nav
            className="h-[60px] bg-secondary p-4 flex justify-between items-center px-4 xl:px-12"
            role="navigation"
            aria-label="Menu de Navegação"
        >
            <div className="flex flex-row items-center justify-center">
                <img src={DMSLogo} className="h-10 w-10" alt="Logo MU Dimension" />
                <span className="font-bold text-white inline-flex gap-1">
                    MU <span className="text-accent">DIMENSION</span>
                </span>
            </div>

            <ul className="hidden lg:flex gap-8 text-text">
                {routes.map((route) => (
                    <li key={route.ref}>
                        <button
                            onClick={() => handleScroll(route.ref)}
                            className="hover:border-b-[1px] hover:text-accent px-4 border-accent rounded-md transition-colors focus:outline-none focus:border-b-[1px] cursor-pointer hover:bg-accent-hover hover:text-white"
                        >
                            {route.label}
                        </button>
                    </li>
                ))}
            </ul>

            <button
                className="px-6 py-1 rounded-md bg-gradient-to-r from-accent to-primary border-[1px] border-accent hover:from-accent hover:to-accent hover:bg-accent transition-colors"
            >
                <p className="text-white">Logar</p>
            </button>
        </nav>
    )
}

export default Navbar;