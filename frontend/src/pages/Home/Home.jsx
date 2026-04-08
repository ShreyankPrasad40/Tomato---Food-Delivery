import React from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import AppDownload from '../../components/AppDownload/AppDownload'
import BetterFood from '../../components/BetterFood/BetterFood'
import TrendingGallery from '../../components/TrendingGallery/TrendingGallery'
import OurPromise from '../../components/OurPromise/OurPromise'
import ChefSelection from '../../components/ChefSelection/ChefSelection'

const Home = () => {
  return (
    <div>
      <Header/>
      <TrendingGallery/>
      <ChefSelection/>
      <OurPromise/>
      <BetterFood/>
      <AppDownload/>
    </div>
  )
}

export default Home
