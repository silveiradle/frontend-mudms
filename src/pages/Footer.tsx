
const FooterSection = () => {
    return (
        <footer className="grid grid-flow-col grid-cols-12 bg-primary"
            aria-labelledby="footer-section"
        >
            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>

            <div
                className="col-span-12 md:col-span-10 lg:col-span-8 h-full p-4 text-text flex flex-col items-center"
            >
                <p className="text-xs text-gray-600">MU Dimension - 2025</p>
            </div>

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        </footer >
    )
}

export default FooterSection