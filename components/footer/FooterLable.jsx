import Link from "next/link";
export default function FooterLable({ data }) {
  return (
    <>
      <div className="top">
        <Link href={'/'} className="logo">{data.title}</Link>

        <div className="social">
          {data.social_links.map((elem) => (
            <a href={elem.url} key={elem.id} target="_blank">
              <img src={elem.image} alt={elem.url} />
            </a>
          ))}
        </div>

        <div>
          {data.contact.map((elem) => (
            <div key={elem.id} className="contact">
              <img src={elem.image} alt="contact" />
              <p>{elem.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bottom">
        <p>{data.credit}</p>
      </div>
    </>
  );
}
