import { useState } from 'react';
import { PriorityBadge } from './ui';
import { analyzeIssue } from '../decisionEngine';
import {
  BUILDINGS,
  CATEGORIES,
  URGENCIES,
  type Analysis,
  type Report,
  type ReportFormValues,
} from '../types';

const EMPTY_FORM: ReportFormValues = {
  name: '', title: '', category: '', urgency: '', description: '', building: '', room: '',
};

type Errors = Partial<Record<keyof ReportFormValues, string>>;

/** Validate every field; returns a map of field -> error message. */
function validate(values: ReportFormValues): Errors {
  const errors: Errors = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (!/^[A-Za-z][A-Za-z .'-]*$/.test(values.name.trim())) {
    errors.name = "Name can only contain letters, spaces, and . ' - characters.";
  }

  if (!values.title || values.title.trim().length < 5) {
    errors.title = 'Please give a short title (at least 5 characters).';
  } else if (values.title.trim().length > 100) {
    errors.title = 'Title is too long (maximum 100 characters).';
  }

  if (!values.category) errors.category = 'Please choose a category so we can route your report.';
  if (!values.urgency) errors.urgency = 'Please tell us how urgent this feels to you.';

  if (!values.description || values.description.trim().length < 10) {
    errors.description = 'Please describe the problem in at least 10 characters.';
  } else if (values.description.trim().length > 1000) {
    errors.description = 'Description is too long (maximum 1000 characters).';
  }

  if (!values.building) errors.building = 'Please select the building where the problem is.';

  if (!values.room || values.room.trim().length < 1) {
    errors.room = 'Please enter a room number or area name.';
  } else if (values.room.trim().length > 60) {
    errors.room = 'Room / area is too long (maximum 60 characters).';
  }

  return errors;
}

export function ReportView({ onSubmit }: {
  onSubmit: (values: ReportFormValues) => Report;
}) {
  const [values, setValues] = useState<ReportFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  function set<K extends keyof ReportFormValues>(field: K, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear the error for this field as soon as the user edits it.
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fieldErrors = validate(values);
    setErrors(fieldErrors);

    if (Object.values(fieldErrors).some(Boolean)) return;

    const report = onSubmit(values);
    setAnalysis(analyzeIssue({
      category: values.category,
      urgency: report.urgency,
      description: values.description,
    }));
    setSubmittedId(report.id);
    setValues(EMPTY_FORM);
    setErrors({});
  }

  function clearForm() {
    setValues(EMPTY_FORM);
    setErrors({});
  }

  return (
    <section className="view" aria-label="Report an issue">
      <div className="view__head">
        <div>
          <h1>Report an Issue</h1>
          <p className="muted">Fill in the details. The smart engine picks the right department, priority, and next action automatically.</p>
        </div>
      </div>

      <div className="report-layout">
        <form className="panel form" onSubmit={handleSubmit} noValidate>
          <h2 className="form__title">Issue Details</h2>

          <div className={`field ${errors.name ? 'has-error' : ''}`}>
            <label htmlFor="f-name">Student Name <span className="req">*</span></label>
            <input id="f-name" type="text" placeholder="e.g. Priya Sharma" autoComplete="name"
              value={values.name} onChange={(e) => set('name', e.target.value)} />
            <div className="field__error">{errors.name}</div>
          </div>

          <div className={`field ${errors.title ? 'has-error' : ''}`}>
            <label htmlFor="f-title">Issue Title <span className="req">*</span></label>
            <input id="f-title" type="text" placeholder="e.g. Projector not turning on"
              value={values.title} onChange={(e) => set('title', e.target.value)} />
            <div className="field__error">{errors.title}</div>
          </div>

          <div className="field-row">
            <div className={`field ${errors.category ? 'has-error' : ''}`}>
              <label htmlFor="f-category">Category <span className="req">*</span></label>
              <select id="f-category" value={values.category} onChange={(e) => set('category', e.target.value)}>
                <option value="">Select a category…</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <div className="field__error">{errors.category}</div>
            </div>

            <div className={`field ${errors.urgency ? 'has-error' : ''}`}>
              <label htmlFor="f-urgency">Urgency (as you feel it) <span className="req">*</span></label>
              <select id="f-urgency" value={values.urgency} onChange={(e) => set('urgency', e.target.value)}>
                <option value="">How urgent is this?</option>
                {URGENCIES.map((u) => <option key={u}>{u}</option>)}
              </select>
              <div className="field__error">{errors.urgency}</div>
            </div>
          </div>

          <div className={`field ${errors.description ? 'has-error' : ''}`}>
            <label htmlFor="f-desc">Description <span className="req">*</span></label>
            <textarea id="f-desc" rows={4}
              placeholder="Describe what's wrong, when it started, and anything safety-related…"
              value={values.description} onChange={(e) => set('description', e.target.value)} />
            <div className="field__hint">Mention safety risks (sparks, smoke, gas smell, exposed wiring) and the engine will raise the priority automatically.</div>
            <div className="field__error">{errors.description}</div>
          </div>

          <div className="field-row">
            <div className={`field ${errors.building ? 'has-error' : ''}`}>
              <label htmlFor="f-building">Building <span className="req">*</span></label>
              <select id="f-building" value={values.building} onChange={(e) => set('building', e.target.value)}>
                <option value="">Select building…</option>
                {BUILDINGS.map((b) => <option key={b}>{b}</option>)}
              </select>
              <div className="field__error">{errors.building}</div>
            </div>

            <div className={`field ${errors.room ? 'has-error' : ''}`}>
              <label htmlFor="f-room">Room / Area <span className="req">*</span></label>
              <input id="f-room" type="text" placeholder="e.g. Room 204 / Ground floor"
                value={values.room} onChange={(e) => set('room', e.target.value)} />
              <div className="field__error">{errors.room}</div>
            </div>
          </div>

          <div className="form__actions">
            <button type="submit" className="btn btn--primary btn--lg">Submit Report</button>
            <button type="button" className="btn btn--ghost" onClick={clearForm}>Clear</button>
          </div>
        </form>

        {analysis && submittedId && (
          <aside className="panel engine" aria-label="Decision engine result">
            <div className="engine__badge">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
              </svg>
              Decision Engine Result
            </div>

            <div className="engine__row">
              <span className="engine__label">Issue ID</span>
              <span className="engine__value mono">{submittedId}</span>
            </div>
            <div className="engine__row">
              <span className="engine__label">Department</span>
              <span className="engine__value">{analysis.department}</span>
            </div>
            <div className="engine__row">
              <span className="engine__label">Priority</span>
              <span className="engine__value"><PriorityBadge priority={analysis.priority} /></span>
            </div>
            <div className="engine__row">
              <span className="engine__label">Next Action</span>
              <span className="engine__value">{analysis.action}</span>
            </div>

            <div className="engine__why">
              <h3>Why this priority?</h3>
              <ul>
                {analysis.reasons.map((reason, i) => <li key={i}>{reason}</li>)}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
