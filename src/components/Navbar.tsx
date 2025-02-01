import DMSLogo from "../assets/logo.png"

const Navbar = () => {
    return <nav className="h-[60px] bg-secondary p-4 flex justify-between items-center px-12">
        <div className="flex flex-row items-center justify-center">
            <img src={DMSLogo} className="h-10 w-10" />
            <span className="font-bold text-white inline-flex gap-1">MU <p className="text-accent">DIMENSION</p></span>
        </div>

        <ul className="hidden lg:flex gap-8 text-text">
            <a href="#inicio" className="hover:border-b-[1px] hover:text-accent px-4 border-accent rounded-md transition-colors">
                Iníco
            </a>
            <a href="#inicio" className="hover:border-b-[1px] hover:text-accent px-4 border-accent rounded-md transition-colors">
                Sobre
            </a>
            <a href="#inicio" className="hover:border-b-[1px] hover:text-accent px-4 border-accent rounded-md transition-colors">
                Ranking
            </a>
            <a href="#inicio" className="hover:border-b-[1px] hover:text-accent px-4 border-accent rounded-md transition-colors">
                Informações
            </a>
            <a href="#inicio" className="hover:border-b-[1px] hover:text-accent px-4 border-accent rounded-md transition-colors">
                Download
            </a>
        </ul>

        <button className="px-6 py-1 rounded-md bg-gradient-to-r from-accent to-primary border-[1px] border-accent hover:from-accent hover:to-accent hover:bg-accent transition-colors">
            <p className="text-white">Logar</p>
        </button>

    </nav>
}

export default Navbar;