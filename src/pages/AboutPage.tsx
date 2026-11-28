import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { CV_DATA, PORTRAIT_IMAGE } from '../data/cvData';
import { RevealOnScroll } from '../components/RevealOnScroll';

export function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-20 px-6 pt-10 md:pt-14">
      {/* Personal Introduction & Biography */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="cinematic-enter lg:col-span-7">
          <p className="text-xs font-medium tracking-wider text-[#D6B779]">
            About {CV_DATA.identity.displayName} · {CV_DATA.identity.location}
          </p>
          <h1 className="mt-3 font-['Cormorant_Garamond',serif] text-4xl font-semibold text-[#F5F5F7] md:text-5xl">
            Creative Discipline Backed by Real Organization
          </h1>
          <p className="mt-5 text-[15.5px] leading-relaxed text-[#A1A1AA]">{CV_DATA.profile}</p>
          <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
            Combining classroom communication clarity from teaching at Bright Academy with remote
            digital marketing and data organization experience at Future Goal, I deliver structured,
            dependable creative support for international clients and growing brands.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="text-xs text-[#A1A1AA]">
              Availability:{' '}
              <strong className="text-[#F5F5F7]">{CV_DATA.identity.availabilityDetail}</strong>
            </span>
          </div>
        </div>

        <div className="cinematic-scale relative overflow-hidden rounded-2xl border border-[#D6B779]/25 bg-gradient-to-b from-[#17171F] to-[#0B0B0F] lg:col-span-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#7C3AED]/20 blur-3xl"
          />
          <img
            src={PORTRAIT_IMAGE}
            alt="Portrait of Tarique Anan"
            referrerPolicy="no-referrer"
            className="relative z-10 mx-auto h-[340px] w-auto object-contain object-bottom pt-6"
          />
          <div className="relative z-20 border-t border-white/10 bg-[#121218]/90 px-6 py-4">
            <p className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-[#F5F5F7]">
              {CV_DATA.identity.fullName}
            </p>
            <p className="text-xs text-[#D6B779]">{CV_DATA.identity.role}</p>
          </div>
        </div>
      </div>

      {/* Cinematic Career Timeline */}
      <RevealOnScroll>
        <div>
          <p className="text-xs font-medium text-[#D6B779]">Career Journey</p>
          <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F5F5F7]">
            Work Experience Timeline
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {CV_DATA.experience.map((exp) => (
              <article
                key={`${exp.organization}-${exp.role}`}
                className="rounded-2xl border border-[#D6B779]/20 bg-[#17171F] p-7 transition-colors hover:border-[#D6B779]/45"
              >
                <p className="text-xs text-[#D6B779]">
                  {exp.period} · {exp.location}
                </p>
                <h3 className="mt-2 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#A78BFA]">{exp.organization}</p>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B779]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </RevealOnScroll>

      {/* Award & Google Skillshop Certification */}
      <RevealOnScroll>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#D6B779]/25 bg-[#17171F] p-7">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#D6B779]">
              <GraduationCap className="h-4 w-4" />
              <span>Digital Marketing Certification</span>
            </div>
            <h2 className="mt-3 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
              {CV_DATA.certification.title}
            </h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              {CV_DATA.certification.issuer} · Completion date: {CV_DATA.certification.completed}
            </p>
            <a
              href={CV_DATA.certification.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#7C3AED]/45 bg-[#7C3AED]/15 px-4 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#D6B779] hover:bg-[#7C3AED]/25"
            >
              Verify Credential on Google Skillshop
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="rounded-2xl border border-[#D6B779]/25 bg-[#17171F] p-7">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#A78BFA]">
              <Award className="h-4 w-4" />
              <span>Award &amp; Recognition</span>
            </div>
            <h2 className="mt-3 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
              {CV_DATA.award.title}
            </h2>
            <p className="mt-1 text-sm text-[#D6B779]">{CV_DATA.award.issuer}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              {CV_DATA.award.description}
            </p>
          </div>
        </div>
      </RevealOnScroll>

      {/* Education Timeline */}
      <RevealOnScroll>
        <div>
          <p className="text-xs font-medium text-[#D6B779]">Academic History</p>
          <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F5F5F7]">
            Education Timeline
          </h2>

          <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-[#D6B779]/20 bg-[#17171F]">
            {CV_DATA.education.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-col justify-between gap-2 px-6 py-5 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-base font-semibold text-[#F5F5F7]">{edu.degree}</h3>
                  <p className="mt-0.5 text-sm text-[#A1A1AA]">{edu.institution}</p>
                </div>
                <div className="sm:text-right">
                  <p className="font-['JetBrains_Mono',monospace] text-xs tabular-nums text-[#D6B779]">
                    {edu.period}
                  </p>
                  <p className="mt-0.5 font-['JetBrains_Mono',monospace] text-xs tabular-nums text-[#A78BFA]">
                    {edu.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>

      {/* Progress-Free Visual Skills Grid */}
      <RevealOnScroll>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F5F5F7]">
              Core Professional Skills
            </h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Practical design, marketing, AI creation, and content competencies
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {CV_DATA.coreSkills.map((skill) => (
                <div
                  key={skill}
                  className="rounded-xl border border-white/10 bg-[#17171F] px-4 py-3 text-sm text-[#F5F5F7] transition-colors hover:border-[#D6B779]/40"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#17171F] p-7">
              <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
                Languages &amp; Availability
              </h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                  <dt className="text-[#A1A1AA]">Languages</dt>
                  <dd className="text-right text-[#F5F5F7]">
                    {CV_DATA.languages.map((l) => `${l.name}: ${l.level}`).join(' · ')}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                  <dt className="text-[#A1A1AA]">Computer Proficiency</dt>
                  <dd className="text-[#F5F5F7]">{CV_DATA.identity.computerProficiency}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="shrink-0 text-[#A1A1AA]">Availability</dt>
                  <dd className="text-right text-[#D6B779]">{CV_DATA.identity.availabilityDetail}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#17171F] p-7">
              <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
                Professional Strengths
              </h2>
              <p className="mt-4 text-sm leading-loose text-[#A1A1AA]">
                {CV_DATA.strengths.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
