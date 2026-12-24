import Background from '@/components/Layout/Background';
import React from 'react'
import HeroLeft from './LandingHeroComponents/HeroLeft';
import HeroRight from './LandingHeroComponents/HeroRight';


export default function LandingHero() {
  return (
    <div className="flex min-h-dvh">
      <Background/>
      <HeroRight/>
      <HeroLeft/>
    </div>
  )
}
