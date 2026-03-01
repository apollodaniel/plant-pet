"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
	type CarouselApi,
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { MoveHorizontal } from "lucide-react";
import Image from "next/image";

interface PlantPet {
	title: string;
	description: string;
	img: string;
	price: number;
}

const plantPets: PlantPet[] = [
	{
		title: "Pot with mango tree",
		description: "Manguito: shade and sweet fruit for your balcony!",
		img: "/mango.jpg",
		price: 120,
	},
	{
		title: "Cactus in a pot",
		description: "Espeto: spiky charm, low maintenance!",
		img: "/cactus.jpg",
		price: 99,
	},
	{
		title: "Bonsai",
		description: "Zen: peace and elegance in miniature!",
		img: "/bonsai.jpg",
		price: 56,
	},
	{
		title: "Pot with orchid",
		description: "Florita: vibrant floral sophistication!",
		img: "/plant1.jpg",
		price: 156,
	},
	{
		title: "Horseplant",
		description: "Cavalinho: exotic and easy to care for!",
		img: "/horseplant.jpg",
		price: 72,
	},
];

export default function Products() {
	const [api, setApi] = useState<CarouselApi>();
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [snapCount, setSnapCount] = useState(0);

	useEffect(() => {
		if (!api) return;

		const handleSelect = () => {
			setSelectedIndex(api.selectedScrollSnap());
		};

		const handleReInit = () => {
			setSnapCount(api.scrollSnapList().length);
			setSelectedIndex(api.selectedScrollSnap());
		};

		handleReInit();
		api.on("select", handleSelect);
		api.on("reInit", handleReInit);

		return () => {
			api.off("select", handleSelect);
			api.off("reInit", handleReInit);
		};
	}, [api]);

	return (
		<div
			id="products"
			className="from-background via-background to-secondary/35 relative flex min-h-[100vh] w-full flex-col items-center justify-center overflow-hidden bg-linear-to-b px-6 py-16 sm:px-12 lg:px-20"
		>
			<div className="bg-primary/20 pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full blur-3xl" />
			<div className="bg-secondary/50 pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full blur-3xl" />

				<div className="relative z-10 flex w-full max-w-6xl flex-col items-center gap-10">
					<div className="flex max-w-xl flex-col items-center gap-3 text-center">
						<h1 className="text-3xl font-bold sm:text-4xl">
							Explore our <span className="text-primary">plants</span>
						</h1>
					<p className="text-muted-foreground text-sm sm:text-base">
						Healthy, playful, and home-ready companions with curated
						care instructions.
					</p>
				</div>
				<Carousel
					setApi={setApi}
					className="w-full px-1 sm:px-2 md:px-10"
					title="Some plants"
					opts={{
						align: "start",
						loop: true,
						skipSnaps: false,
					}}
				>
					<CarouselContent className="items-stretch pb-2">
						{plantPets.map((e) => (
							<CarouselItem
								className="basis-full sm:basis-1/2 lg:basis-1/3"
								key={e.title}
							>
								<div className="h-full p-1.5">
									<Card className="group border-primary/20 bg-card/90 h-full gap-0 overflow-hidden rounded-2xl p-0 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
										<div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[4/5]">
											<Image
												src={e.img}
												alt={e.title}
												width={400}
												height={500}
												className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
											/>
											<p className="bg-background/90 absolute right-3 bottom-3 rounded-full px-3 py-1 text-sm font-semibold shadow-sm backdrop-blur-sm">
												${e.price}
											</p>
										</div>
										<div className="flex h-full flex-col gap-3 p-4 sm:p-5">
											<h3 className="text-lg leading-tight font-semibold">
												{e.title}
											</h3>
											<p className="text-muted-foreground text-sm leading-relaxed">
												{e.description}
											</p>
											<Button
												size="sm"
												className="mt-auto w-full"
											>
												Add to cart
											</Button>
										</div>
									</Card>
								</div>
							</CarouselItem>
						))}
					</CarouselContent>
					<div className="mt-4 flex flex-col items-center gap-2 md:hidden">
						<div className="flex items-center gap-2">
							{Array.from({ length: snapCount }).map(
								(_, index) => (
									<span
										key={index}
										aria-hidden="true"
										className={`block h-2 rounded-full transition-all duration-300 ${
											index === selectedIndex
												? "bg-primary w-5"
												: "bg-muted-foreground/35 w-2"
										}`}
									/>
								),
							)}
						</div>
						<p className="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
							<MoveHorizontal
								className="size-3.5"
								aria-hidden="true"
							/>
							Swipe to browse
						</p>
					</div>
					<CarouselPrevious className="border-primary/30 bg-background/85 text-primary hover:bg-primary hover:text-primary-foreground !top-[45%] !left-0 hidden size-10 shadow-md backdrop-blur-sm md:inline-flex" />
					<CarouselNext className="border-primary/30 bg-background/85 text-primary hover:bg-primary hover:text-primary-foreground !top-[45%] !right-0 hidden size-10 shadow-md backdrop-blur-sm md:inline-flex" />
				</Carousel>
			</div>
		</div>
	);
}
