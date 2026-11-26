// People-first careers page (client copy, Nov 2026). Opening/internship/
// diversity text still comes from the "Careers Page" global in the CMS.

const values = [
  {
    icon: "icon-support-hand",
    title: "Co-Creation",
    text: "We design solutions with educators, communities, and learners, recognising that meaningful education reform emerges through collaboration.",
  },
  {
    icon: "icon-heart-hand",
    title: "Ubuntu",
    text: "We believe in our shared humanity. We act with compassion, respect, and dignity, knowing that the well-being of each child is connected to the well-being of the community.",
  },
  {
    icon: "icon-spread-love",
    title: "Shared Purpose",
    text: "We are united by a commitment to make education relevant, equitable, and high-quality for every African child.",
  },
  {
    icon: "icon-award",
    title: "Impact",
    text: "We pursue solutions that deliver measurable improvements in learning and education systems across Africa.",
  },
  {
    icon: "icon-circle-check",
    title: "Accountability",
    text: "We take responsibility for our actions and results, and we are transparent with our partners, communities, and stakeholders.",
  },
];

const defaultCareers = {
  openPositionsText:
    "We don't have any open positions right now. Check back soon, or email us your CV and we'll reach out when a role matching your experience opens up.",
  internshipsText:
    "We welcome enquiries from early-career professionals interested in education systems reform. Get in touch and we'll reach out when an opportunity fits.",
  diversityText:
    "Guided by Ubuntu, we are committed to equal opportunity and inclusive hiring, building a team as diverse as the communities we serve.",
};

const CareersInner = ({ careers }) => {
  const text = (key) => careers?.[key] || defaultCareers[key];

  return (
    <section className='careers'>
      <div className='container'>
        <div className='row justify-content-center'>
          <div className='col-12 col-lg-10 col-xl-8'>
            <div className='section__header text-center' data-aos='fade-up' data-aos-duration={1000}>
              <span className='sub-title'>
                <i className='icon-education' /> Our People
              </span>
              <h2 className='title-animation_inner'>Meaningful Work Begins With People</h2>
              <p>
                We believe that meaningful work begins with people. The way we work, the choices we make and the
                impact we create are all a reflection of the people at the heart of our organisation.
              </p>
              <p>
                At Ed Impact Africa Foundation, people are more than the roles they hold or the work they deliver.
                They are the ideas, experiences and perspectives that make us who we are. We recognise that when
                people feel valued, respected and empowered, they are able to do their best work and make a lasting
                difference. In fact, our values say it better:
              </p>
            </div>
          </div>
        </div>

        <div className='row gutter-30 justify-content-center careers__values'>
          {values.map((value, index) => (
            <div className='col-12 col-md-6 col-xl-4' key={value.title}>
              <div
                className='careers__value'
                data-aos='fade-up'
                data-aos-duration={1000}
                data-aos-delay={index * 100}
              >
                <div className='careers__value-icon'>
                  <i className={value.icon} />
                </div>
                <h5>{value.title}</h5>
                <p>{value.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className='row justify-content-center'>
          <div className='col-12 col-lg-10 col-xl-8'>
            <div className='careers__culture text-center' data-aos='fade-up' data-aos-duration={1000}>
              <p>
                We are intentional about building a culture where our people feel they belong, where contributions
                are recognised, and where relationships are grounded in mutual accountability, respect, trust and
                shared purpose.
              </p>
              <p className='careers__invite'>
                Whether you are looking to bring your expertise, explore new possibilities, collaborate with us or
                grow alongside a team that cares about the work it does, we invite you to discover what makes us who
                we are.
              </p>
            </div>
          </div>
        </div>

        <div className='row gutter-30 careers__opportunities'>
          <div className='col-12 col-lg-4'>
            <div className='careers__card' data-aos='fade-up' data-aos-duration={1000}>
              <h4>Open Positions</h4>
              <p>{text("openPositionsText")}</p>
            </div>
          </div>
          <div className='col-12 col-lg-4'>
            <div className='careers__card' data-aos='fade-up' data-aos-duration={1000} data-aos-delay={100}>
              <h4>Internships</h4>
              <p>{text("internshipsText")}</p>
            </div>
          </div>
          <div className='col-12 col-lg-4'>
            <div className='careers__card' data-aos='fade-up' data-aos-duration={1000} data-aos-delay={200}>
              <h4>Diversity &amp; Inclusion</h4>
              <p>{text("diversityText")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersInner;
