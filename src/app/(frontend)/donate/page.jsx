import BreadcrumbOne from "@/components/BreadcrumbOne";
import DonateForm from "@/components/DonateForm";
import FooterOne from "@/components/FooterOne";
import HeaderOne from "@/components/HeaderOne";
import Preloader from "@/components/Preloader";
import TopBarOne from "@/components/TopBarOne";
import AOSWrap from "@/helper/AOSWrap";
import CustomCursor from "@/helper/CustomCursor";
import { getSiteSettings } from "@/lib/payload";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Donate: Support Teachers & Learners In Africa",
  description:
    "Give to Ed Impact Africa Foundation and help motivated, supported teachers improve learning for every African child. Make a one-off or monthly gift.",
  path: "/donate",
});

const impactAreas = [
  { icon: "icon-support-heart", title: "Teacher Motivation", text: "Helping teachers rediscover their purpose and love of teaching." },
  { icon: "icon-education", title: "Professional Development", text: "Peer learning, classroom observation and coaching that lasts." },
  { icon: "icon-support", title: "System Strengthening", text: "Building ownership within local government education structures." },
  { icon: "icon-documents", title: "Evidence & Research", text: "Measuring what works so every shilling delivers real learning gains." },
];

const page = async () => {
  const settings = await getSiteSettings();
  const email = settings?.contact?.email || "info@edimpactafrica.org";

  return (
    <AOSWrap>
      <section className='page-wrapper'>
        <Preloader />
        <CustomCursor />
        <TopBarOne settings={settings} />
        <HeaderOne settings={settings} />
        <BreadcrumbOne
          subtitle='Donate'
          title='Give Every Child A Teacher Who Loves Teaching'
          bgImage='assets/images/banner/banner-one-bg.webp'
        />

        <section className='donate-page'>
          <div className='container'>
            <div className='row gutter-40'>
              <div className='col-12 col-xl-8'>
                <div className='donate-page__intro' data-aos='fade-up' data-aos-duration={1000}>
                  <span className='sub-title'>
                    <i className='icon-donation' /> Make A Gift
                  </span>
                  <h2 className='title-animation_inner'>Your Gift Strengthens Education Systems</h2>
                  <p>
                    A child cannot love learning without a teacher who loves teaching. Your donation helps us
                    motivate and support teachers, equip school leaders and strengthen the education systems that
                    serve millions of learners across Uganda and Africa.
                  </p>
                </div>
                <DonateForm email={email} />
              </div>

              <div className='col-12 col-xl-4'>
                <aside className='donate-page__sidebar'>
                  <div className='donate-page__card' data-aos='fade-up' data-aos-duration={1000}>
                    <h5>Where Your Gift Goes</h5>
                    <ul className='donate-page__areas'>
                      {impactAreas.map((area) => (
                        <li key={area.title}>
                          <span className='donate-page__area-icon'>
                            <i className={area.icon} />
                          </span>
                          <div>
                            <h6>{area.title}</h6>
                            <p>{area.text}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className='donate-page__card donate-page__card--dark' data-aos='fade-up' data-aos-duration={1000}>
                    <h5>Giving As An Organisation?</h5>
                    <p>
                      Foundations, companies and institutions can partner with us on programmes, research and
                      system strengthening.
                    </p>
                    <Link href='/partner-with-us' className='btn--primary'>
                      Partner With Us <i className='fa-solid fa-arrow-right' />
                    </Link>
                    <p className='donate-page__contact'>
                      Questions? Email <a href={`mailto:${email}`}>{email}</a>
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        <FooterOne settings={settings} />
      </section>
    </AOSWrap>
  );
};

export default page;
