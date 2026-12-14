import { SiteFooter } from '../components/SiteFooter';
import { SiteNav } from '../components/SiteNav';
import { CONTACT_PAGE_CONTENT, SITE_CONFIG } from '../data/siteContent';

export function ContactPage() {
  return (
    <>
      <SiteNav currentPage="contact" />

      <main className="content static-page">
        <header className="static-page-header">
          <span className="hero-eyebrow">{CONTACT_PAGE_CONTENT.eyebrow}</span>
          <h1>{CONTACT_PAGE_CONTENT.title}</h1>
          <p className="static-lead">{CONTACT_PAGE_CONTENT.lead}</p>
        </header>

        <div className="static-stack">
          <section className="static-card">
            <h2>Direct Contact Details</h2>
            <dl className="contact-dl">
              <div>
                <dt>Name</dt>
                <dd>{SITE_CONFIG.fullName}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT_PAGE_CONTENT.primaryContact.email}`}>
                    {CONTACT_PAGE_CONTENT.primaryContact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{CONTACT_PAGE_CONTENT.primaryContact.location}</dd>
              </div>
              <div>
                <dt>Expected Graduation</dt>
                <dd>{CONTACT_PAGE_CONTENT.primaryContact.graduation}</dd>
              </div>
              <div>
                <dt>Internship Period</dt>
                <dd>{CONTACT_PAGE_CONTENT.primaryContact.internshipPeriod}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{CONTACT_PAGE_CONTENT.primaryContact.availability}</dd>
              </div>
            </dl>
          </section>

          <section className="static-card">
            <h2>Official Channels</h2>
            <div className="static-grid">
              {CONTACT_PAGE_CONTENT.channels.map((channel) => (
                <article key={channel.label} className="channel-card">
                  <h3>{channel.label}</h3>
                  <p className="channel-value">
                    <a
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                    >
                      {channel.value}
                    </a>
                  </p>
                  <p className="channel-note">{channel.note}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="static-card">
            <h2>Welcomed Inquiries</h2>
            <ul className="static-list">
              {CONTACT_PAGE_CONTENT.inquiries.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
