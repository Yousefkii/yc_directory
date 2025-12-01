import Link from 'next/link'
import logo from '../public/logo.png'
import { auth,signOut,signIn } from '../auth'
import { sign } from 'crypto'
import { redirect } from 'next/dist/server/api-utils'

const Navbar = async() => {
const session = await auth()

  return (
    <header className=' px-5 py-3 bg-white shadow-sm font-sans'>
        <nav className='flex justify-between items-center'>
            <Link href="./"> <img src="logo.png" alt='Logo' width={144} height={30}/></Link>
        
        <div className='flex items-center gap-5 text-block text-black'>
         {session && session?.user ? (
            <>
            <form action={async ()=>{
                "use server";
                await signIn('google')
            }}>
              <button type='submit'>
                create
              </button>
            </form>

            <form action={async ()=>{
                "use server";
                await signOut({redirectTo:"/"})}}>
                    <button type='submit'>
                Logout
                    </button>
            </form>
            <Link href={'/user/&{session?.id}'}>
            <span>{session?.user?.name}</span>
            </Link>
            </>
         ):
         (
            <form action={async()=>{
                "use server";
                await signIn('google')}}>
                <span></span>
                <button type='submit'>
                Login
                </button>
            </form>
            
         )
         }
        </div>
    </nav>
    </header>
  )
}

export default Navbar