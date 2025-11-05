import Lang from "@/lib/lang"
import axios from "@/lib/api";
import Slider from "@/components/slider/Slider";
import Packages from "@/components/packages/Packages";
import Details from "@/components/details/Details";
import Gallery from "@/components/gallery/Gallery";

export default async function Home() {
  const lang = await Lang();

  const resSlider = (await axios(`homepage_slider?lang=${lang}`)).data;
  const resPackagesHeading = (await axios(`homepage_packages_heading?lang=${lang}`)).data[0]; 
  const resPackages = (await axios(`homepage_packages?lang=${lang}`)).data; 
  const resDetails = (await axios.get(`homepage_details?lang=${lang}`)).data[0]; 
  const resGalleryHeading = (await axios(`homepage_gallery_heading?lang=${lang}`)).data[0]; 
  const resGallery = (await axios(`homepage_gallery?lang=${lang}`)).data; 

  return (
    <div>
      <Slider data={resSlider}/>
      <Packages heading={resPackagesHeading} data={resPackages}/>
      <Details data={resDetails}/>
      <Gallery heading={resGalleryHeading} data={resGallery}/>
    </div>
  )
}
