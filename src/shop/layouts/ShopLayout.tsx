import { Outlet } from "react-router"
import { CustomHeader } from "../components/CustomHeader"
import { CustomFooter } from "../components/CustomFooter"

//contenido estatico de mi pagina
export const ShopLayout = () => {

  return (
    <div>
      <CustomHeader/>
      <Outlet/>
      <CustomFooter/>
    </div>
  )
}

