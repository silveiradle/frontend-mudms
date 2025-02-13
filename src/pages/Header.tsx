import LogoDMS from "../assets/logo.png";
import GameImage from "../assets/catls20220628mobile.jpg";
import RegisterForm from "../components/RegisterForm";
import DiscordSvg from "../../public/assets/discord.svg";

const HeaderSection = () => {

    return (
        <header
            id="inicio"
            className="min-h-[80vh] from-accent to-primary via-secondary bg-radial-[at_75%_100%] grid grid-flow-col grid-cols-12 relative"
            aria-labelledby="header-title"
        >
            <img
                src={GameImage}
                alt="Imagem de fundo do jogo, mostrando elementos visuais de MU Dimension"
                className="h-[80vh] w-full object-cover absolute opacity-10"
                loading="lazy"
                aria-hidden="true"
            />

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>

            <section
                className="col-span-12 md:col-span-10 lg:col-span-8 h-full gap-2 p-8 flex flex-row items-center justify-evenly text-text z-10 flex-wrap"
                aria-labelledby="header-title"
            >
                <div className="flex flex-col md:gap-4 items-center justify-center">
                    <figure className="flex flex-col items-center">
                        <img
                            src={LogoDMS}
                            alt="Logotipo do servidor MU Dimension"
                            className="w-1/2 md:h-[180px] md:w-[180px] lg:h-[300px] lg:w-[300px] xl:h-[350px] xl:w-[350px]"
                            loading="lazy"
                        />
                        <figcaption className="sr-only">Logotipo do servidor MU Dimension</figcaption>
                    </figure>

                    <h1 id="header-title" className="inline-flex gap-2 text-xl md:text-xl lg:text-4xl xl:text-4xl font-bold">
                        <span>MU</span>
                        <span className="text-accent">DIMENSION</span>
                    </h1>

                    <h2 className="text-sm md:text-xs lg:text-xl xl:text-2xl">Sua diversão começa aqui!</h2>
                    <button
                        onClick={() => window.open("https://discord.gg/V78dMdmx", "_blank", "noopener,noreferrer")}
                        className="my-8 animate-bounce px-4 py-1 rounded-md border-[1px] border-accent text-white flex flex-row items-center justify-center gap-4 hover:bg-accent transition-colors hover:cursor-pointer">
                        <img src={DiscordSvg} className="w-4 h-4 text-white" /> Acesse nosso <b>Discord</b> →
                    </button>

                </div>

                <RegisterForm />
            </section>

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        </header >
    );
};

export default HeaderSection;
