import React, { useMemo } from "react";

const RankingSection = () => {

    const ranking = [
        { name: "Alaric", charClass: "Soul Master", label: "Resets", value: "60" },
        { name: "Bria_oCorno", charClass: "Magic Gladiator", label: "Resets", value: "57" },
        { name: "DavilaSM", charClass: "Soul Master", label: "Resets", value: "1" },
    ]
    return (
        <section className="h-[256x] grid grid-flow-col grid-cols-12 bg-secondary">
            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
            <div className="col-span-12 md:col-span-10 lg:col-span-8 h-full p-4 text-text flex flex-row justify-evenly items-center gap-4 flex-wrap">

                {
                    ranking && ranking.map((rank, index) => <RankingCard key={index} charRank={index + 1} name={rank.name} charClass={rank.charClass} label={rank.label} value={rank.value} />)
                }


            </div>
            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        </section>
    );
};

export default RankingSection;

interface RankingCardProps {
    charRank: number;
    name: string;
    charClass: string;
    label: string;
    value: string;
}

const RankingCard: React.FC<RankingCardProps> = React.memo(({ charRank, name, charClass, label, value }) => {

    const formattedRank = useMemo(() => `#${charRank}`, [charRank]);

    return (
        <div className="h-[180px] w-[320px] bg-primary hover:scale-105 transition-transform  p-4 rounded-lg border-[1px] border-border flex flex-row items-center">

            <div className="h-full w-full flex flex-col">

                <div className="w-full h-1/5">
                    <span className="inline-flex items-center gap-2 text-gray-600 text-xl">
                        <p className="text-yellow-500 font-bold">
                            {formattedRank}
                        </p>
                        Lugar
                    </span>
                </div>

                <div className="w-full h-full flex flex-col justify-end">
                    <p className="text-xl font-bold tracking-wider">{name}</p>
                    <p className="text-gray-600 text-sm">{charClass}</p>
                </div>
            </div>

            <div className="h-full w-2/3 flex flex-col items-center justify-center">
                <p className="text-gray-600">{label}</p>
                <p className="text-6xl text-accent font-bold">{value}</p>
            </div>
        </div>
    );
});