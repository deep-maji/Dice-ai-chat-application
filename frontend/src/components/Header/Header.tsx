import { Link } from 'react-router-dom'
import { Button } from '../ui/button'
import { useAuth } from '@/hooks/useAuth'

function Header() {

  const { auth } = useAuth();

  return (
    <header className='w-full p-3 border-b' style={{
      backgroundImage: "linear-gradient(to right, color-mix(in srgb, var(--color-outline-variant) 22%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--color-outline-variant) 22%, transparent) 1px, transparent 1px)",
      backgroundSize: "56px 56px",
    }}>
      <nav className='w-full flex justify-between items-center'>
        {/* Logo */}
        <Link to="/">
          <div>
            {import.meta.env.VITE_APP_NAME || "Dice"}
          </div>
        </Link>

        {/* Nav action */}
        {auth === null ?
          <div className='flex justify-between items-center gap-2'>
            <Link to="/login"><Button variant="outline">Log in</Button></Link>
            <Link to="/signup"><Button>Sign up</Button></Link>
          </div>
          :
          <Link to="/c"><Button variant="outline">Dashboard</Button></Link>
        }
      </nav>
    </header>
  )
}

export default Header