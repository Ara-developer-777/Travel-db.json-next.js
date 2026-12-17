import Lang from "@/lib/lang";
import axios from "@/lib/api";
import Details from "@/components/details/Details";
import Gallery from "@/components/gallery/Gallery";

export default async function ServicesPage() {
  const lang = await Lang();
  const details = (await axios.get(`homepage_details?lang=${lang}`)).data[0];
  const galleryHeading = (await axios(`homepage_gallery_heading?lang=${lang}`)).data[0];
  const gallery = (await axios(`homepage_gallery?lang=${lang}`)).data;

  return (
    <div className="page">
      <Details data={details} />
      <Gallery heading={galleryHeading} data={gallery} />
    </div>
  );
}
