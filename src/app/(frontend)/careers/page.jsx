import BreadcrumbOne from "@/components/BreadcrumbOne";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import Preloader from "@/components/Preloader";
import TopBarOne from "@/components/TopBarOne";
import CareersInner from "@/components/CareersInner";
import AOSWrap from "@/helper/AOSWrap";
import CustomCursor from "@/helper/CustomCursor";
import { getSiteSettings, getCareersPage } from "@/lib/payload";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers & Our People",
  description:
    "Meaningful work begins with people. Discover the values and culture behind Ed Impact Africa Foundation, and explore jobs and internships in education systems reform.",
  path: "/careers",
});

const page = async () => {
  const [settings, careers] = await Promise.all([getSiteSettings(), getCareersPage()]);

  return (
    <AOSWrap>
      <section className='page-wrapper'>
        {/* Preloader */}
        <Preloader />

        {/* CustomCursor  */}
        <CustomCursor />

        {/* TopBarOne */}
        <TopBarOne settings={settings} />

        {/* HeaderOne */}
        <HeaderOne settings={settings} />

        {/* BreadcrumbOne */}
        <BreadcrumbOne subtitle='Careers' title='The People At The Heart Of Our Work' bgImage='assets/images/banner/banner-volunteer.webp' />

        {/* CareersInner */}
        <CareersInner careers={careers} />

        {/* FooterOne */}
        <FooterOne settings={settings} />
      </section>
    </AOSWrap>
  );
};

export default page;
