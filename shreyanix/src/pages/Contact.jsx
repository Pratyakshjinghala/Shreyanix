import React from 'react'
import ContactHero from '../components/ContactHero'
import ContactCTA from '../components/ContactCTA'
import ContactForm from '../components/ContactForm'
import ContactFaq from '../components/ContactFaq'
import ContactWhyChooseUs from '../components/ContactWhyChooseUs'

export default function Contact() {
  return (
    <>
      <ContactHero/>
      <ContactWhyChooseUs/>
      <ContactForm/>
      <ContactFaq/>
      <ContactCTA/>
    </>
  )
}
