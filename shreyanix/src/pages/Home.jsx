import React from 'react'
import HeroSection from '../components/HeroSection'
import WhyChooseUs from '../components/WhyChooseUs'
import ProcessSection from '../components/ProcessSection'
import HomeCTA from '../components/HomeCTA'
import ServiceCard from '../components/ServiceCard'
import InsideShreyaNix from '../components/InsideShreyaNix'
import HomeBlogs from '../components/HomeBlogs'


export default function Home() {
  return (
    <>
      <HeroSection/>
      <WhyChooseUs/>
      <ProcessSection/>
      <ServiceCard/>
      <HomeBlogs/>
      <InsideShreyaNix/>
      <HomeCTA/>
     
    </>
  )
}
