"use client"
import Btn from "@/components/atoms/Button/Btn";
import Link from "next/link";
import backgroundImage from "@/assets/images/house7.jpg";
import InHouse from '@/assets/images/house2.jpg'
import house1 from '@/assets/images/house1.jpg'
import house5 from '@/assets/images/house5.jpg'
import house6 from '@/assets/images/house6.jpg'
import house8 from '@/assets/images/house8.jpg'
import InsideRight from '@/assets/images/house4.jpg'
import InsideLeft from '@/assets/images/house3.jpg'
import InHouseKitchen from '@/assets/images/in-house6.jpg'
import InHouseLivingRoom from '@/assets/images/in-house3.jpg'
import InHouseBathroom from '@/assets/images/in-house10.jpg'
import InHouseRoom from '@/assets/images/in-house8.jpg'
import Image, { StaticImageData } from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, HeartIcon, ChevronLeft, ChevronRight } from "lucide-react";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";


export default function HomePage() {
    const [counter, setCounter] = useState<number>(0);
    const [counter2, setCounter2] = useState<number>(0);
    const [counter3, setCounter3] = useState<number>(0);
    const [counter4, setCounter4] = useState<number>(0);

    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4000 })]);

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    const [carrosel] = useState<Array<{
        image: StaticImageData,
        local: string,
        details: Array<{
            text: string,
            number: string
        }>
    }>>([
        {
            image: InHouse,
            local: "Talatona, Luanda",
            details: [
                { text: "Quartos", number: "3" },
                { text: "Banheiros", number: "2" },
                { text: "Vagas", number: "2" }
            ]
        },
        {
            image: house1,
            local: "Lossambo, Huambo",
            details: [
                { text: "Quartos", number: "4" },
                { text: "Banheiros", number: "3" },
                { text: "Vagas", number: "2" }
            ]
        },
        {
            image: house5,
            local: "Benguela",
            details: [
                { text: "Quartos", number: "3" },
                { text: "Banheiros", number: "2" },
                { text: "Área", number: "180m²" }
            ]
        },
        {
            image: house6,
            local: "Nova Vida, Luanda",
            details: [
                { text: "Quartos", number: "2" },
                { text: "Banheiros", number: "1" },
                { text: "Vagas", number: "1" }
            ]
        },
        {
            image: house8,
            local: "Morro Bento, Luanda",
            details: [
                { text: "Quartos", number: "5" },
                { text: "Banheiros", number: "4" },
                { text: "Vagas", number: "3" }
            ]
        },
    ]);

    const numbers = [
        {
            number: 30,
            setNumber: setCounter
        },
        {
            number: 10,
            setNumber: setCounter2
        },
        {
            number: 5,
            setNumber: setCounter3
        },
        {
            number: 100,
            setNumber: setCounter4
        }
    ]

    function gradeNumbers() {
        numbers.map(({ number, setNumber }) => {
            const interval = setInterval(() => {
                setNumber((prevCounter: number) => {
                    if (prevCounter >= number) {
                        clearInterval(interval);
                        return number;
                    }
                    return prevCounter + 1;
                });
            }, 1000 / number);
        })
    }

    useEffect(() => {
        gradeNumbers()
    }, []);


    return (
        <div className="font-medium mx-6">
            <header className="py-4">
                <div className="flex flex-row items-center justify-between">
                    <p className="text-xl md:text-2xl font-semibold">Housefy</p>
                    <ul className="hidden md:flex flex-row items-center gap-5">
                        <li><Link href="#">About</Link></li>
                        <li><Link href="#">Services</Link></li>
                        <li><Link href="#">Contact</Link></li>
                        <li><Link href="#">Pricing</Link></li>
                    </ul>
                    <div className="flex flex-row items-center gap-2">
                        <Btn variant="primary" label="Registrar" />
                    </div>
                </div>
            </header>
            <section className="w-full h-[calc(100vh-100px)] flex relative rounded-2xl">
                <div className="bg-black/50 absolute top-0 left-0 w-full h-full z-10 rounded-2xl" />
                <Image
                    src={backgroundImage}
                    alt="Background"
                    className="w-full h-full bg-top object-cover rounded-2xl"
                    loading="eager"
                />

                <div className="absolute inset-0 flex items-center justify-center md:block md:top-40 md:left-60 text-white z-30 max-w-xl px-6 md:px-0">
                    <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left">
                        <h1 className="text-3xl md:text-5xl font-bold">Encontre o imóvel perfeito para você</h1>
                        <p className="text-sm md:text-md font-medium">Somos uma empresa especializada na compra, venda e aluguel de imóveis, dedicada a oferecer as melhores soluções para quem busca realizar o sonho da casa própria.</p>
                        <div className="flex flex-col md:flex-row items-center gap-2">
                            <Btn variant="primary" label="Ver Imóveis" />
                            <Btn variant="primary" className="bg-transparent border hover:bg-transparent" label="Alugar Imóveis" />
                        </div>
                    </div>
                </div>

                <div className="relative md:absolute bg-background md:bottom-0 md:right-0 w-full md:w-auto z-20 rounded-tl-2xl p-6 md:p-10">
                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl md:text-4xl font-bold">Quem somos?</h1>
                        <p className="text-sm md:text-md font-normal">Somos uma empresa especializada na compra, venda e aluguel de imóveis, dedicada a oferecer as melhores soluções para quem busca realizar o sonho da casa própria.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 w-full gap-2 p-4">
                        {[
                            { number: counter, label: "Imóveis disponíveis" },
                            { number: counter2, label: "Clientes satisfeitos" },
                            { number: counter3, label: "Anos de experiência" },
                            { number: counter4, label: "Clientes únicos" },
                        ].map((item, index) => (
                            <div key={index}>
                                <p className="text-3xl md:text-5xl text-primary font-bold">{`${item.number}K`}</p>
                                <p className="text-xs md:text-md">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mt-10 md:mt-20 mb-10 md:mb-20">
                <div className="flex flex-col md:flex-row items-start justify-between gap-4 md:gap-2 mb-6 md:mb-10">
                    <div className="text-2xl md:text-4xl font-bold">
                        <p className="text-foreground">Descubra o imóvel ideal para você</p>
                        <h2 className="text-primary">Os Melhores imóveis para você</h2>
                    </div>
                    <div className="w-full md:max-w-4xl">
                        <p className="text-sm md:text-md">
                            Somos uma empresa especializada na compra, venda e aluguel de imóveis,
                            dedicada a oferecer as melhores soluções para quem busca realizar o sonho
                            da casa própria. Nossos imóveis são selecionados a dedo para atender as
                            suas necessidades. Seja qual for o seu estilo ou orçamento, temos a casa
                            perfeita esperando por você. Navegue por nossos imóveis e encontre a casa
                            dos seus sonhos!</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="bg-primary rounded-2xl h-[400px] md:h-full w-full flex relative">
                        <div className="absolute top-5 right-5 bg-white rounded-full p-2 z-10">
                            <HeartIcon className="cursor-pointer" />
                        </div>

                        <div className="absolute bottom-5 w-full rounded-full p-2">
                            <div className="w-full bg-white/60 px-4 md:px-10 py-4 md:py-6 rounded-2xl">
                                <div className="flex justify-between items-center w-full">
                                    <div className="flex items-center justify-between w-full gap-2">
                                        <p className="font-bold text-2xl md:text-4xl text-secondary">AOA 500.000,00</p>
                                        <div className="bg-primary hover:bg-primary-100 transition-all duration-300 ease-in-out rounded-full p-2">
                                            <ArrowUpRight className="text-white cursor-pointer hover:scale-105" />
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-2 md:mt-4 text-secondary text-sm md:text-md">
                                    <p className="">
                                        Este imóvel fica no Talatona,
                                        condomineo Palmeiras. Possuí 4 quartos,
                                        2 banheiros, 2 salas. Está localizado a
                                        10 minutos do aeroporto. a última vez que ele
                                        foi remodelado foi em 2022.

                                    </p>
                                </div>
                            </div>
                        </div>
                        <Image
                            src={backgroundImage}
                            alt="Background"
                            className="w-full h-full bg-top object-cover rounded-2xl"
                            loading="eager" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="bg-primary aspect-square rounded-2xl flex relative">
                            <div className="absolute top-2 right-2 md:top-5 md:right-5 bg-white rounded-full p-1 md:p-2 z-10">
                                <HeartIcon className="cursor-pointer w-4 h-4 md:w-5 md:h-5" />
                            </div>
                            <Image
                                src={InHouseKitchen}
                                alt="Background"
                                className="w-full h-full bg-top object-cover rounded-2xl"
                                loading="eager" />
                        </div>

                        <div className="bg-primary aspect-square rounded-2xl flex relative">
                            <div className="absolute top-2 right-2 md:top-5 md:right-5 bg-white rounded-full p-1 md:p-2 z-10">
                                <HeartIcon className="cursor-pointer w-4 h-4 md:w-5 md:h-5" />
                            </div>

                            <Image
                                src={InHouseRoom}
                                alt="Background"
                                className="w-full h-full bg-top object-cover rounded-2xl"
                                loading="eager" />
                        </div>
                        <div className="bg-primary aspect-square rounded-2xl flex relative">
                            <div className="absolute top-2 right-2 md:top-5 md:right-5 bg-white rounded-full p-1 md:p-2 z-10">
                                <HeartIcon className="cursor-pointer w-4 h-4 md:w-5 md:h-5" />
                            </div>

                            <Image
                                src={InHouseLivingRoom}
                                alt="Background"
                                className="w-full h-full bg-top object-cover rounded-2xl"
                                loading="eager" />
                        </div>
                        <div className="bg-primary aspect-square rounded-2xl flex relative">
                            <div className="absolute top-2 right-2 md:top-5 md:right-5 bg-white rounded-full p-1 md:p-2 z-10">
                                <HeartIcon className="cursor-pointer w-4 h-4 md:w-5 md:h-5" />
                            </div>

                            <Image
                                src={InHouseBathroom}
                                alt="Background"
                                className="w-full h-full bg-top object-cover rounded-2xl"
                                loading="eager" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="my-10 md:my-20 relative flex flex-col md:flex-row items-center justify-center w-full overflow-hidden py-10 md:py-20">
                <div className="hidden md:block absolute -left-70">
                    <Image
                        src={InsideLeft}
                        alt="Background"
                        className="h-[328px] w-[828px] bg-top object-cover rounded-2xl"
                        loading="eager"

                    />
                </div>

                <div className="relative z-10 w-full md:max-w-xl px-6 md:px-0">
                    <div className="flex flex-col gap-4 md:gap-2 justify-center py-8 md:py-15 text-center items-center">
                        <div className="text-3xl md:text-4xl italic text-center font-bold text-foreground">
                            <p>
                                Se você pode sonhar,
                            </p>
                            <p>
                                você pode realizar
                            </p>
                        </div>
                        <div className="w-full md:w-2/3 text-sm md:text-base">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate fugiat dignissimos exercitationem veritatis laborum perferendis esse ab et nam illo ipsa, maiores modi autem ullam minus? Error ducimus ipsa aliquam.
                        </div>

                        <Btn label="Explorar Imóveis" variant="primary" />
                    </div>

                </div>

                <div className="hidden md:block absolute -right-70 top-40">
                    <Image
                        src={InsideRight}
                        alt="Background"
                        className="h-[328px] w-[828px] bg-top object-cover rounded-2xl"
                        loading="eager"

                    />
                </div>
            </section>

            <section className="mb-20">
                <div className="flex justify-center items-center">
                    <div className="text-center flex flex-col items-center">
                        <h1 className="text-2xl md:text-4xl font-bold text-foreground italic">Vivendas disponíveis</h1>
                        <div className="rounded-full border w-fit mt-5 mb-10">
                            <p className="text-base font-semibold text-foreground p-2">Explorar mais imóveis</p>
                        </div>
                    </div>
                </div>

                <div className="relative px-6">
                    <div className="overflow-hidden" ref={emblaRef}>
                        <div className="flex">
                            {carrosel.map((item, index) => (
                                <div
                                    key={index}
                                    className="relative overflow-hidden flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 px-2"
                                >
                                    <div className="relative h-xl w-full">
                                        <Image
                                            src={item.image}
                                            alt="Background"
                                            className="w-full h-full bg-top object-cover rounded-2xl"
                                            loading="eager"
                                        />
                                        <div className="absolute bg-background bottom-0 left-0 z-20 rounded-tr-2xl p-2 pr-10">
                                            <div className="flex flex-col gap-3">
                                                <h1 className="text-xl font-bold">{item.local}</h1>
                                                <div className="flex gap-5">
                                                    {item.details.map((detail, idx) => (
                                                        <div className="flex flex-col items-center" key={idx}>
                                                            <p className="text-secondary">{detail.number}</p>
                                                            <p>{detail.text}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={scrollPrev}
                        className="absolute left-1 md:left-0 top-1/2 -translate-y-1/2 bg-white/80 md:bg-white rounded-full p-1 md:p-2 shadow-md hover:bg-gray-100 transition-all z-10"
                        aria-label="Anterior"
                    >
                        <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
                    </button>
                    <button
                        onClick={scrollNext}
                        className="absolute right-1 md:right-0 top-1/2 -translate-y-1/2 bg-white/80 md:bg-white rounded-full p-1 md:p-2 shadow-md hover:bg-gray-100 transition-all z-10"
                        aria-label="Próximo"
                    >
                        <ChevronRight className="w-4 h-4 md:w-6 md:h-6" />
                    </button>
                </div>

            </section>
        </div>

    )
}
