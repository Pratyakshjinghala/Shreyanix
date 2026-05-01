import React from 'react'
import { Helmet } from "react-helmet-async";
import ProjectsHero from '../components/ProjectsHero'
import ProjectShowcase from '../components/ProjectShowcase'
import ProjectExecutionProcess from '../components/ProjectExecutionProcess';
import ProjectCTA from '../components/ProjectCTA';

export default function Projects() {
  return (
    <>
<Helmet>
  <title>Our Projects | ShreyaNix Solutions</title>
  <meta
    name="description"
    content="Explore our portfolio of web, mobile, SaaS, and cloud projects built for modern businesses."
  />
</Helmet>
      <ProjectsHero/>
      <ProjectShowcase/>
       <ProjectExecutionProcess/>
       <ProjectCTA/>
    </>
  )
}
