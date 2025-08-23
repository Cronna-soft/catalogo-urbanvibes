import ModelProductItem from './ModelProductItem.jsx'
import { models } from '../../data/modelProduct.js'

export const ModelProductSection = () => {
	
	return (
		<section className="py-20 bg-gray-50 h-[80vh]">
			<div className="max-w-6xl h-full mx-auto px-4 flex gap-2 w-[300px] p-3 overflow-x-scroll md:overflow-hidden md:w-full md:h-full md:gap-6">
				<ModelProductItem models={models} />
			</div>
		</section>
	)
}