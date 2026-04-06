import React from 'react'
import MainBanner from '../components/MainBanner'
import Categories from '../components/Categories'
import BestSeller from '../components/BestSeller'
import BottumBanner from '../components/BottumBanner'
import NewsLetter from '../components/NewsLetter';



const Home = () => {
  return (
    <div className='mt-10 '>
      <MainBanner/> 
      <Categories/> 
      <BestSeller/> 
      <BottumBanner />   
      <NewsLetter/>     
    </div>
  )
}

export default Home
