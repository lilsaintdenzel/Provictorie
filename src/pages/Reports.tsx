import React from 'react';

const reports = [
  {
    badge: 'ISN School 2026',
    title: 'Neurogenetics for Brain Health — School Report',
    description:
      'Full report from the ISN School held 25–31 October 2026 at the University of Port Harcourt, Nigeria. ' +
      'Covers lectures, lab practicals, computational training, 3D printing, Women in Neuroscience, panel discussions and participant impact. ' +
      '61 participants from 8 African countries plus 23 virtual attendees.',
    date: 'October 2026',
    pdf: '/ISN_School_2026_Report.pdf',
  },
];

const Reports: React.FC = () => {
  return (
    <div>
      <h1>Reports</h1>
      <p className="lead">
        Published reports from Provictoire Research Hub programmes, schools and activities.
      </p>

      <div className="mt-4">
        {reports.map((r, i) => (
          <div key={i} className="card mb-4 shadow-sm">
            <div className="card-body">
              <div className="d-flex flex-wrap align-items-start justify-content-between gap-3">
                <div style={{ flex: 1 }}>
                  <span
                    className="badge mb-2"
                    style={{ backgroundColor: '#A64D79', color: '#fff' }}
                  >
                    {r.badge}
                  </span>
                  <h4 className="card-title mb-1">{r.title}</h4>
                  <p className="text-muted mb-2" style={{ fontSize: '0.85rem' }}>{r.date}</p>
                  <p className="card-text">{r.description}</p>
                </div>
                <div className="d-flex flex-column gap-2" style={{ minWidth: '150px' }}>
                  <a
                    href={r.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm"
                    style={{ backgroundColor: '#A64D79', color: '#fff' }}
                  >
                    View PDF
                  </a>
                  <a
                    href={r.pdf}
                    download
                    className="btn btn-sm btn-outline-secondary"
                  >
                    Download
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-4 rounded" style={{ backgroundColor: '#f8f0f4' }}>
        <h5 style={{ color: '#A64D79' }}>Embed Preview</h5>
        <iframe
          src="/ISN_School_2026_Report.pdf"
          title="ISN School 2026 Report"
          width="100%"
          style={{ height: '75vh', border: 'none', borderRadius: '8px' }}
        />
      </div>
    </div>
  );
};

export default Reports;
