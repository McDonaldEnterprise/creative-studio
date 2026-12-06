import { Clients } from "@/components/Clients";
import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { ImageGallery } from "@/components/ImageGallery";
import { MusicPlayer } from "@/components/MusicPlayer";
import { SectionHead } from "@/components/SectionHead";
import { Services } from "@/components/Services";
import { VideoGallery } from "@/components/VideoGallery";
import { clients, gallery, services, tracks, videos } from "@/lib/content";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="video" className="band" aria-labelledby="video-title">
        <div className="wrap">
          <SectionHead
            index="02"
            id="video-title"
            title={site.sections.video.title}
            text={site.sections.video.text}
          />
          <VideoGallery videos={videos} />
        </div>
      </section>
      <section id="art" className="band" aria-labelledby="art-title">
        <div className="wrap">
          <SectionHead index="03" id="art-title" title={site.sections.art.title} text={site.sections.art.text} />
          <ImageGallery items={gallery} />
        </div>
      </section>
      <section id="music" className="band" aria-labelledby="music-title">
        <div className="wrap">
          <SectionHead
            index="04"
            id="music-title"
            title={site.sections.music.title}
            text={site.sections.music.text}
          />
          <MusicPlayer tracks={tracks} artist={site.brandName} />
        </div>
      </section>
      <section id="clients" className="band" aria-labelledby="clients-title">
        <div className="wrap">
          <SectionHead
            index="05"
            id="clients-title"
            title={site.sections.clients.title}
            text={site.sections.clients.text}
          />
          <Clients clients={clients} />
        </div>
      </section>
      <section id="services" className="band" aria-labelledby="services-title">
        <div className="wrap">
          <SectionHead
            index="06"
            id="services-title"
            title={site.sections.services.title}
            text={site.sections.services.text}
          />
          <Services services={services} />
        </div>
      </section>
      <section id="contact" className="band" aria-labelledby="contact-title">
        <div className="wrap">
          <SectionHead
            index="07"
            id="contact-title"
            title={site.sections.contact.title}
            text={site.sections.contact.text}
          />
          <ContactForm serviceNames={services.map((service) => service.name)} contactEmail={site.contactEmail} />
        </div>
      </section>
    </>
  );
}
