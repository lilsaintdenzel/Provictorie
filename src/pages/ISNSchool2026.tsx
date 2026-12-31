import React, { useState, useEffect, useCallback } from 'react';
import isnGroup from '../assets/isn-school-group.jpg';
import isnOpening from '../assets/isn-school-opening.jpg';
import isnCeremony from '../assets/isn-school-ceremony.jpg';
import isnArrival from '../assets/isn-school-arrival.jpg';
import isnLecture from '../assets/isn-school-lecture.jpg';
import isnLab from '../assets/isn-school-lab.jpg';
import isnPractical from '../assets/isn-school-practical.jpg';
import isn3dprint from '../assets/isn-school-3dprint.jpg';
import isnWomen from '../assets/isn-school-women.jpg';
import isnFocusgroup from '../assets/isn-school-focusgroup.jpg';
import isnPanel from '../assets/isn-school-panel.jpg';
import isnSocial from '../assets/isn-school-social.jpg';
import isnAward from '../assets/isn-school-award.jpg';
import isnClosing from '../assets/isn-school-closing.jpg';

const accent = '#A64D79';

/* ── Lightbox ── */
interface LightboxState { src: string; alt: string }

const Lightbox: React.FC<{ item: LightboxState; onClose: () => void }> = ({ item, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.88)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'zoom-out',
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: 'absolute', top: '16px', right: '20px',
          background: 'none', border: 'none', color: '#fff',
          fontSize: '2rem', lineHeight: 1, cursor: 'pointer',
        }}
        aria-label="Close"
      >×</button>
      <img
        src={item.src}
        alt={item.alt}
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: '92vw', maxHeight: '90vh',
          objectFit: 'contain', borderRadius: '6px',
          cursor: 'default', boxShadow: '0 8px 40px rgba(0,0,0,0.6)',
        }}
      />
      {item.alt && (
        <p style={{
          position: 'absolute', bottom: '16px', left: 0, right: 0,
          textAlign: 'center', color: 'rgba(255,255,255,0.75)',
          fontSize: '0.85rem', padding: '0 16px',
        }}>{item.alt}</p>
      )}
    </div>
  );
};

/* ── Sub-components ── */
const SectionHeading: React.FC<{ title: string }> = ({ title }) => (
  <h2 style={{ color: accent, borderBottom: `2px solid ${accent}`, paddingBottom: '6px', marginTop: '48px', marginBottom: '20px' }}>
    {title}
  </h2>
);

