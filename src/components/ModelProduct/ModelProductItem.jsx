const ModelProductItem = ({models}) => {
	
	return (
		<>
		 {models.map(({name, image}, index) => (
		 	<img 
		 		key={index} 
		 		src={image} 
		 		alt={`Modelo de ${name}`} 
		 		className="w-full sticky left-0 md:w-0 md:h-auto md:grow object-cover md:opacity-80 md:transition md:duration-500 md:hover:cursor-crosshair md:hover:w-100 md:hover:opacity-100 md:hover:contrast-110 rounded-md"
		 		/>
		 ))}
		</>
	)
}

export default ModelProductItem