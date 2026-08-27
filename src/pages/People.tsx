import React from 'react';
import orishEbere from '../assets/orish-ebere.jpg';
import chinnaOrish from '../assets/chinna-orish.jpg';
import emmanuelEson from '../assets/emmanuel-eson.jpg';
import emmanuelFrank from '../assets/emmanuel-frank.jpg';
import harmonyOwhor from '../assets/harmony-owhor.jpg';
import luckyFavour from '../assets/lucky-favour.jpg';
import carolinePalavicino from '../assets/caroline-palavicino.jpg';
import kanuMegha from '../assets/kanu-megha.jpg';
import sanviRana from '../assets/sanvi-rana.jpg';

const People: React.FC = () => {
  return (
    <div>
      <h1>Team</h1>
      <p className="lead">
        Our team comprises established experts and emerging researchers committed to excellence in toxicology and neuroscience.
      </p>

      <h2 className="mt-4">Leadership</h2>
      <div className="row mt-3">
        <div className="col-md-4 mb-4 text-center">
          <img
            src={orishEbere}
            alt="Orish Ebere"
            className="rounded-circle mb-2"
            style={{ width: '150px', height: '150px', objectFit: 'cover', objectPosition: 'top center' }}
          />
          <h6 className="mb-0"><strong>Orish Ebere</strong></h6>
          <small className="text-muted">Executive Director</small>
        </div>
        <div className="col-md-4 mb-4 text-center">
          <img
            src={chinnaOrish}
            alt="Chinna Orish"
            className="rounded-circle mb-2"
            style={{ width: '150px', height: '150px', objectFit: 'cover' }}
          />
          <h6 className="mb-0"><strong>Chinna Orish</strong></h6>
          <small className="text-muted">Co-Director</small>
        </div>
      </div>

      <h2 className="mt-4">Research Team</h2>
      <div className="row mt-3">
        <div className="col-md-4 mb-4 text-center">
          <img
            src={emmanuelEson}
            alt="Shradha Menon"
            className="rounded-circle mb-2"
            style={{ width: '150px', height: '150px', objectFit: 'cover' }}
          />
          <h6 className="mb-0"><strong>Shradha Menon</strong></h6>
          <small className="text-muted d-block">Independent Researcher</small>
          <small className="text-muted d-block">Dubai, United Arab Emirates</small>
          <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>MSc Molecular Biology &amp; Human Genetics, Manipal Academy of Higher Education Dubai</small>
        </div>
      </div>

      <h2 className="mt-4">Research Interns</h2>
      <div className="row mt-3">
        <div className="col-md-4 mb-4 text-center">
          <img
            src={emmanuelFrank}
            alt="Emmanuel Frank"
            className="rounded-circle mb-2"
            style={{ width: '150px', height: '150px', objectFit: 'cover', objectPosition: 'top center' }}
          />
          <h6 className="mb-0"><strong>Emmanuel Frank</strong></h6>
          <small className="text-muted">Research Intern</small>
        </div>
        <div className="col-md-4 mb-4 text-center">
          <img
            src={harmonyOwhor}
            alt="Harmony Chidera Owhor"
            className="rounded-circle mb-2"
            style={{ width: '150px', height: '150px', objectFit: 'cover', objectPosition: 'top center' }}
          />
          <h6 className="mb-0"><strong>Harmony Chidera Owhor</strong></h6>
          <small className="text-muted">Research Intern</small>
        </div>
        <div className="col-md-4 mb-4 text-center">
          <img
            src={luckyFavour}
            alt="Lucky Boo Favour"
            className="rounded-circle mb-2"
            style={{ width: '150px', height: '150px', objectFit: 'cover', objectPosition: 'top center' }}
          />
          <h6 className="mb-0"><strong>Lucky Boo Favour</strong></h6>
          <small className="text-muted">Research Intern</small>
        </div>
        <div className="col-md-4 mb-4 text-center">
          <img
            src={sanviRana}
            alt="Sanvi Rana"
            className="rounded-circle mb-2"
            style={{ width: '150px', height: '150px', objectFit: 'cover', objectPosition: 'top center' }}
          />
          <h6 className="mb-0"><strong>Sanvi Rana</strong></h6>
          <small className="text-muted d-block">Research Intern</small>
          <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>Central Peel Secondary School, Canada</small>
        </div>
      </div>

      <h2 className="mt-4">Collaborators</h2>
      <div className="row mt-3">
        <div className="col-md-4 mb-4 text-center">
          <img
            src={carolinePalavicino}
            alt="Dr. Caroline Palavicino-Maggio"
            className="rounded-circle mb-2"
            style={{ width: '150px', height: '150px', objectFit: 'cover', objectPosition: 'top center' }}
          />
          <h6 className="mb-0"><strong>Dr. Caroline Palavicino-Maggio</strong></h6>
          <small className="text-muted">Collaborator</small>
        </div>
        <div className="col-md-4 mb-4 text-center">
          <img
            src={kanuMegha}
            alt="Dr. Kanu Megha"
            className="rounded-circle mb-2"
            style={{ width: '150px', height: '150px', objectFit: 'cover', objectPosition: 'top center' }}
          />
          <h6 className="mb-0"><strong>Dr. Kanu Megha</strong></h6>
          <small className="text-muted d-block">Collaborator</small>
          <small className="text-muted d-block">Dubai, UAE</small>
        </div>
      </div>
    </div>
  );
};

export default People;
