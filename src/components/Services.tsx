import Link from "next/link";

const services = [
  {
    name: "Websites",
    body: "Designed for your business and coded by hand. Fast on a phone, easy to read, and simple for you to update.",
  },
  {
    name: "Local SEO",
    body: "Pages, structure and wording tuned so people nearby find you when they search for what you sell.",
  },
  {
    name: "Google Business Profile",
    body: "Your map listing claimed, completed and kept current: hours, photos, services and replies to reviews.",
  },
  {
    name: "Online stores and booking",
    body: "Take orders, bookings and payments on your own site, instead of handing a cut to a marketplace.",
  },
  {
    name: "Naming and branding",
    body: (
      <>
        A name, a logo and a look that belong to you. You can start today
        with our free{" "}
        <Link href="/tool" className="font-semibold underline decoration-2 underline-offset-4">
          business name generator
        </Link>
        .
      </>
    ),
  },
  {
    name: "Care and hosting",
    body: "Updates, backups, security and small changes handled for you, so the site keeps working after launch.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="sheet px-4 pb-24 pt-20 sm:px-6 lg:pb-36 lg:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
          <h2 id="services-heading" className="display max-w-[12em]">
            Everything a local business needs online, from one studio.
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-bone-ink/80">
            Take the whole set or only the part you are missing. Every project
            is scoped and quoted for the business in front of us.
          </p>
        </div>

        <ul className="mt-14 border-t-2 border-bone-ink lg:mt-20">
          {services.map((s) => (
            <li
              key={s.name}
              className="service grid gap-3 border-b border-bone-rule py-7 md:grid-cols-[1.25fr_1fr] md:items-baseline md:gap-12 md:py-9"
            >
              <h3 className="service-name text-[clamp(2.25rem,5.6vw,4.75rem)] font-extrabold leading-[0.92]">
                {s.name}
              </h3>
              <p className="max-w-[26rem] text-[1.0625rem] leading-relaxed text-bone-ink/80">
                {s.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
