import Link from "next/link";

export default function Navbar({navbar}) {
  return (
    <nav>
        {
            navbar.map(elem => (
                <Link href={elem.route} key={elem.id}>{elem.title}</Link>
            ))
        }
    </nav>
  )
}
