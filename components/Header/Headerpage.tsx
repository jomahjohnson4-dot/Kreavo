import React from 'react'
import Auth from './Auth';
import Logo from './Logo';
import Navigation from './Navigation';

export default function Headerpage() {
  return (
    <div className="flex fixed  justify-between items-center w-full mt-4 max-w-6xl mx-auto inset-x-0 backdrop-blur-md text-black rounded-full px-4 py-2 border border-black/20 ">
      <Logo/>
      <Navigation/>
      <Auth/>
    </div>
  )
}
