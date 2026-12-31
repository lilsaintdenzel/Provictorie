import React, { useState, useEffect } from 'react';
import gallery1 from '../assets/gallery-1.jpg';
import gallery2 from '../assets/gallery-2.jpg';
import gallery3 from '../assets/gallery-3.jpg';
import gallery4 from '../assets/gallery-4.jpg';
import gallery5 from '../assets/gallery-5.jpg';
import isnGroup from '../assets/isn-school-group.jpg';
import isnOpening from '../assets/isn-school-opening.jpg';
import isnLecture from '../assets/isn-school-lecture.jpg';
import isnLab from '../assets/isn-school-lab.jpg';
import isnPractical from '../assets/isn-school-practical.jpg';
import isnWomen from '../assets/isn-school-women.jpg';
import isnPanel from '../assets/isn-school-panel.jpg';
import isnAward from '../assets/isn-school-award.jpg';

const slides = [
  { src: gallery1, caption: '' },
  { src: gallery2, caption: '' },
  { src: gallery3, caption: '' },
  { src: gallery4, caption: '' },
  { src: gallery5, caption: '' },
  { src: isnGroup, caption: 'ISN School 2026 — Participants and faculty at the opening ceremony, University of Port Harcourt, Nigeria.' },
  { src: isnOpening, caption: 'ISN School 2026 — Group photograph at the opening ceremony.' },
  { src: isnLecture, caption: 'ISN School 2026 — Lecture session on Drosophila neurogenetics and brain health.' },
  { src: isnLab, caption: 'ISN School 2026 — Laboratory practical: fly handling and brain dissection.' },
  { src: isnPractical, caption: 'ISN School 2026 — Laboratory practical: DNA extraction and gel electrophoresis.' },
  { src: isnWomen, caption: 'ISN School 2026 — Women in Neuroscience luncheon and mentorship circle.' },
  { src: isnPanel, caption: 'ISN School 2026 — Panel discussion: building a neuroscience research community in Africa.' },
  { src: isnAward, caption: 'ISN School 2026 — Award and certificate presentation ceremony.' },
];

const Gallery: React.FC = () => {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  useEffect(() => {
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h1>News &amp; Gallery</h1>
      <p className="lead">
        Highlights, announcements, and media from Provictoire Research Hub activities.
      </p>

      <div className="card mt-3 mb-4">
        <div className="card-body">
          <span className="badge mb-2" style={{ backgroundColor: '#A64D79', color: '#fff' }}>Grant Announcement</span>
          <h4 className="card-title">Grant Support from The Company of Biologists</h4>
          <p className="card-text">
            We are pleased to acknowledge grant support from The Company of Biologists in support of our ISN School scheduled for October.
          </p>
        </div>
      </div>

      <h2 className="mt-4 mb-3">Reports</h2>
      <div className="card mb-4">
        <div className="card-body d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <span className="badge mb-2" style={{ backgroundColor: '#A64D79', color: '#fff' }}>ISN School 2026</span>
            <h5 className="card-title mb-1">Neurogenetics for Brain Health — School Report</h5>
            <p className="card-text text-muted mb-0" style={{ fontSize: '0.9rem' }}>
              Full report from the ISN School held 25–31 October 2026 at the University of Port Harcourt, Nigeria. Covers lectures, practicals, women in neuroscience, panel discussions and participant impact.
            </p>
          </div>
          <a
            href="/ISN_School_2026_Report.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm"
            style={{ backgroundColor: '#A64D79', color: '#fff', whiteSpace: 'nowrap' }}
          >
            View Report (PDF)
          </a>
        </div>
      </div>

      <h2 className="mt-4 mb-3">Photo Gallery</h2>
      <div id="galleryCarousel" className="carousel slide" data-bs-ride="false">
        <div className="carousel-inner rounded" style={{ maxHeight: '480px', backgroundColor: '#000' }}>
          {slides.map(({ src, caption }, i) => (
            <div key={i} className={`carousel-item${i === active ? ' active' : ''}`} style={{ position: 'relative' }}>
              <img
                src={src}
                className="d-block mx-auto"
                alt={caption || `Gallery photo ${i + 1}`}
                style={{ maxHeight: '480px', width: '100%', objectFit: 'contain' }}
              />
              {caption && (
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  background: 'rgba(0,0,0,0.55)', color: '#fff',
                  padding: '8px 16px', fontSize: '0.85rem', textAlign: 'center',
                }}>
                  {caption}
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          onClick={prev}
          style={{ width: '8%' }}
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          onClick={next}
          style={{ width: '8%' }}
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>

        <div className="carousel-indicators" style={{ position: 'static', marginTop: '10px' }}>
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: i === active ? '#A64D79' : '#ccc',
                border: 'none',
                margin: '0 4px',
                padding: 0,
              }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
