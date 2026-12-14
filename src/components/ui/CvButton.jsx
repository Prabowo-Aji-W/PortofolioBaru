import { Download } from 'lucide-react';
import Button from './Button';
import { profile } from '../../data/profile';
import { assetUrl } from '../../utils/links';
import { useI18n } from '../../i18n';

export default function CvButton({ variant = 'secondary', className = '' }) {
  const { t } = useI18n();
  const href = assetUrl(profile.cv);
  const fileName = `CV-${profile.name.replace(/\s+/g, '-')}.pdf`;
  return (
    <Button
      href={href}
      download={fileName}
      variant={variant}
      icon={Download}
      disabledLabel={t('common.cvUnavailable')}
      className={className}
    >
      {t('common.downloadCv')}
    </Button>
  );
}
