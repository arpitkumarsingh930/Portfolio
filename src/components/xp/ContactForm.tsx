import { useState, type FormEvent } from 'react';
import { PERSONAL_INFO } from '@/constants';
import { AVAILABILITY, BUDGETS, PROJECT_TYPES } from '@/constants/portfolio';
import { sendEnquiry, type Enquiry } from '@/lib/enquiry';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface Props {
  topic?: string;
  onDone: () => void;
}

export function ContactForm({ topic, onDone }: Props) {
  const [form, setForm] = useState<Enquiry>({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    message: topic ? `Hi Arpit, I’d like to talk about a project similar to ${topic}. ` : '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [trap, setTrap] = useState(''); // honeypot — real people never fill this
  const [copied, setCopied] = useState(false);

  const set = (k: keyof Enquiry) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (k in errors) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = (): Errors => {
    const er: Errors = {};
    if (!form.name.trim()) er.name = 'Please tell me your name.';
    if (!EMAIL_RE.test(form.email.trim())) er.email = 'Please enter a valid email so I can reply.';
    if (form.message.trim().length < 10) er.message = 'A sentence or two about the project, please.';
    return er;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    const first = (['name', 'email', 'message'] as const).find((k) => er[k]);
    if (first) {
      document.getElementById(`ct-${first}`)?.focus();
      return;
    }
    if (trap) {
      setStatus('sent');
      return;
    }
    setStatus('sending');
    try {
      await sendEnquiry({ ...form, name: form.name.trim(), email: form.email.trim() });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the address is visible to copy by hand */
    }
  };

  if (status === 'sent') {
    return (
      <div className="contact done" role="status">
        <span className="badge">
          <i />
          Message received
        </span>
        <h2 id="ctTitle">Thanks, {form.name.split(' ')[0] || 'there'}.</h2>
        <p>
          Your message is in my inbox. {AVAILABILITY.reply.replace('I reply', 'I’ll reply')} at{' '}
          <b>{form.email}</b> with a few 20-minute call slots that suit your time zone.
        </p>
        <button className="btn lite" onClick={onDone} autoFocus>
          Back to the portfolio
        </button>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <span className="err" id={`ct-${k}-err`}>
        {errors[k]}
      </span>
    ) : null;
  const aria = (k: keyof Errors) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `ct-${k}-err` : undefined,
  });

  return (
    <form className="contact" onSubmit={submit} noValidate>
      <div className="contact-head">
        <span className="badge">
          <i />
          {AVAILABILITY.short}
        </span>
        <h2 id="ctTitle">Tell me about your project.</h2>
        <p>{AVAILABILITY.reply} We’ll set up a free 20-minute call from there.</p>
      </div>

      <div className="fields">
        <label className="fld">
          <span>Your name</span>
          <input id="ct-name" autoComplete="name" value={form.name} onChange={set('name')} {...aria('name')} />
          {err('name')}
        </label>
        <label className="fld">
          <span>Email</span>
          <input
            id="ct-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={set('email')}
            {...aria('email')}
          />
          {err('email')}
        </label>
        <label className="fld">
          <span>
            Company or website <em>optional</em>
          </span>
          <input id="ct-company" autoComplete="organization" value={form.company} onChange={set('company')} />
        </label>
        <label className="fld">
          <span>
            What do you need? <em>optional</em>
          </span>
          <select id="ct-type" value={form.projectType} onChange={set('projectType')}>
            <option value="">Choose one…</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <fieldset className="fld wide">
          <legend>
            Rough budget <em>optional</em>
          </legend>
          <div className="pills">
            {BUDGETS.map((b) => (
              <label key={b} className="pill">
                <input
                  type="radio"
                  name="budget"
                  value={b}
                  checked={form.budget === b}
                  onChange={set('budget')}
                />
                <span>{b}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="fld wide">
          <span>Project details</span>
          <textarea
            id="ct-message"
            rows={5}
            value={form.message}
            onChange={set('message')}
            placeholder="What are you building, who is it for, and when do you need it?"
            {...aria('message')}
          />
          {err('message')}
        </label>
        <label className="trap" aria-hidden="true">
          Leave this empty
          <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>

      {status === 'error' && (
        <p className="send-err" role="alert">
          That didn’t send — sorry. Please email me directly at <b>{PERSONAL_INFO.email}</b>{' '}
          <button type="button" className="linkish" onClick={copyEmail}>
            {copied ? 'Copied ✓' : 'Copy address'}
          </button>
        </p>
      )}

      <div className="row">
        <button className="btn pri" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <button className="btn gho" type="button" onClick={onDone}>
          Cancel
        </button>
      </div>
      <p className="small">
        Prefer email? <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
      </p>
    </form>
  );
}
