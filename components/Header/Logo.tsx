import React from 'react'
import Image from 'next/image'
export default function Logo() {
  return (
    <div className="flex items-center justify-center font-custom">
      {/* <Image src="/KreavoWhite.png" width={20} height={20} alt="Kreavo Logo" /> */}
      <span className="ml-2 text-lg font-bold">KreaVo</span>
    </div>
  )
}
