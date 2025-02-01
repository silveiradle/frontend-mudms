import ChaosImage from "../assets/chaosimage.png";

interface DetailLabelProps {
    label: string;
    value: string;
}

const DetailLabel: React.FC<DetailLabelProps> = ({ label, value }) => {
    const color: Record<string, string> = {
        ON: "text-green-500",
        OFF: "text-red-500",
        default: "text-white",
    };

    return (
        <div className="flex items-center gap-4">
            <img src={ChaosImage} className="h-[16px] w-[16px]" alt="Chaos" />

            <dl className="flex items-center gap-2" aria-label="Detalhe do Servidor">
                <dt className="text-gray-500 font-semibold">{label}:</dt>
                <dd className={`font-bold ${color[value.toUpperCase()] || color.default}`}>
                    {value}
                </dd>
            </dl>
        </div>
    );
};

export default DetailLabel;
