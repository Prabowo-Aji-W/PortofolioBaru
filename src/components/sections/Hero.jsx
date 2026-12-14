import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, UserRound } from 'lucide-react';
import Button from '../ui/Button';
import CvButton from '../ui/CvButton';
import SocialLinks from '../ui/SocialLinks';
import SmartImage from '../ui/SmartImage';
import Placeholder from '../ui/Placeholder';
import { profile } from '../../data/profile';
import { useI18n } from '../../i18n';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const { t, l } = useI18n();

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-[100svh] scroll-mt-20 items-center pb-16 pt-28 sm:pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 lg:order-1">
          <motion.div variants={item} className="mb-6 flex flex-wrap gap-2">
            {profile.titles.map((title) => (
              <span
                key={title}
                className="rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-3 py-1 text-xs font-medium text-violet-200"
              >
                {l(title)}
              </span>
            ))}
          </motion.div>

          <motion.p variants={item} className="text-lg font-medium text-slate-400">
            {l(profile.greeting)}
          </motion.p>
          <motion.h1
            id="hero-title"
            variants={item}
            className="mt-2 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            <span className="bg-gradient-to-r from-white via-violet-100 to-violet-300 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </motion.h1>
          <motion.p variants={item} className="mt-4 text-lg font-semibold text-violet-300 sm:text-xl">
            {l(profile.role)}
          </motion.p>
          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {l(profile.summary)}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#projects" iconRight={ArrowRight}>
              {t('hero.exploreProjects')}
            </Button>
            <CvButton />
          </motion.div>

          <motion.div variants={item} className="mt-8">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="order-1 mx-auto w-full max-w-[190px] sm:max-w-[280px] lg:order-2 lg:max-w-[380px]"
        >
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-violet-600/30 via-indigo-600/10 to-transparent blur-2xl" />
            <div className="relative rounded-[2rem] bg-gradient-to-br from-violet-400/60 via-violet-500/20 to-indigo-500/40 p-[1.5px] shadow-glow">
              <div className="aspect-[4/5] overflow-hidden rounded-[calc(2rem-1.5px)] bg-ink-900">
                <SmartImage
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  className="h-full w-full object-cover"
                  width="800"
                  height="1000"
                  fallback={
                    <Placeholder icon={UserRound} label={t('hero.photoPlaceholder')} hint={t('hero.photoHint')} />
                  }
                />
              </div>
            </div>

            <div className="absolute -bottom-5 left-1/2 flex w-max max-w-[calc(100%+2rem)] -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/10 bg-ink-900/85 px-4 py-3 shadow-xl backdrop-blur-xl">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <GraduationCap aria-hidden="true" className="h-5 w-5" />
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold text-white">S1 Informatika · {profile.education.shortName}</p>
                <p className="text-[11px] text-slate-400">{profile.education.concentration}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