interface PhotoGridProps {
  photos: { src: string; alt: string }[];
  onOpen: (item: LightboxState) => void;
}
const PhotoGrid: React.FC<PhotoGridProps> = ({ photos, onOpen }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(photos.length, 3)}, 1fr)`, gap: '10px', margin: '20px 0' }}>
    {photos.map((p, i) => (
      <img
        key={i} src={p.src} alt={p.alt}
        onClick={() => onOpen(p)}
        style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '6px', cursor: 'zoom-in' }}
      />
    ))}
  </div>
);

const Quote: React.FC<{ text: string; from: string }> = ({ text, from }) => (
  <blockquote style={{ borderLeft: `4px solid ${accent}`, paddingLeft: '16px', margin: '20px 0', color: '#444' }}>
    <p style={{ fontStyle: 'italic', marginBottom: '4px' }}>"{text}"</p>
    <small style={{ color: '#777' }}>— {from}</small>
  </blockquote>
);

/* ── Page ── */
const ISNSchool2026: React.FC = () => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const open = useCallback((item: LightboxState) => setLightbox(item), []);
  const close = useCallback(() => setLightbox(null), []);

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto' }}>
      {lightbox && <Lightbox item={lightbox} onClose={close} />}

      {/* Header */}
      <div style={{ textAlign: 'center', padding: '32px 0 16px' }}>
        <span className="badge mb-3" style={{ backgroundColor: accent, color: '#fff', fontSize: '0.9rem' }}>ISN School 2026</span>
        <h1 style={{ color: '#222', fontSize: '1.8rem', lineHeight: 1.3 }}>
          Neurogenetics for Brain Health: Capacity Building in{' '}
          <em>Drosophila melanogaster</em> Models of Neurodevelopmental and
          Neurodegenerative Disorders in Africa
        </h1>
        <p style={{ color: '#666', marginTop: '10px' }}>
          25–31 October 2026 &nbsp;·&nbsp; Provictoire Research Hub, University of Port Harcourt, Nigeria
        </p>
      </div>

      {/* Cover photo */}
      <img
        src={isnGroup} alt="ISN School 2026 participants and faculty"
        onClick={() => open({ src: isnGroup, alt: 'ISN School 2026 participants and faculty' })}
        style={{ width: '100%', borderRadius: '8px', maxHeight: '420px', objectFit: 'cover', objectPosition: 'top', cursor: 'zoom-in' }}
      />
      <p style={{ textAlign: 'center', color: '#888', fontSize: '0.85rem', marginTop: '6px' }}>
        Participants and faculty at the opening ceremony.
      </p>

      {/* About */}
      <SectionHeading title="About the School" />
      <p>
        The ISN School 2026 was hosted by the Provictoire Research Hub and supported by the International
        Society for Neurochemistry (ISN). It strengthened neuroscience research capacity across Africa
        through hands-on training in fruit fly (<em>Drosophila melanogaster</em>) neurogenetics — a
        powerful, low-cost model for studying the brain and neurological disorders.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', margin: '20px 0' }}>
        {[
          { n: '61', label: 'In-person participants from 8 African countries' },
          { n: '23', label: 'Virtual participants' },
          { n: '33', label: 'ISN-supported participants (18 women, 15 men)' },
          { n: '16', label: 'Faculty (9 in person, 7 online)' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#f8f0f4', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: accent }}>{s.n}</div>
            <div style={{ fontSize: '0.85rem', color: '#555' }}>{s.label}</div>
          </div>
        ))}
      </div>
      <p>
        Countries represented: Nigeria, Cameroon, Kenya, Egypt, Zambia, South Africa, Madagascar and Burkina Faso.
        The programme included 14 lectures, 7 practical sessions, two focus groups and group research presentations.
      </p>

      {/* Arrival */}
      <SectionHeading title="Arrival and Registration" />
      <p>
        Participants arrived at Port Harcourt International Airport and were welcomed by the organising team.
        Registration and welcome materials were distributed alongside a refreshing tea break before the formal
        programme began.
      </p>
      <PhotoGrid onOpen={open} photos={[
        { src: isnArrival, alt: 'Participants arriving at Port Harcourt airport' },
        { src: isnOpening, alt: 'Large group photo at the opening banner' },
      ]} />

      {/* Opening Ceremony */}
      <SectionHeading title="Opening Ceremony" />
      <p>
        The opening ceremony brought together all participants, faculty and invited guests. Distinguished
        academics from the University of Port Harcourt delivered welcome addresses, and the ISN School
        banner — bearing the logos of all partner institutions — served as the backdrop for group
        photographs that marked the start of the week.
      </p>
      <PhotoGrid onOpen={open} photos={[
        { src: isnCeremony, alt: 'Faculty group photo at the ISN School banner' },
        { src: isnGroup, alt: 'All participants and faculty' },
      ]} />

      {/* Lectures */}
      <SectionHeading title="Lectures and Scientific Sessions" />
      <p>
        Fourteen lectures delivered by an international faculty covered a wide range of topics, including:
      </p>
      <ul>
        <li>Fly genetics, anatomy and behaviour</li>
        <li>Molecular tools: GAL4/UAS system and CRISPR-Cas9</li>
        <li>Omics approaches and connectomics</li>
        <li>Machine learning in neuroscience (CREsted enhancer modelling)</li>
        <li>Neurotoxicology and zebrafish biomarker discovery</li>
        <li>Open science, grant writing and mentorship</li>
      </ul>
      <p>
        Keynote lectures were delivered both in-person and online, including a keynote by
        Prof. Cahir O'Kane (University of Cambridge) via live stream.
      </p>
      <PhotoGrid onOpen={open} photos={[
        { src: isnLecture, alt: 'Lecture session in progress' },
        { src: isnFocusgroup, alt: 'Participants working in groups' },
      ]} />

      {/* Lab Practicals */}
      <SectionHeading title="Laboratory Practicals" />
      <p>
        Seven hands-on practical sessions gave participants direct experience with core techniques:
        fly handling, sexing and crossing; culture medium preparation; DNA extraction;
        brain dissection and staining. Faculty from VIB-KU Leuven and Harvard Medical School
        led participants through each protocol.
      </p>
      <PhotoGrid onOpen={open} photos={[
        { src: isnLab, alt: 'Lab practical — fly handling and microscopy' },
        { src: isnPractical, alt: 'Lab practical — DNA extraction' },
      ]} />

      {/* 3D Printing */}
      <SectionHeading title="3D Printing" />
      <p>
        A practical session led by Dr. André Maia Chagas (University of Sussex) introduced participants
        to open-source hardware and 3D printing for making low-cost laboratory tools — a skill
        directly applicable to under-resourced research settings across Africa.
      </p>
      <PhotoGrid onOpen={open} photos={[
        { src: isn3dprint, alt: '3D printing practical session' },
      ]} />

      {/* Women in Neuroscience */}
      <SectionHeading title="Women in Neuroscience" />
      <p>
        A dedicated luncheon and mentorship circle created a candid space for women scientists to
        share experiences, discuss challenges in academic careers, and build networks of mutual support.
        The session was facilitated by senior women faculty and drew enthusiastic participation.
      </p>
      <PhotoGrid onOpen={open} photos={[
        { src: isnWomen, alt: 'Women in Neuroscience luncheon' },
        { src: isnSocial, alt: 'Faculty and participants at the social outing' },
      ]} />

      {/* Focus Groups */}
      <SectionHeading title="Focus Groups and Research Presentations" />
      <p>
        Two focus group sessions challenged participants to design small research projects using
        <em> Drosophila</em> models and present their hypotheses to the group. These sessions
        reinforced the scientific concepts from lectures and encouraged collaborative thinking
        across disciplines and institutions.
      </p>

      {/* Panel Discussion */}
      <SectionHeading title="Panel Discussion and African Network" />
      <p>
        The closing panel brought together faculty and participants to discuss how to build a lasting
        neuroscience research community in Africa. Out of this conversation emerged the
        <strong> African Drosophila Neurogenetics Network (ADNN)</strong> — a platform for
        ongoing collaboration, mentorship and annual training across the continent.
      </p>
      <img
        src={isnPanel} alt="Panel discussion on building neuroscience capacity in Africa"
        onClick={() => open({ src: isnPanel, alt: 'Panel discussion on building neuroscience capacity in Africa' })}
        style={{ width: '100%', borderRadius: '8px', maxHeight: '360px', objectFit: 'cover', margin: '12px 0', cursor: 'zoom-in' }}
      />
      <p style={{ textAlign: 'center', color: '#888', fontSize: '0.85rem' }}>Panel discussion on building neuroscience capacity in Africa.</p>

      {/* Awards */}
      <SectionHeading title="Awards, Certificates and Closing" />
      <p>
        The final day celebrated participants' achievements with a certificate ceremony and the
        presentation of awards for outstanding contributions during the school. A closing dinner
        brought together the entire cohort for a celebratory evening.
      </p>
      <PhotoGrid onOpen={open} photos={[
        { src: isnAward, alt: 'Award presentation ceremony' },
        { src: isnClosing, alt: 'Closing ceremony award presentation' },
      ]} />

      {/* Impact */}
      <SectionHeading title="Impact" />
      <p>
        Feedback from 31 evaluation responses was overwhelmingly positive. Participants praised the
        depth of practical training, the quality of mentorship, and the networking opportunities.
        Many have already begun applying new skills in their research and teaching. On 6 November 2026,
        a follow-up outreach session introduced students from multiple disciplines to the
        <em> Drosophila</em> model at the University of Port Harcourt.
      </p>

      <Quote text="My experience at the ISN School was very enriching, both scientifically and personally." from="University of Dschang, Cameroon" />
      <Quote text="A capacity-building experience for neuroscientists. Do not hesitate to apply." from="University of Port Harcourt, Nigeria" />
      <Quote text="It was an exhilarating and memorable experience for me." from="Lead City University, Nigeria" />
      <Quote text="The school exceeded my expectations in every way. The balance of theory and practice was perfect." from="University of Nairobi, Kenya" />

      {/* Faculty */}
      <SectionHeading title="Faculty" />
      <ul style={{ columns: 2, columnGap: '32px' }}>
        {[
          'Prof. Amadi Ihunwo — University of the Witwatersrand',
          'Niklas Kempynck — VIB-KU Leuven',
          'Miranda Dyson — VIB-KU Leuven',
          'Dr. Olasunmbo O. Afolayan — University of Lagos',
          'Dr. Caroline B. Palavicino-Maggio — Harvard Medical School',
          'Prof. Orish Ebere Orisakwe — University of Port Harcourt',
          'Dr. Chinna Orish — University of Port Harcourt',
          'Dr. Olufisayo Aloba — Emory University',
          "Prof. Cahir J. O'Kane — University of Cambridge",
          'Dr. Robbie Court — University of Edinburgh',
          'Dr. J. Douglas Armstrong — University of Edinburgh',
          'Dr. André Maia Chagas — University of Sussex',
          'Dr. Lucia Prieto Godino — The Francis Crick Institute',
          'Dr. Godfred Dougnon — Niigata University',
          'Dr. Ijomone M. Omamuyovwi — University of Medical Sciences, Ondo',
        ].map((f, i) => <li key={i} style={{ marginBottom: '6px', fontSize: '0.92rem' }}>{f}</li>)}
      </ul>

      {/* Partners */}
      <SectionHeading title="Partners and Acknowledgements" />
      <p>
        We gratefully acknowledge the <strong>International Society for Neurochemistry (ISN)</strong> for
        funding this school through the Capacity Development Grant. We also thank our partners:
        TReND in Africa, VIB-KU Leuven, Virtual Fly Brain (University of Edinburgh),
        The Company of Biologists, Harvard Medical School, and all contributing faculty for their
        time, expertise and commitment to African science.
      </p>

      {/* Download */}
      <div style={{ textAlign: 'center', margin: '48px 0 24px', padding: '24px', background: '#f8f0f4', borderRadius: '8px' }}>
        <p style={{ marginBottom: '12px', color: '#555' }}>Download the full report as a PDF</p>
        <a href="/ISN_School_2026_Report.pdf" download className="btn"
          style={{ backgroundColor: accent, color: '#fff', padding: '8px 24px' }}>
          Download PDF Report
        </a>
      </div>
    </div>
  );
};

export default ISNSchool2026;
