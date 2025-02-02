import { useEffect, useState } from "react";
import { Reset } from "./interfaces/Reset";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import axios from 'axios'
import RankingCard from "../../components/RankingCard";
import getClassName from "../../helpers/GetClassName";

const RankingSection = () => {
    const [resetsData, setResetsData] = useState<Reset[]>();
    const [isLoading, setLoading] = useState<boolean>(true);
    const { apiKey, baseUrl } = useSelector((state: RootState) => state.api);

    const fetchRanking = async () => {
        const url = `${baseUrl}/ranking/resets`;

        try {
            const response = await axios.get(url, {
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": apiKey,
                },
                withCredentials: true,
            });


            setResetsData(response.data.ranking);

            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch ranking");

            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRanking();
    }, []);

    return (
        <section
            id="ranking"
            className="grid grid-flow-col grid-cols-12 bg-secondary"
            aria-labelledby="ranking-title"
        >
            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>

            <div
                className="col-span-12 md:col-span-10 lg:col-span-8 h-full p-4 text-text flex flex-row justify-evenly items-center gap-4 flex-wrap"
            >
                <h2 id="ranking-section-title" className="text-gray-500">
                    Ranking de Jogadores
                </h2>

                <ul role="list" className="flex flex-wrap justify-center gap-4 w-full">
                    {resetsData && resetsData.slice(0, 3).map((player, index) =>
                        <li key={index} role="listitem">
                            <RankingCard
                                charRank={index + 1}
                                name={player.name}
                                charClass={getClassName(player.class)}
                                label="Resets"
                                value={String(player.count)}
                                isLoading={isLoading}
                            />
                        </li>
                    )}
                </ul>

            </div>

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        </section>
    );
};

export default RankingSection;
