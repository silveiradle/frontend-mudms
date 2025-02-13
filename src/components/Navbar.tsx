import { useCallback, useEffect, useState } from "react";
import DMSLogo from "../assets/logo.png";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import axios from "axios";
import { smoothScrollTo } from "../utils/smoothScrollTo";

interface Server {
    name: string;
    status: "online" | "offline";
}

const Navbar = () => {
    const [onlinePlayers, setOnlinePlayers] = useState<number | null>(null);
    const [serverStatus, setServerStatus] = useState<boolean>(false);
    const { apiKey, baseUrl } = useSelector((state: RootState) => state.api);

    const routes = [
        { ref: "inicio", label: "Início" },
        { ref: "sobre", label: "Sobre" },
        { ref: "ranking", label: "Ranking" },
        { ref: "infos", label: "Informações" },
        { ref: "downloads", label: "Download" },
    ];

    const handleScroll = useCallback((id: string) => {
        const section = document.getElementById(id);
        if (section) {
            const offsetTop = section.offsetTop;
            smoothScrollTo(offsetTop);
        }
    }, [smoothScrollTo]);

    const fetchServerData = useCallback(async () => {
        try {
            const [onlineResponse, statusResponse] = await Promise.all([
                axios.get(`${baseUrl}/connection/online`, {
                    headers: { "Content-Type": "application/json", "x-api-key": apiKey },
                    withCredentials: true,
                }),
                axios.get(`${baseUrl}/connection/status`, {
                    headers: { "Content-Type": "application/json", "x-api-key": apiKey },
                    withCredentials: true,
                }),
            ]);

            setOnlinePlayers(onlineResponse.data.online);
            const { servers } = statusResponse.data;
            setServerStatus(servers.every((server: Server) => server.status === "online"));

        } catch (err: any) {
            if (err.response) {
                const { status, statusText, data } = err.response;
                if (data && data.error) {
                    console.error("Server Error:", data.error);
                }
            } else {
                console.error("Unexpected Error:", err.message);
            }

            setServerStatus(false);
            setOnlinePlayers(null);
        }
    }, [baseUrl, apiKey]);


    useEffect(() => {
        fetchServerData();
        const interval = setInterval(fetchServerData, 60000);
        return () => clearInterval(interval);
    }, [fetchServerData]);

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
                            className="hover:border-b-[1px] px-4 border-accent rounded-md transition-colors focus:outline-none focus:border-b-[1px] cursor-pointer hover:bg-accent-hover hover:text-white"
                        >
                            {route.label}
                        </button>
                    </li>
                ))}
                  <button
                            onClick={() => window.open("https://discord.gg/V78dMdmx", "_blank", "noopener,noreferrer")}
                            className="hover:border-b-[1px] px-4 border-accent rounded-md transition-colors focus:outline-none focus:border-b-[1px] cursor-pointer hover:bg-accent-hover hover:text-white"
                        >
                            Discord
                        </button>
            </ul>

            <div className="px-6 py-1 rounded-md border-accent text-white flex justify-center items-center gap-2">

                <div className="flex flex-row gap-2 items-center">
                    <div className="flex flex-col items-center justify-center relative">
                        <div className={`h-2 w-2 rounded-full ${serverStatus ? "bg-green-500" : "bg-red-500"} animate-ping absolute`}></div>
                        <div className={`h-1 w-1 rounded-full ${serverStatus ? "bg-green-500" : "bg-red-500"} animate-pulse`}></div>
                    </div>
                    <p className={serverStatus ? "text-green-500" : "text-red-500"}>
                        {serverStatus ? "Online" : "Offline"}
                    </p>
                </div>

                <div className="flex flex-row gap-2 items-center">
                    <p className="text-accent text-xl font-bold">
                        {onlinePlayers}
                    </p>
                    <p className="text-text">Jogadores</p>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
