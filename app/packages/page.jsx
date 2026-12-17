import Lang from "@/lib/lang";
import axios from "@/lib/api";
import Packages from "@/components/packages/Packages";

export default async function PackagesPage() {
  const lang = await Lang();
  const heading = (await axios(`homepage_packages_heading?lang=${lang}`)).data[0];
  const data = (await axios(`homepage_packages?lang=${lang}`)).data;

  return (
    <div className="page">
      <Packages heading={heading} data={data} />
    </div>
  );
}
