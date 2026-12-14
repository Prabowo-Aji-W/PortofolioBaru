import { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, Send, TriangleAlert } from 'lucide-react';
import Section, { SectionHeading } from '../ui/Section';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import CvButton from '../ui/CvButton';
import { profile } from '../../data/profile';
import { email, socialLinks } from '../../data/socialLinks';
import { isAvailable, mailto } from '../../utils/links';
import { useI18n } from '../../i18n';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactRow({ icon: Icon, label, value, href, external }) {
  const { t } = useI18n();
  const available = isAvailable(href);
  const inner = (
    <>
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          available ? 'bg-violet-500/15 text-violet-300' : 'bg-white/[0.04] text-slate-600'
        }`}
      >
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">{label}</span>
        <span className={`block truncate text-sm font-medium ${available ? 'text-slate-100' : 'italic text-slate-500'}`}>
          {available ? value : t('common.toBeAdded')}
        </span>
      </span>
    </>
  );
  const classes = 'flex items-center gap-4 rounded-2xl border p-4 transition-all duration-200';
  return available ? (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`${classes} glass hover:-translate-y-0.5 hover:border-violet-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400`}
    >
      {inner}
    </a>
  ) : (
    <div className={`${classes} border-dashed border-white/10`}>{inner}</div>
  );
}

function displayUrl(url) {
  return isAvailable(url) ? url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : '';
}

function ContactForm() {
  const { t } = useI18n();
  const endpoint = profile.contact?.formEndpoint;
  const canUseEndpoint = isAvailable(endpoint);
  const canUseMail = isAvailable(email);
  const configured = canUseEndpoint || canUseMail;

  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = t('contact.required');
    if (!values.email.trim()) next.email = t('contact.required');
    else if (!EMAIL_PATTERN.test(values.email.trim())) next.email = t('contact.invalidEmail');
    if (!values.message.trim()) next.message = t('contact.required');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!configured || !validate()) return;

    if (canUseEndpoint) {
      setStatus('sending');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus('sent');
        setValues({ name: '', email: '', message: '' });
      } catch {
        setStatus('error');
      }
      return;
    }

    window.location.href = mailto(email, {
      subject: `Portfolio contact from ${values.name.trim()}`,
      body: `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`,
    });
    setStatus('mailto');
  };

  const field =
    'w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30 disabled:cursor-not-allowed disabled:opacity-60';
  const fieldBorder = (name) => (errors[name] ? 'border-rose-400/70' : 'border-white/10');

  return (
    <form onSubmit={onSubmit} noValidate className="glass rounded-2xl p-6 sm:p-8" aria-labelledby="contact-form-title">
      <h3 id="contact-form-title" className="text-lg font-semibold text-white">
        {t('contact.formTitle')}
      </h3>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {[
          { id: 'name', type: 'text', label: t('contact.name'), autoComplete: 'name' },
          { id: 'email', type: 'email', label: t('contact.yourEmail'), autoComplete: 'email' },
        ].map((f) => (
          <div key={f.id}>
            <label htmlFor={`contact-${f.id}`} className="mb-2 block text-sm font-medium text-slate-300">
              {f.label}
            </label>
            <input
              id={`contact-${f.id}`}
              name={f.id}
              type={f.type}
              autoComplete={f.autoComplete}
              value={values[f.id]}
              onChange={update(f.id)}
              disabled={!configured}
              aria-invalid={Boolean(errors[f.id])}
              aria-describedby={errors[f.id] ? `contact-${f.id}-error` : undefined}
              className={`${field} ${fieldBorder(f.id)}`}
            />
            {errors[f.id] && (
              <p id={`contact-${f.id}-error`} className="mt-1.5 text-xs text-rose-300">
                {errors[f.id]}
              </p>
            )}
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-300">
            {t('contact.message')}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={update('message')}
            disabled={!configured}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`${field} ${fieldBorder('message')} resize-y`}
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" icon={Send} disabled={!configured || status === 'sending'} className="sm:w-auto">
          {status === 'sending' ? t('contact.sending') : t('contact.send')}
        </Button>
        <div aria-live="polite" className="text-sm">
          {!configured && <p className="text-slate-500">{t('contact.notConfigured')}</p>}
          {status === 'sent' && (
            <p className="flex items-center gap-2 text-emerald-300">
              <CheckCircle2 aria-hidden="true" className="h-4 w-4" /> {t('contact.sentEndpoint')}
            </p>
          )}
          {status === 'mailto' && (
            <p className="flex items-center gap-2 text-emerald-300">
              <CheckCircle2 aria-hidden="true" className="h-4 w-4" /> {t('contact.sentMailto')}
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center gap-2 text-rose-300">
              <TriangleAlert aria-hidden="true" className="h-4 w-4" /> {t('contact.error')}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

export default function Contact() {
  const { t } = useI18n();
  const github = socialLinks.find((s) => s.id === 'github')?.url ?? null;
  const linkedin = socialLinks.find((s) => s.id === 'linkedin')?.url ?? null;

  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionHeading
        id="contact-title"
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
        description={t('contact.description')}
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="flex flex-col gap-4">
          <ContactRow icon={Mail} label={t('contact.email')} value={email} href={mailto(email)} />
          <ContactRow icon={Linkedin} label={t('contact.linkedin')} value={displayUrl(linkedin)} href={linkedin} external />
          <ContactRow icon={Github} label={t('contact.github')} value={displayUrl(github)} href={github} external />
          <div className="glass mt-2 rounded-2xl p-5">
            <p className="text-sm text-slate-400">{profile.name}</p>
            <p className="mb-4 text-xs text-slate-500">{profile.role}</p>
            <CvButton variant="primary" className="w-full" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
