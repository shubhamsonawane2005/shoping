import CategoryBar from '../component/CategoryBar'
import DetailsBar from '../component/DetailsBar'
import DealBar from '../component/Home/DealBar'
import DiscontBar from '../component/Home/DiscountBar'
import Hero from '../component/Home/Hero'
import Offer from '../component/Home/Offer'
import ProductBar from '../component/ProductBar'
import Newsletter from './Newsletter'

const Home = () => {
  return (
    <>
      <Hero />
      <DetailsBar />
      <CategoryBar />
      <ProductBar />
      <Offer />
      <DealBar />
      <DiscontBar />
      <Newsletter />
    </>
  )
}

export default Home
