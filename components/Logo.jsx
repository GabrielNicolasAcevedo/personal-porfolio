import Link from 'next/link'

const Logo = () => {
  return (
    <Link href='/' className='text-[28px] font-normal' >
      Gabriel<span className='text-4xl text-accent'>.</span>
    </Link>
  )
}

export default Logo