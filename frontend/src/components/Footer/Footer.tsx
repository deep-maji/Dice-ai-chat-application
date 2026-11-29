function Footer() {
  return (
    <div className='w-full border-t p-4 flex flex-col justify-center items-center'
      style={{
        backgroundImage:
          "linear-gradient(to right, color-mix(in oklch, var(--border) 15%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--border) 45%, transparent) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
      }}>
      {/* Logo */}
      <div className='font-bold text-6xl'>
        {import.meta.env.VITE_APP_NAME || "Dice"}
      </div>

      {/* Copy right section */}
      <div className='font-light mt-2'>
        © 2026 Deep Maji. All rights reserved.
      </div>
    </div>
  )
}

export default Footer