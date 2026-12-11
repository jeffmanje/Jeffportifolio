import {
  ArrowDown, ArrowUpRight, Check, MapPin, Phone, Mail, MessageCircle,
  Network, Wrench, Clock3, BriefcaseBusiness, GraduationCap
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { services, skills, projects, processSteps, technologyGroups } from "@/data/portfolio";
import Image from "next/image";

const CONTACT = {
  phoneDisplay: "+254 791735349",
  phoneLink: "+254 791735349",
  email: "machariageoffrey192@gmail.com",
  whatsapp: "254791735349"
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
     

<section
  id="home"
  className="relative isolate grid gap-12 overflow-hidden pb-24 pt-20 text-white sm:pt-28 lg:grid-cols-[1.45fr_.55fr] lg:gap-20"
  style={{
    backgroundImage: "url('/images/pexels-sejio402-6466143.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center 40%",
    backgroundRepeat: "no-repeat",
  }}
>
  {/* Dark overlay for maximum readability */}
  <div className="absolute inset-0 -z-10 bg-black/65" />

  <div className="container-shell relative z-10 grid gap-12 lg:col-span-2 lg:grid-cols-[1.45fr_.55fr] lg:gap-20">

    <div>
      <p className="text-white">
        Independent IT professional · Nairobi, Kenya
      </p>

<h1 className="mt-7 max-w-4xl text-[clamp(30px,7vw,50px)] font-semibold leading-[1.04] tracking-[-.06em] text-white animate-fade-up">
  Creating innovative digital solutions through technology,
  software development, and problem-solving.
</h1>

      <p className="mt-7 max-w-2xl text-lg leading-8 text-white/85">
        I’m Geoffrey Njihia, a network and systems engineer providing
        practical IT infrastructure support for hotels, restaurants,
        retail shops, offices and warehouses.
      </p>

      <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
        From network cabling and Wi-Fi to CCTV, hotel PMS and POS systems,
        I help businesses get their technology installed, connected
        and working properly.
      </p>

      <div className="mt-9 flex flex-wrap gap-3">
        <a
          href="#services"
          className="inline-flex items-center gap-2 bg-brand px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brandDark"
        >
          Explore services <ArrowDown size={16} />
        </a>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 border border-white/40 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-slate-900"
        >
          Contact me <ArrowUpRight size={15} />
        </a>

          <a
          href="/Geoffrey-Njihia-Resume.pdf"
          className="inline-flex items-center gap-2 border border-white/40 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-slate-900"
        >
          Download CV <ArrowDown size={15} />
        </a>
      </div>
    </div>

    <aside className="self-end border-l border-white/30 pl-6 lg:mb-2">
      <p className="text-white">
        Professional profile
      </p>

      <p className="mt-6 text-4xl font-semibold tracking-tight text-white">
        03
        <span className="ml-2 text-base font-normal text-white/70">
          years
        </span>
      </p>

      <p className="mt-1 text-sm text-white/70">
        Hands-on IT experience
      </p>

      <div className="my-6 h-px bg-white/25" />

      <div className="space-y-5">

        <div className="flex gap-3">
          <MapPin size={17} className="mt-0.5 shrink-0 text-brand" />
          <div>
            <p className="text-sm font-semibold text-white">
              Based in Nairobi
            </p>
            <p className="mt-1 text-xs leading-5 text-white/65">
              Available for on-site work in Nairobi and surrounding areas.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <BriefcaseBusiness size={17} className="mt-0.5 shrink-0 text-brand" />
          <div>
            <p className="text-sm font-semibold text-white">
              Business IT infrastructure
            </p>
            <p className="mt-1 text-xs leading-5 text-white/65">
              Hospitality, retail, offices and commercial premises.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Wrench size={17} className="mt-0.5 shrink-0 text-brand" />
          <div>
            <p className="text-sm font-semibold text-white">
              Installation & support
            </p>
            <p className="mt-1 text-xs leading-5 text-white/65">
              Project work, troubleshooting and maintenance.
            </p>
          </div>
        </div>

      </div>
    </aside>
  </div>
</section>



        {/* SERVICE AREAS STRIP */}
        <div className="border-y border-line bg-white">
          <div className="container-shell grid grid-cols-2 divide-x divide-y divide-line sm:grid-cols-4 sm:divide-y-0">
            {["NETWORK INFRASTRUCTURE", "CCTV & SECURITY", "HOTEL PMS & POS", "SYSTEMS SUPPORT"].map((item) => (
              <p key={item} className="px-3 py-5 text-center font-mono text-[9px] tracking-[.12em] text-muted sm:px-5 sm:text-[10px]">{item}</p>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <section id="services" className="section-space border-b border-line">
          <div className="container-shell">
            <SectionHeading number="01" label="Services" title="Technical services I provide" description="I take responsibility for practical installation, configuration, testing and support. The exact scope is agreed after understanding your site and requirements." />
            <div className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.number} className="border-b border-r border-line bg-transparent p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-muted">{service.number}</span>
                      <Icon size={21} strokeWidth={1.5} className="text-brand" />
                    </div>
                    <h3 className="mt-7 text-lg font-semibold tracking-tight">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{service.summary}</p>
                    <ul className="mt-5 space-y-2.5">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex gap-2 text-xs leading-5 text-muted">
                          <Check size={13} className="mt-0.5 shrink-0 text-brand" />{detail}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERTISE */}
        <section id="expertise" className="section-space bg-white">
          <div className="container-shell">
            <SectionHeading number="02" label="Technical expertise" title="Tools, systems and working knowledge" description="My work covers physical infrastructure as well as the business systems that depend on it." />
            <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
              <div className="grid gap-0 sm:grid-cols-2">
                {skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skill.title} className="border-t border-line py-5 sm:pr-6">
                      <Icon size={19} strokeWidth={1.5} className="text-brand" />
                      <h3 className="mt-3 text-sm font-semibold">{skill.title}</h3>
                      <p className="mt-2 text-xs leading-6 text-muted">{skill.description}</p>
                    </div>
                  );
                })}
              </div>
              <div className="border border-line bg-canvas p-6 sm:p-8">
                <p className="eyebrow">Platforms & equipment</p>
                <div className="mt-6 space-y-6">
                  {technologyGroups.map((group) => (
                    <div key={group.heading} className="border-b border-line pb-5 last:border-0 last:pb-0">
                      <h3 className="text-sm font-semibold">{group.heading}</h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {group.items.map((item) => <span key={item} className="border border-line bg-white px-3 py-2 text-xs text-muted">{item}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section-space border-y border-line">
          <div className="container-shell">
            <SectionHeading number="03" label="Selected work" title="Projects and practical experience" description="A selection of infrastructure and systems work. Project scope and outcomes are described in practical terms." />
            <div className="border-t border-line">

{/* PROJECT PHOTOGRAPH GALLERY */}
<div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

  <div className="group overflow-hidden border border-line bg-white">
    <Image
      src="/images/WhatsApp Image 2026-12-07 at 09.55.08.jpeg"
      alt="Testing network equipment and connectivity"
      width={900}
      height={650}
      className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
    <div className="p-4">
      <h3 className="text-sm font-semibold">Network Installation</h3>
      <p className="mt-1 text-xs text-muted">Network equipment testing and configuration.</p>
    </div>
  </div>

  <div className="group overflow-hidden border border-line bg-white">
    <Image
      src="/images/WhatsApp Image 2026-12-07 at 09.54.52.jpeg"
      alt="Installing an outdoor CCTV camera"
      width={900}
      height={650}
      className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
    <div className="p-4">
      <h3 className="text-sm font-semibold">CCTV Installation</h3>
      <p className="mt-1 text-xs text-muted">Installation and positioning of surveillance cameras.</p>
    </div>
  </div>

  <div className="group overflow-hidden border border-line bg-white">
    <Image
      src="/images/maintenance.jpg"
      alt="Working on CCTV camera connections"
      width={900}
      height={650}
      className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
    <div className="p-4">
      <h3 className="text-sm font-semibold">CCTV Maintenance</h3>
      <p className="mt-1 text-xs text-muted">Camera connections and technical maintenance.</p>
    </div>
  </div>

  <div className="group overflow-hidden border border-line bg-white">
    <Image
      src="/images/WhatsApp Image 2026-12-07 at 09.54.53.jpeg"
      alt="Demonstrating website development and programming"
      width={900}
      height={650}
      className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
    <div className="p-4">
      <h3 className="text-sm font-semibold">Technology Training</h3>
      <p className="mt-1 text-xs text-muted">Programming demonstrations and technical instruction.</p>
    </div>
  </div>

  <div className="group overflow-hidden border border-line bg-white">
    <Image
      src="/images/WhatsApp Image 2026-12-07 at 09.54.53 (1).jpeg"
      alt="Computer hardware maintenance and repair"
      width={900}
      height={650}
      className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
    <div className="p-4">
      <h3 className="text-sm font-semibold">Computer Hardware Support</h3>
      <p className="mt-1 text-xs text-muted">Desktop hardware troubleshooting and maintenance.</p>
    </div>
  </div>

</div>
{/* END PROJECT PHOTOGRAPH GALLERY */}

            </div>
            <div className="border-t border-line">
              {projects.map((project, index) => (
                <article key={project.title} className="grid gap-5 border-b border-line py-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-14">
                  <div>
                    <p className="font-mono text-[10px] tracking-[.15em] text-brand">{project.label}</p>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight">{project.title}</h3>
                    {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs text-brand underline underline-offset-4">Visit website <ArrowUpRight size={12} /></a>}
                    <p className="mt-4 text-xs text-muted">{project.scope}</p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div><p className="font-mono text-[10px] tracking-[.12em] text-muted">WORK COMPLETED</p><p className="mt-2 text-sm leading-7 text-ink">{project.work}</p></div>
                    <div><p className="font-mono text-[10px] tracking-[.12em] text-muted">RESULT / OBJECTIVE</p><p className="mt-2 text-sm leading-7 text-muted">{project.outcome}</p></div>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-5 text-xs leading-6 text-muted">Additional project case studies can be added with client permission, dates, project scope and verified outcomes.</p>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section-space bg-white">
          <div className="container-shell grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="eyebrow">04 / About me</p>
              <h2 className="section-title">A practical approach to IT.</h2>
            </div>
            <div>
              <p className="max-w-3xl text-lg leading-8 text-ink">
                My name is Geoffrey Njihia. I am an independent network and systems engineer based in Nairobi, with three years of hands-on experience supporting business IT infrastructure.
              </p>
              <p className="body-copy mt-5 max-w-3xl text-sm">
                I work with businesses that need their networks, cameras, point-of-sale equipment and hotel systems to operate reliably. I am comfortable working on-site, tracing faults from the physical connection through to the application, and explaining technical issues in clear language to the people using the systems.
              </p>
              <p className="body-copy mt-4 max-w-3xl text-sm">
                My approach is straightforward: understand the problem, check the environment, recommend the right work, test the installation and remain available for support. I value neat cabling, accurate configuration, clear handover and systems that are manageable after installation.
              </p>
              <div className="mt-9 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
                <div><GraduationCap size={19} className="text-brand" /><h3 className="mt-3 text-sm font-semibold">Continuous learning</h3><p className="mt-2 text-xs leading-6 text-muted">Keeping up with network equipment, business software and practical IT support methods.</p></div>
                <div><HeadsetIcon /><h3 className="mt-3 text-sm font-semibold">User-focused support</h3><p className="mt-2 text-xs leading-6 text-muted">Working with staff and management to resolve technical issues with minimal disruption.</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="section-space">
          <div className="container-shell">
            <SectionHeading number="05" label="How I work" title="From site visit to ongoing support" description="Every job follows a clear process so the scope, cost and expected result are understood before work starts." />
            <div className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => (
                <article key={step.number} className="border-b border-r border-line p-6">
                  <p className="font-mono text-xs text-brand">{step.number}</p>
                  <h3 className="mt-8 text-base font-semibold">{step.title}</h3>
                  <p className="mt-3 text-xs leading-6 text-muted">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-line bg-white">
          <div className="container-shell grid gap-12 py-20 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="eyebrow">06 / Contact</p>
              <h2 className="section-title">Have an IT job to discuss?</h2>
              <p className="body-copy mt-5 max-w-md text-sm">Tell me about your site, the equipment you use and the issue or installation you need. I will get in touch to understand the job and agree on the next step.</p>
              <div className="mt-9 space-y-6 border-t border-line pt-7">
                <a href={`tel:${CONTACT.phoneLink}`} className="flex items-start gap-3"><Phone size={17} className="mt-0.5 text-brand" /><span><span className="block text-[11px] text-muted">PHONE</span><span className="mt-1 block text-sm font-semibold">{CONTACT.phoneDisplay}</span></span></a>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-start gap-3"><MessageCircle size={17} className="mt-0.5 text-brand" /><span><span className="block text-[11px] text-muted">WHATSAPP</span><span className="mt-1 block text-sm font-semibold">Start a WhatsApp conversation</span></span></a>
                <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-3"><Mail size={17} className="mt-0.5 text-brand" /><span><span className="block text-[11px] text-muted">EMAIL</span><span className="mt-1 block text-sm font-semibold">{CONTACT.email}</span></span></a>
                <div className="flex items-start gap-3"><MapPin size={17} className="mt-0.5 text-brand" /><span><span className="block text-[11px] text-muted">LOCATION</span><span className="mt-1 block text-sm font-semibold">Nairobi, Kenya</span></span></div>
                <div className="flex items-start gap-3"><Clock3 size={17} className="mt-0.5 text-brand" /><span><span className="block text-[11px] text-muted">RESPONSE TIME</span><span className="mt-1 block text-sm font-semibold">Usually within one business day</span></span></div>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function HeadsetIcon() {
  return <Network size={19} strokeWidth={1.5} className="text-brand" />;
}