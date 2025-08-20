import { CustomPagination } from "@/components/CustomPagination"
import { CustomJumbotron } from "../components/CustomJumbotron"
import { ProductsSection } from "../components/ProductsSection"
import { products } from "@/data/products.mock"

export const HomePage = () => {
  return (
    <>
      <CustomJumbotron title='Todos los productos'/>
      <h1 className="font-montserrat">Home page</h1>
      <ProductsSection products={products}/>
      <CustomPagination totalPages={5}/>
    </>
  )
}
