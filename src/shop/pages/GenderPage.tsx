import { products } from '@/data/products.mock';
import { useParams } from 'react-router';

import { CustomJumbotron } from '@/shop/components/CustomJumbotron';
import { ProductsSection } from '../components/ProductsSection';
import { CustomPagination } from '@/components/CustomPagination';


export const GenderPage = () => {
  const { gender } = useParams();

  const genderLabel =
    gender === 'men' ? 'Hombres' : gender === 'women' ? 'Mujeres' : 'Niños';

  return (
    <>
      <CustomJumbotron title={`Productos para ${genderLabel}`}/>

      <ProductsSection products={products}/>

      <CustomPagination totalPages={7}/>
    </>
  );
};