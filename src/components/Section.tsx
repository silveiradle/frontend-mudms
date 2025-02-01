import { ReactNode } from "react";

interface SectionProps {
    title?: string;
    children: ReactNode;
}

const Section: React.FC<SectionProps> = ({ children }) => {
    return (<div className="w-full h-screen bg-red-500 grid grid-flow-col grid-cols-12" >
        <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        <div className="col-span-12 md:col-span-10 lg:col-span-8 h-full p-4 text-text">
            {children}
        </div>
        <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
    </div >)
}

export default Section;