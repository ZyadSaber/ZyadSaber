
import React from 'react';
import { SKILLS } from '../constants';

// ── Pill component ─────────────────────────────────────────────────────────────
const SkillPill: React.FC<{ skill: Record<string, any> }> = ({ skill }) => (
  <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-white/15 hover:bg-white/[0.07] transition-all group cursor-default shrink-0 w-max">
    {skill.slug ? (
      <img
        src={`https://cdn.simpleicons.org/${skill.slug}`}
        alt={skill.name}
        className={`w-5 h-5 object-contain${skill.invert ? ' brightness-0 invert' : ''}`}
        loading="lazy"
      />
    ) : (
      <span className="w-5 h-5 flex items-center justify-center shrink-0">
        {skill.svg}
      </span>
    )}
    <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">
      {skill.name}
    </span>
  </div>
);

// ── Main component ─────────────────────────────────────────────────────────────
const InfiniteSkills: React.FC = () => {
  // Triple the array so the seam is never visible
  const looped = [...SKILLS, ...SKILLS, ...SKILLS];
  return (
    <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
      <ul className="flex items-center gap-4 animate-infinite-scroll">
        {looped.map((skill, i) => (
          <li key={i}>
            <SkillPill skill={skill} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InfiniteSkills;
