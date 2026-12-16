import React from 'react';
import { Atom, Calculator, Clock, FileCheck2, FlaskConical, Play, Trophy } from 'lucide-react';
import { ActiveTestConfig, Question } from '../types/exam';
import {
  buildFullGroupAMock,
  buildPaper1Mock,
  buildPaper2Mock,
  buildSubjectMock,
} from '../utils/testBuilder';

interface MockSimulatorViewProps {
  allQuestions: Question[];
  onStartTest: (config: ActiveTestConfig) => void;
}

export const MockSimulatorView: React.FC<MockSimulatorViewProps> = ({
  allQuestions,
  onStartTest,
}) => {
  const phyCount = allQuestions.filter((q) => q.subject === 'physics').length;
  const chemCount = allQuestions.filter((q) => q.subject === 'chemistry').length;
  const mathCount = allQuestions.filter((q) => q.subject === 'mathematics').length;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>GUJCET 2027 Official Exam Simulator (Group A)</h1>
          <p className="muted-text">
            Exact GSEB marking scheme (+1 for correct, -0.25 for incorrect, 0 for skipped) with balanced chapter sampling.
          </p>
        </div>
      </div>

      {/* Exam Pattern Blueprint */}
      <section className="card blueprint-card">
        <h2 className="section-heading">
          <FileCheck2 size={18} />
          Official GUJCET Group A Blueprint
        </h2>
        <div className="blueprint-grid">
          <div className="bp-item">
            <span>Paper 1 (Physics + Chemistry)</span>
            <strong>80 MCQs · 80 Marks · 120 Mins</strong>
          </div>
          <div className="bp-item">
            <span>Paper 2 (Mathematics)</span>
            <strong>40 MCQs · 40 Marks · 60 Mins</strong>
          </div>
          <div className="bp-item">
            <span>Total Group A Score</span>
            <strong>120 MCQs · 120 Marks · 3 Hours</strong>
          </div>
          <div className="bp-item">
            <span>Marking Scheme</span>
            <strong>+1 Correct · -0.25 Negative</strong>
          </div>
        </div>
      </section>

      {/* Primary Mock Cards */}
      <section className="mock-grid-main">
        <article className="card mock-card featured">
          <div className="mock-tag">Recommended Full Simulation</div>
          <div className="mock-icon-row">
            <Trophy size={26} className="text-amber" />
            <span className="mock-duration">
              <Clock size={14} /> 180 Minutes
            </span>
          </div>
          <h2>Full GUJCET Group A Mock (Paper 1 + 2)</h2>
          <p className="muted-text">
            40 Physics + 40 Chemistry + 40 Mathematics = 120 MCQs sampled evenly across all 37 chapters. Includes section switcher tabs.
          </p>
          <div className="mock-meta-pills">
            <span>120 Questions</span>
            <span>120 Marks</span>
            <span>+1 / -0.25</span>
          </div>
          <button
            className="btn btn-primary btn-full"
            onClick={() => onStartTest(buildFullGroupAMock(allQuestions))}
          >
            <Play size={16} />
            Start Full 120-Mark Mock
          </button>
        </article>

        <article className="card mock-card">
          <div className="mock-icon-row">
            <Atom size={24} className="text-blue" />
            <span className="mock-duration">
              <Clock size={14} /> 120 Minutes
            </span>
          </div>
          <h2>Paper 1: Physics + Chemistry</h2>
          <p className="muted-text">
            Simulates the combined morning session of GUJCET: 40 Physics MCQs followed by 40 Chemistry MCQs.
          </p>
          <div className="mock-meta-pills">
            <span>80 Questions</span>
            <span>80 Marks</span>
            <span>+1 / -0.25</span>
          </div>
          <button
            className="btn btn-secondary btn-full"
            onClick={() => onStartTest(buildPaper1Mock(allQuestions))}
          >
            <Play size={16} />
            Start Paper 1 Mock
          </button>
        </article>

        <article className="card mock-card">
          <div className="mock-icon-row">
            <Calculator size={24} className="text-purple" />
            <span className="mock-duration">
              <Clock size={14} /> 60 Minutes
            </span>
          </div>
          <h2>Paper 2: Mathematics (Group A)</h2>
          <p className="muted-text">
            Simulates the 1-hour Group A Mathematics paper with 40 MCQs across all 13 Class 12 Maths chapters.
          </p>
          <div className="mock-meta-pills">
            <span>40 Questions</span>
            <span>40 Marks</span>
            <span>+1 / -0.25</span>
          </div>
          <button
            className="btn btn-secondary btn-full"
            onClick={() => onStartTest(buildPaper2Mock(allQuestions))}
          >
            <Play size={16} />
            Start Paper 2 Mock
          </button>
        </article>
      </section>

      {/* Individual Subject 40-Q Mocks */}
      <h2 className="section-heading" style={{ marginTop: '24px' }}>
        40-Mark Subject-Wise Full Syllabus Mocks
      </h2>
      <section className="mock-grid-main">
        <article className="card mock-card">
          <div className="mock-icon-row">
            <Atom size={22} className="text-blue" />
            <span className="mock-duration">60 Minutes</span>
          </div>
          <h3>Physics Full-Syllabus Mock</h3>
          <p className="muted-text">
            40 MCQs drawn from {phyCount} Physics questions across Chapters 1–14.
          </p>
          <button
            className="btn btn-secondary btn-full"
            onClick={() => onStartTest(buildSubjectMock('physics', allQuestions))}
          >
            <Play size={15} /> Launch Physics Mock
          </button>
        </article>

        <article className="card mock-card">
          <div className="mock-icon-row">
            <FlaskConical size={22} className="text-green" />
            <span className="mock-duration">60 Minutes</span>
          </div>
          <h3>Chemistry Full-Syllabus Mock</h3>
          <p className="muted-text">
            40 MCQs drawn from {chemCount} Chemistry questions across Chapters 1–10.
          </p>
          <button
            className="btn btn-secondary btn-full"
            onClick={() => onStartTest(buildSubjectMock('chemistry', allQuestions))}
          >
            <Play size={15} /> Launch Chemistry Mock
          </button>
        </article>

        <article className="card mock-card">
          <div className="mock-icon-row">
            <Calculator size={22} className="text-purple" />
            <span className="mock-duration">60 Minutes</span>
          </div>
          <h3>Mathematics Full-Syllabus Mock</h3>
          <p className="muted-text">
            40 MCQs drawn from {mathCount} Maths questions across Chapters 1–13.
          </p>
          <button
            className="btn btn-secondary btn-full"
            onClick={() => onStartTest(buildSubjectMock('mathematics', allQuestions))}
          >
            <Play size={15} /> Launch Maths Mock
          </button>
        </article>
      </section>
    </div>
  );
};
