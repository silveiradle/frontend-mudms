import { useMemo } from "react"; 
import DetailLabel from "../components/DetailLabel";

const InformationSection = () => {
    const infoSections = useMemo(() => [
        {
            title: "Detalhes",
            details: [
                { label: "Versão", value: "1.03p" },
                { label: "Experiência", value: "300x" },
                { label: "Drop de Monstros", value: "50x" },
                { label: "Reset", value: "lv. 400" },
                { label: "Master Reset", value: "100 resets" },
                { label: "Max Stats", value: "32.767" },
            ],
        },
        {
            title: "Success Rates",
            details: [
                { label: "Chaos Machine", value: "10%" },
                { label: "Bless Success", value: "10%" },
                { label: "Soul Success", value: "10%" },
                { label: "Life Success", value: "10%" },
                { label: "D. Raven Success", value: "10%" },
                { label: "D. Horse Success", value: "10%" },
            ],
        },
        {
            title: "Eventos",
            details: [
                { label: "Golden Dragon", value: "ON" },
                { label: "Castle Siege", value: "OFF" },
                { label: "Blood Castle", value: "ON" },
                { label: "Chaos Castle", value: "ON" },
                { label: "Kanturu", value: "ON" },
                { label: "Raklion", value: "ON" },
            ],
        },
    ], []);

    return (
        <section
        id="infos"
            className="from-accent to-primary via-secondary bg-radial-[at_100%_10%] grid grid-flow-col grid-cols-12"
            aria-labelledby="info-section-title"
        >
            <div className="hidden md:flex md:col-span-1 lg:col-span-2 min-h-full"></div>

            <div className="p-8 col-span-12 md:col-span-10 lg:col-span-8 min-h-full flex flex-col items-center">


                <h2 id="ranking-section-title" className="text-gray-500 pb-4">
                    Informações do Servidor
                </h2>

                <div className="w-full 2xl:w-[90%] gap-4 border-[1px] border-accent rounded-lg items-start justify-center flex flex-row flex-wrap">
                    {infoSections.map((section, index) => (
                        <article
                            key={index}
                            className="w-[280px] flex flex-col items-center justify-center gap-12 p-8"
                            aria-labelledby={`section-title-${index}`}
                        >
                            <h3 id={`section-title-${index}`} className="text-2xl font-semibold tracking-wider text-accent">
                                {section.title}
                            </h3>

                            <dl className="h-full flex flex-col items-start justify-center gap-8">
                                {section.details.map((detail, i) => (
                                    <div key={i} className="flex gap-4">
                                        <DetailLabel label={detail.label} value={detail.value} />
                                    </div>
                                ))}
                            </dl>
                        </article>
                    ))}
                </div>
            </div>

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        </section>
    );
};

export default InformationSection;
