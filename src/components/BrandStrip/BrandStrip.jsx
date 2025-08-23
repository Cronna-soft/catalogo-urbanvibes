import {brands} from "../../data/brands.js"

export const BrandStrip = () => {

	const brand = [...brands, ...brands]

	return (
	 <section className="bg-white py-6 overflow-hidden">
	 	<div className="animate-scroll px-8">
	 		{brand.map((img, index) => (
	 			<img 
	 				key={index}
	 				src={img.url} 
	 				alt={`Marca ${img.alt}`} 
	 				className="h-15 sm:h-25 grayscale opacity-80 hover:opacity-100 transition"
	 			/>
	 		))}
	 	</div>
	 </section>
	)
}