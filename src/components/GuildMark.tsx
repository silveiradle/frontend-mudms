import React from "react";

interface GuildMarkProps {
    markData: string;
}

const GuildMark: React.FC<GuildMarkProps> = ({ markData }) => {
  
    const colorMap: { [key: string]: string } = {
        "1": "bg-white",
        "3": "bg-gray-500",
    };

    return (
        <div className={`grid grid-cols-8 gap-[2px]`}>
            {markData.split("").map((char, index) => (
                <div
                    key={index}
                    className={`w-[12px] h-[12px] ${colorMap[char] || "bg-white"
                        } border border-gray-300`}
                />
            ))}
        </div>
    );
};

export default GuildMark;
