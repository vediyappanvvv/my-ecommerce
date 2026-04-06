import { useNavigate } from 'react-router-dom'
import { categories } from '../assets/assets'

const Categories = () => {
  const navigate = useNavigate();

  return (
    <div className="px-4 md:px-10 lg:px-20 py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
        Categories
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {categories.map((category, index) => (
          <div
            key={index}
            onClick={() => navigate(`/products/${category.path.toLowerCase()}`)}
            style={{ backgroundColor: category.bgColor }}
            className="group flex flex-col items-center justify-center rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center mb-4">
              <img
                src={category.image}
                alt={category.text}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <p className="text-gray-800 font-semibold text-sm md:text-base text-center">
              {category.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Categories