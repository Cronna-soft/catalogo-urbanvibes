import contactHero from '../../assets/banner_contacto.webp'

export const ContactBanner = () => {

	return (
		<img 
			src={contactHero} 
			alt="Banner de la marca con redes" 
			className="w-full h-100 object-cover object-right md:object-bottom lg:object-center"
		/>
	)
}