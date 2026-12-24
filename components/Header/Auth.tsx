import { authTab } from '@/constrants/navigation';
import React from 'react'

export default function Auth() {
  return (
    <div className="flex gap-8">
      {authTab.map((sipher)=>(
        <a key={sipher.name} href={sipher.href} >
          {sipher.name}
        </a>
      )
) }
    </div>
  )
}
