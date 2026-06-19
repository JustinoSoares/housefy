import { Mail, Phone, MapPin, ChevronRight, Globe, MessageCircle, Share2 } from "lucide-react"
import Link from "next/link"

export default function Footer() {
    return (
        <footer>
            <div className=" ">
                <div className="bg-secondary overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2" />

                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 p-12 text-white">
                        <div className="flex flex-col gap-6">
                            <p className="text-2xl font-semibold">Housefy</p>
                            <p className="text-sm text-white/60 leading-relaxed">
                                Somos uma empresa especializada na compra, venda e aluguel de imóveis,
                                dedicada a oferecer as melhores soluções para quem busca realizar o sonho
                                da casa própria.
                            </p>
                            <div className="flex items-center gap-3">
                                {[
                                    { icon: Globe, label: "Website" },
                                    { icon: MessageCircle, label: "WhatsApp" },
                                    { icon: Share2, label: "Redes Sociais" },
                                ].map(({ icon: Icon, label }) => (
                                    <Link
                                        key={label}
                                        href="#"
                                        className="bg-white/10 p-2 rounded-full hover:bg-primary transition-all duration-300 ease-in-out"
                                        aria-label={label}
                                    >
                                        <Icon className="w-4 h-4" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-6">
                            <p className="text-lg font-bold relative w-fit after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
                                Links
                            </p>
                            <ul className="flex flex-col gap-3">
                                {["About", "Services", "Contact", "Pricing"].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="#"
                                            className="flex items-center gap-2 text-sm text-white/60 hover:text-primary transition-all duration-300 ease-in-out"
                                        >
                                            <ChevronRight className="w-3 h-3 text-primary" />
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-col gap-6">
                            <p className="text-lg font-bold relative w-fit after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
                                Serviços
                            </p>
                            <ul className="flex flex-col gap-3">
                                {["Comprar Imóvel", "Vender Imóvel", "Alugar Imóvel", "Avaliação"].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="#"
                                            className="text-sm text-white/60 hover:text-primary transition-all duration-300 ease-in-out"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-col gap-6">
                            <p className="text-lg font-bold relative w-fit after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
                                Contacto
                            </p>
                            <ul className="flex flex-col gap-4">
                                <li className="flex items-center gap-3 text-sm text-white/60">
                                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                                    Talatona, Luanda, Angola
                                </li>
                                <li className="flex items-center gap-3 text-sm text-white/60">
                                    <Phone className="w-5 h-5 text-primary shrink-0" />
                                    +244 900 000 000
                                </li>
                                <li className="flex items-center gap-3 text-sm text-white/60">
                                    <Mail className="w-5 h-5 text-primary shrink-0" />
                                    info@housefy.com
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="w-full text-white text-center text-[4rem] md:text-[10rem] lg:text-[15rem] font-semibold pb-6">
                        <p className="tracking-widest">Housefy</p>
                    </div>

                    <div className="relative z-10 border-t border-white/10 mx-12">
                        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
                            <p className="text-sm text-white/40">
                                &copy; {new Date().getFullYear()} Housefy. Todos os direitos reservados.
                            </p>
                            <div className="flex items-center gap-4 text-sm text-white/40">
                                <Link href="#" className="hover:text-primary transition-all duration-300 ease-in-out">
                                    Política de Privacidade
                                </Link>
                                <Link href="#" className="hover:text-primary transition-all duration-300 ease-in-out">
                                    Termos de Uso
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
