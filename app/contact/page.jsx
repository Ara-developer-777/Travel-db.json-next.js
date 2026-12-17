import Lang from "@/lib/lang";
import axios from "@/lib/api";

export default async function ContactPage() {
  const lang = await Lang();
  const footer = (await axios.get(`footer?lang=${lang}`)).data[0];
  const navbar = (await axios(`navbar?lang=${lang}`)).data;
  const label = navbar.find((item) => item.route === "/contact")?.title || "Contact";

  return (
    <div className="page contact-page">
      <h2>{label}</h2>
      <div className="contact-list">
        {footer.contact.map((elem) => (
          <p key={elem.id} className="contact-line">
            <img src={elem.image} alt="" />
            <span>{elem.text}</span>
          </p>
        ))}
      </div>
      <div className="contact-social">
        {footer.social_links.map((elem) => (
          <a key={elem.id} href={elem.url} target="_blank" rel="noreferrer">
            <img src={elem.image} alt="social" />
          </a>
        ))}
      </div>
      <p className="contact-credit">{footer.credit}</p>
    </div>
  );
}
