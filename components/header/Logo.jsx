import Link from 'next/link'

export default function Logo({logo}) {
  return (
    <Link href={'/'} className='logo'>
        <img src={logo.image} alt="Logo" />
    </Link>
  )
}
