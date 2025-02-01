const FooterSection = () => {
    return (
        <footer className="grid grid-flow-col grid-cols-12 bg-secondary"
            aria-labelledby="footer-section"
        >
            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>

            <div
                className="col-span-12 md:col-span-10 lg:col-span-8 h-full p-4 text-text flex flex-row justify-evenly items-center gap-4 flex-wrap"
            >

            </div>

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        </footer >
    )
}

export default FooterSection