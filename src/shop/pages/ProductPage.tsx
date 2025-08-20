import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Minus, Plus, ShoppingCart } from "lucide-react"
import { useParams } from "react-router"
import { products } from "@/data/products.mock"


export const ProductPage=()=> {
	const {id}=useParams()
	const product = products.find((product)=> product.id === id)
	
	if(!product) return <h2>PRODUCT OUT OF STOCK</h2>
	const {name, price, image, category, description, sizes}=product

	//const [selectedImage, setSelectedImage] = useState(0)
	const [selectedSize, setSelectedSize] = useState("M")
	const [quantity, setQuantity] = useState(1)
		


	const incrementQuantity = () => setQuantity((prev) => prev + 1)
	const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1))

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden">
              <img
                src={image || "/placeholder.svg"}
                alt="Product main view"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Image Carousel 
            <div className="grid grid-cols-4 gap-3">
              {image.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-gray-50 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? "border-black" : "border-transparent hover:border-gray-300"
                  }`}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Product view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
			*/}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Title and Price */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-black">{name}</h1>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-semibold text-black">${price}</span>
                <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                  {category}
                </Badge>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-black">{description}</h3>
              <p className="text-gray-600 leading-relaxed">
                Crafted with premium materials and modern design, these urban sneakers combine comfort with style.
                Featuring a breathable mesh upper, cushioned sole, and durable construction, they're perfect for
                everyday wear and active lifestyles.
              </p>
            </div>

            {/* Size Selection */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-black">Size</h3>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg font-medium transition-colors ${
                      selectedSize === size
                        ? "border-black bg-black text-white"
                        : "border-gray-300 bg-white text-black hover:border-gray-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-black">Quantity</h3>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={decrementQuantity}
                  className="border-gray-300 hover:border-gray-400 bg-transparent"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-lg font-medium text-black min-w-[3rem] text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={incrementQuantity}
                  className="border-gray-300 hover:border-gray-400 bg-transparent"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="pt-4">
              <Button size="lg" className="w-full bg-black hover:bg-gray-800 text-white font-semibold py-4 cursor-pointer">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart - ${(price * quantity).toFixed(2)}
              </Button>
            </div>

            {/* Product Features */}
            <Card className="p-4 bg-gray-50 border-gray-200">
              <div className="space-y-2">
                <h4 className="font-semibold text-black">Product Features</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Premium leather and mesh construction</li>
                  <li>• Cushioned insole for all-day comfort</li>
                  <li>• Durable rubber outsole with grip pattern</li>
                  <li>• Available in multiple sizes</li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}