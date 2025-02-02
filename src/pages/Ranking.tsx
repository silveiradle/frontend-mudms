import { useMemo } from "react"; 
import RankingCard from "../components/RankingCard";

const RankingSection = () => {
    const ranking = useMemo(() => [
        { name: "Alaric", charClass: "Soul Master", label: "Resets", value: "60" },
        { name: "Bria_oCorno", charClass: "Magic Gladiator", label: "Resets", value: "57" },
        { name: "DavilaSM", charClass: "Soul Master", label: "Resets", value: "1" },
    ], []);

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
                    {ranking.map((rank, index) => (
                        <li key={index} role="listitem">
                            <RankingCard
                                charRank={index + 1}
                                name={rank.name}
                                charClass={rank.charClass}
                                label={rank.label}
                                value={rank.value}
                            />
                        </li>
                    ))}
                </ul>
            </div>

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        </section>
    );
};

export default RankingSection;
