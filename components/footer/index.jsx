import FooterLable from "./FooterLable";
import Lang from "@/lib/lang";
import axios from "@/lib/api";
import './Footer.css';

export default async function Footer() {
  
  const lang = await Lang();
  const res = (await axios.get(`footer?lang=${lang}`)).data[0];

  return (
    <footer>
      <FooterLable data={res}/>
    </footer>
  )
}
