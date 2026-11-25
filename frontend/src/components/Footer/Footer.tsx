import React from 'react'

function Footer() {
  return (
    <div className='w-full border-t p-4 flex flex-col justify-center items-center'>
      {/* Logo */}
      <div className='font-bold text-6xl'>
        {import.meta.env.VITE_APP_NAME}
      </div>

      {/* Copy right section */}
      <div className='font-light mt-2'>
        © 2026 Deep Maji. All rights reserved.
      </div>
    </div>
  )
}

export default Footer