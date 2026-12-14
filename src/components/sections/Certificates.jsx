import { useCallback, useState } from 'react';
import { Award, CalendarDays, Eye } from 'lucide-react';
import Section, { SectionHeading } from '../ui/Section';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import SmartImage from '../ui/SmartImage';
import Placeholder from '../ui/Placeholder';
import Lightbox from '../ui/Lightbox';
import { certificates } from '../../data/certificates';
import { isAvailable } from '../../utils/links';
import { useI18n } from '../../i18n';

function CertificateCard({ cert, onPreview, index }) {
  const { t, l } = useI18n();
  const hasImage = isAvailable(cert.image);
  const hasUrl = isAvailable(cert.url);
  const name = l(cert.name);

  const viewButton = hasImage ? (
    <Button size="sm" variant="secondary" icon={Eye} onClick={() => onPreview(cert)} aria-label={`${t('certificates.view')}: ${name}`}>
      {t('certificates.view')}
    </Button>
  ) : (
    <Button
      href={hasUrl ? cert.url : null}
      external
      size="sm"
      variant="secondary"
      icon={Eye}
      disabledLabel={`${t('certificates.view')} · ${t('common.comingSoon')}`}
      aria-label={`${t('certificates.view')}: ${name}`}
    >
      {t('certificates.view')}
    </Button>
  );

  return (
    <Reveal as="li" delay={(index % 3) * 0.06} className="glass card-hover group flex flex-col overflow-hidden rounded-2xl">
      <button
        type="button"
        onClick={() => hasImage && onPreview(cert)}
        disabled={!hasImage}
        tabIndex={hasImage ? 0 : -1}
        aria-label={hasImage ? `${t('certificates.view')}: ${name}` : undefined}
        aria-hidden={hasImage ? undefined : true}
        className="relative block aspect-[4/3] w-full overflow-hidden border-b border-white/[0.06] enabled:cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-400"
      >
        <SmartImage
          src={cert.image}
          alt={name}
          width="1600"
          height="1200"
          className="h-full w-full bg-ink-950 object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
          fallback={<Placeholder icon={Award} label={t('certificates.imagePlaceholder')} />}
        />
      </button>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-white">{name}</h3>
        <p className="mt-1 text-sm text-slate-400">
          <span className="sr-only">{t('certificates.issuedBy')} </span>
          {l(cert.issuer)}
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
          <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
          {cert.date ? `${t('certificates.issued')} ${l(cert.date)}` : t('certificates.dateTba')}
        </p>
        <div className="mt-auto pt-5">{viewButton}</div>
      </div>
    </Reveal>
  );
}

export default function Certificates() {
  const { t, l } = useI18n();
  const [preview, setPreview] = useState(null);
  const close = useCallback(() => setPreview(null), []);

  return (
    <Section id="certificates" labelledBy="certificates-title">
      <SectionHeading
        id="certificates-title"
        eyebrow={t('certificates.eyebrow')}
        title={t('certificates.title')}
        description={t('certificates.description')}
      />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, i) => (
          <CertificateCard key={cert.id} cert={cert} index={i} onPreview={setPreview} />
        ))}
      </ul>
      <Lightbox
        item={
          preview && {
            title: l(preview.name),
            subtitle: l(preview.issuer),
            image: preview.image,
            url: preview.url,
          }
        }
        onClose={close}
      />
    </Section>
  );
}
