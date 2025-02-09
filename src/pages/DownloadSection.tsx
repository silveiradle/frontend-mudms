import Button from "../components/Button"

const DownloadSection = () => {

    return (
        <section id="downloads" className="w-full h-[320px] from-accent to-primary via-secondary bg-radial-[at_10%_150%] text-white flex flex-col items-center justify-center gap-4 p-8">

            <p className="text-3xl md:text-4xl">Jogue agora</p>
            <span className="text-5xl md:text-6xl inline-flex gap-4 font-bold">MU <p className="text-accent">DIMENSION</p></span>
            <p className="text-text text-sm">Acesse o nosso servidor baixando e instalando o client.</p>

            <Button
                onClick={() => window.open("https://download1326.mediafire.com/tkpkrukalgqgBlPDlCyugHbZ4tc9_AEFetmp9zHXFYlSU-bDC-3bPmFfflOg544weUnQRTrVYZLlxH-n3uvBQlB6y_r-a6B9ReQeN2omTURbAAU1W8ywCPMNC7K6_xvIzfxAVaiQBSyeHgxOVGP5_C_1_am0xUHHSp_0vq_OczHNpG_1/dn4bet172f7oznn/MU_Dimension_Setup.exe")}
                className="animate-bounce">
                Baixar instalador
            </Button>

        </section >
    )
}

export default DownloadSection