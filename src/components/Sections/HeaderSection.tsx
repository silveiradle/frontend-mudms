import RegisterForm from "../RegisterForm";
import LogoDMS from "../../assets/logo.png";
import GameImage from "../../assets/catls20220628mobile.jpg";

const HeaderSection = () => {
    return (
        <section className="min-h-[80vh] from-accent to-primary via-secondary bg-radial-[at_75%_100%] grid grid-flow-col grid-cols-12 relative">
            <img
                src={GameImage}
                alt="Game Background"
                className="h-[80vh] w-full object-cover absolute opacity-10"
                loading="lazy"
            />

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>

            <div className="col-span-12 md:col-span-10 lg:col-span-8 h-full gap-2 p-8 flex flex-row items-center justify-evenly text-text z-10 flex-wrap">
                <div className="flex flex-col md:gap-4 items-center justify-center">
                    <img
                        src={LogoDMS}
                        alt="Logo MU Dimension"
                        className="w-1/2 md:h-[180px] md:w-[180px] lg:h-[300px] lg:w-[300px] xl:h-[350px] xl:w-[350px]"
                        loading="lazy"
                    />

                    <span className="inline-flex gap-2 text-xl md:text-xl lg:text-4xl xl:text-4xl font-bold">
                        <p>MU</p>
                        <p className="text-accent">DIMENSION</p>
                    </span>

                    <p className="text-sm md:text-xs lg:text-xl xl:text-2xl">Sua diversão começa aqui!</p>
                </div>

                <RegisterForm />
            </div>

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        </section>
    );
};


export default HeaderSection;