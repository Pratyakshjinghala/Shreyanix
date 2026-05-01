import React from 'react'
import AboutHero from '../components/AboutHero'
import WhoWeAre from '../components/WhoWeAre'
import MissionVision from '../components/MissionVision'
import CoreValues from '../components/CoreValues'
import WhyChooseUs from '../components/WhyChooseUs'
import ServiceCard from '../components/ServiceCard'
import AboutCTA from '../components/AboutCTA'

export default function About() {
  return (
    <>
      <AboutHero/>
      <WhoWeAre/>
      <MissionVision/>
      <CoreValues/>
      <ServiceCard/>
      <WhyChooseUs/>
      <AboutCTA/>
    </>
  )
}
