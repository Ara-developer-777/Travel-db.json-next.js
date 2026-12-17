import Lang from "@/lib/lang";
import axios from "@/lib/api";

export default async function ContactPage() {
  const lang = await Lang();
  const footer = (await axios.get(`footer?lang=${lang}`)).data[0];

  return (
    <div className="page contact-page">
      <h2>{footer.title}</h2>
      {footer.contact.map((elem) => (
        <p key={elem.id} className="contact-line">
          {elem.text}
        </p>
      ))}
      <div className="contact-social">
        {footer.social_links.map((elem) => (
          <a key={elem.id} href={elem.url} target="_blank" rel="noreferrer">
            <img src={elem.image} alt="social" />
          </a>
        ))}
      </div>
    </div>
  );
}
