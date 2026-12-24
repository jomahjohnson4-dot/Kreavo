import { navtab } from '@/constrants/navigation';
import React from 'react'

export default function Navigation() {
  return (
    <div className="flex gap-8  ">
      {navtab.map((johnson)=>(
        <a key={johnson.name} href={johnson.href}>
          {johnson.name}
        </a>
      ))}
    </div>
  )
}
