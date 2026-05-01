import React from 'react'
import ServiceHero from '../components/ServiceHero'
import ServicesSection from '../components/ServicesSection'
import ServiceCard from '../components/ServiceCard'
import ServiceCTA from '../components/ServiceCTA'

export default function Services() {
  return (
    <>
      <ServiceHero/>
      <ServicesSection/>
      <ServiceCard/>
      <ServiceCTA/>
    </>
  )
}
