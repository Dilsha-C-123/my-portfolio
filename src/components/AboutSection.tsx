'use client';

import React, { useRef, useState, useEffect } from 'react';
import {
  User,
  FileText,
  GraduationCap,
  BookOpen,
  Award,
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Cpu,
  Target,
  Languages,
  Globe,
  PenTool,
  Palette,
  Headphones,
} from 'lucide-react';
import {
  DEVELOPER_PROFILE,
  EXPERIENCE,
  FreelanceClient,
} from '../data/portfolioData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onOpenPublicationModal: () => void;
  onSelectClient?: (client: FreelanceClient) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenPublicationModal,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const [pathData, setPathData] = useState('');

  const svgPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const updatePath = () => {
      const nodes = Array.from(
        container.querySelectorAll('.timeline-node')
      ) as HTMLElement[];
      if (nodes.length === 0) return;

      const nodeCoords = nodes.map((node) => {
        let x = node.offsetWidth / 2;
        let y = 0;
        let el: HTMLElement | null = node;

        while (el && el !== container) {
          x += el.offsetLeft;
          y += el.offsetTop;
          el = el.offsetParent as HTMLElement | null;
        }

        return { x, y };
      });

      const startX = container.offsetWidth / 2;
      const startY = 0;
      const endY = container.offsetHeight;

      const allPoints = [{ x: startX, y: startY }, ...nodeCoords, { x: startX, y: endY }];

      let d = `M ${allPoints[0].x} ${allPoints[0].y}`;
      for (let i = 0; i < allPoints.length - 1; i++) {
        const p0 = allPoints[i];
        const p1 = allPoints[i + 1];
        const midY = (p0.y + p1.y) / 2;
        d += ` C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
      }
      setPathData(d);
    };

    updatePath();
    const timer = setTimeout(updatePath, 100);
    const observer = new ResizeObserver(updatePath);
    observer.observe(container);
    window.addEventListener('resize', updatePath);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('resize', updatePath);
    };
  }, []);

  useEffect(() => {
    const container = timelineRef.current;
    const marker = markerRef.current;
    const pathElem = svgPathRef.current;
    if (!container || !marker || !pathElem || !pathData) return;

    ScrollTrigger.getAll().forEach((t) => {
      if (t.vars.id === 'arrow-scroll') t.kill();
    });

    const pathLength = pathElem.getTotalLength();
    if (pathLength === 0) return;

    const startPt = pathElem.getPointAtLength(0);
    gsap.set(marker, { left: startPt.x, top: startPt.y });

    const progressObj = { progress: 0 };
    const tween = gsap.to(progressObj, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        id: 'arrow-scroll',
        trigger: container,
        start: "top 50%",
        end: "bottom 50%",
        scrub: true,
        onUpdate: (self) => {
          const pt = pathElem.getPointAtLength(self.progress * pathLength);
          marker.style.left = `${pt.x}px`;
          marker.style.top = `${pt.y}px`;
        },
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [pathData]);

  useGSAP(() => {
    const cards = gsap.utils.toArray('.timeline-card') as HTMLElement[];

    cards.forEach((card) => {
      gsap.fromTo(card,
        {
          y: 100,
          opacity: 0,
          scale: 0.95,
        },
        {
          scrollTrigger: {
            trigger: card,
            start: "top 75%",
          },
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.2)",
          clearProps: "all"
        }
      );
    });
  }, { scope: sectionRef });

  const drdoExp = EXPERIENCE[0];
  const torcExp = EXPERIENCE[1];

  return (
    <section ref={sectionRef} id="about" className="py-20 md:py-32 relative bg-black/40 backdrop-blur-sm overflow-hidden">
      {/* Abstract Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#1e293b 2px, transparent 2px)', backgroundSize: '30px 30px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="space-y-6 mb-24 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#eab308] border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] text-sm font-black text-slate-900 uppercase tracking-widest -rotate-2">
            <User className="w-4 h-4 text-slate-900" />
            <span>About Me</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black tracking-tighter text-white uppercase leading-[0.95]">
            AI/ML Engineer &amp; Full Stack Developer <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-blue-400 to-cyan-400 drop-shadow-sm">
              Driven by Innovation &amp; Real-World Impact
            </span>
          </h2>

          <p className="text-slate-700 text-lg sm:text-2xl font-bold max-w-3xl mx-auto leading-snug bg-white p-4 border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] rotate-1">
            Combining strong computer science fundamentals with expertise in AI/ML and full stack development to build intelligent, scalable, and impactful software solutions.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto" ref={timelineRef}>
          {/* Dynamic SVG Path Background */}
          <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-visible">
            <path
              d={pathData}
              fill="none"
              stroke="#ff007a"
              strokeWidth="10"
              strokeOpacity="0.22"
              strokeLinecap="round"
            />
            <path
              ref={svgPathRef}
              d={pathData}
              fill="none"
              stroke="#ff1e8a"
              strokeWidth="4"
              strokeDasharray="12 12"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 8px rgba(255, 0, 122, 0.75))' }}
              className="transition-all duration-300"
            />
          </svg>

          {/* Moving Marker */}
          <div
            ref={markerRef}
            className="absolute w-7 h-7 -ml-3.5 -mt-3.5 bg-[#ff007a] border-[3px] border-white rounded-full flex items-center justify-center z-20 shadow-[0_0_20px_4px_rgba(255,0,122,0.9)] ring-2 ring-[#ff007a]/60"
            style={{ left: '50%', top: 0 }}
          />

          {/* Timeline Events */}
          <div className="space-y-16 md:space-y-24 relative z-10 pt-10">

            {/* Card 1: Background & DRDO Highlight (Left) */}
            <div className="timeline-card relative flex flex-col md:flex-row justify-between items-center w-full">
              <div className="md:w-5/12 w-full pl-12 md:pl-0 md:pr-12 md:text-right relative">
                <div className="p-6 sm:p-7 bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(236,72,153,1)] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(236,72,153,1)] transition-all flex flex-col justify-between group rounded-none">
                  <div className="space-y-4 text-left">
                    <div className="flex items-center gap-3 md:flex-row-reverse md:justify-end">
                      <div className="w-12 h-12 bg-pink-100 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center text-pink-600">
                        <FileText className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                        Background
                      </h3>
                    </div>

                    <div className="space-y-3 md:text-right">
                      <div>
                        <p className="text-slate-900 text-sm font-black uppercase tracking-widest mb-1">Research Experience</p>
                        <p className="text-slate-800 text-sm font-bold leading-relaxed">
                          {drdoExp.role} · {drdoExp.organization}
                        </p>
                        <p className="text-pink-600 text-xs font-black uppercase tracking-wider mt-0.5">
                          {drdoExp.location} · {drdoExp.period}
                        </p>
                        <p className="text-slate-600 text-xs font-medium leading-relaxed mt-1">
                          {drdoExp.description[0]}
                        </p>
                      </div>

                      <div className="border-t border-slate-200 pt-2">
                        <p className="text-slate-700 text-xs font-bold leading-relaxed">
                          {torcExp.role} · {torcExp.organization}, {torcExp.location} ({torcExp.period})
                        </p>
                      </div>

                      <div className="border-t border-slate-200 pt-2">
                        <p className="text-slate-900 text-sm font-black uppercase tracking-widest mb-1">Academic Topper</p>
                        <p className="text-slate-600 text-sm font-semibold leading-relaxed">
                          {DEVELOPER_PROFILE.education.college}
                        </p>
                        <p className="text-slate-500 text-xs font-medium leading-relaxed mt-0.5">
                          {DEVELOPER_PROFILE.education.degree} · {DEVELOPER_PROFILE.education.period} · CGPA: {DEVELOPER_PROFILE.education.cgpa}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="timeline-node absolute top-1/2 -translate-y-1/2 left-0 md:left-auto md:-right-8 w-5 h-5 bg-[#ff2e63] border-2 border-white rounded-full z-10 shadow-[0_0_14px_2px_rgba(255,0,122,0.9)]" />
              </div>
              <div className="hidden md:block w-2/12" />
              <div className="hidden md:block w-5/12" />
            </div>

            {/* Card 2: Education (Right) */}
            <div className="timeline-card relative flex flex-col md:flex-row justify-between items-center w-full">
              <div className="hidden md:block w-5/12" />
              <div className="hidden md:block w-2/12" />
              <div className="md:w-5/12 w-full pl-12 relative">
                <div className="timeline-node absolute top-1/2 -translate-y-1/2 left-0 md:-left-8 w-5 h-5 bg-[#ff2e63] border-2 border-white rounded-full z-10 shadow-[0_0_14px_2px_rgba(255,0,122,0.9)]" />

                <div className="p-6 sm:p-7 bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(168,85,247,1)] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(168,85,247,1)] transition-all flex flex-col justify-between group rounded-none">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-purple-100 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center text-purple-600">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                        Education
                      </h3>
                    </div>

                    {/* College */}
                    <div className="space-y-2">
                      <h4 className="text-lg font-black text-slate-900 uppercase">
                        {DEVELOPER_PROFILE.education.degree}
                      </h4>
                      <div className="text-sm font-bold text-purple-600">
                        {DEVELOPER_PROFILE.education.college}
                      </div>
                      <div className="text-xs font-semibold text-slate-500">
                        {DEVELOPER_PROFILE.education.university}
                      </div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-100 border-2 border-slate-900 text-xs text-slate-900 font-bold uppercase shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                          <Calendar className="w-4 h-4 text-purple-600" />
                          <span>{DEVELOPER_PROFILE.education.period}</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border-2 border-slate-900 text-xs text-white font-black uppercase shadow-[2px_2px_0px_0px_rgba(168,85,247,1)]">
                          CGPA: {DEVELOPER_PROFILE.education.cgpa}
                        </div>
                      </div>
                    </div>

                    {/* Higher Secondary */}
                    <div className="border-t-2 border-slate-200 pt-4 space-y-2">
                      <h4 className="text-lg font-black text-slate-900 uppercase">
                        {DEVELOPER_PROFILE.education.higherSecondary.level}
                      </h4>
                      <div className="text-sm font-bold text-purple-600">
                        {DEVELOPER_PROFILE.education.higherSecondary.school}
                      </div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-100 border-2 border-slate-900 text-xs text-slate-900 font-bold uppercase shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                          <Calendar className="w-4 h-4 text-purple-600" />
                          <span>{DEVELOPER_PROFILE.education.higherSecondary.period}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Research Publications (Left) */}
            <div className="timeline-card relative flex flex-col md:flex-row justify-between items-center w-full">
              <div className="md:w-5/12 w-full pl-12 md:pl-0 md:pr-12 md:text-right relative">
                <div className="timeline-node absolute top-1/2 -translate-y-1/2 left-0 md:left-auto md:-right-8 w-5 h-5 bg-[#ff2e63] border-2 border-white rounded-full z-10 shadow-[0_0_14px_2px_rgba(255,0,122,0.9)]" />

                <div className="p-6 sm:p-7 bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(6,182,212,1)] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(6,182,212,1)] transition-all flex flex-col justify-between group rounded-none">
                  <div className="space-y-4 text-left">
                    <div className="flex items-center gap-3 md:flex-row-reverse md:justify-end">
                      <div className="w-12 h-12 bg-cyan-100 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center text-cyan-600">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                        Research Publications
                      </h3>
                    </div>

                    <div className="space-y-4">
                      {DEVELOPER_PROFILE.researchPublications.map((pub) => (
                        <div
                          key={pub.id}
                          className="border-l-4 md:border-l-0 md:border-r-4 border-cyan-400 pl-3 md:pl-0 md:pr-3 md:text-right space-y-1"
                        >
                          <span
                            className={`inline-block px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider border border-slate-900 ${pub.status === 'Published'
                              ? 'bg-emerald-200 text-slate-900'
                              : 'bg-cyan-200 text-slate-900'
                              }`}
                          >
                            {pub.status === 'Published' ? 'Published' : 'Accepted for Presentation'}
                          </span>
                          <p className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                            “{pub.title}”
                          </p>
                          <p className="text-xs font-bold text-slate-600 leading-relaxed">
                            {pub.conference}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-4 border-t-2 border-slate-200">
                    <button
                      type="button"
                      onClick={onOpenPublicationModal}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-cyan-400 border-2 border-slate-900 text-slate-900 text-sm font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>View Publication Details</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="hidden md:block w-2/12" />
              <div className="hidden md:block w-5/12" />
            </div>

            {/* Card 4: Achievements & Leadership (Right) */}
            <div className="timeline-card relative flex flex-col md:flex-row justify-between items-center w-full">
              <div className="hidden md:block w-5/12" />
              <div className="hidden md:block w-2/12" />
              <div className="md:w-5/12 w-full pl-12 relative">
                <div className="timeline-node absolute top-1/2 -translate-y-1/2 left-0 md:-left-8 w-5 h-5 bg-[#ff2e63] border-2 border-white rounded-full z-10 shadow-[0_0_14px_2px_rgba(255,0,122,0.9)]" />

                <div className="p-6 sm:p-7 bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(245,158,11,1)] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(245,158,11,1)] transition-all space-y-4 rounded-none">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-amber-100 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center text-amber-600">
                      <Award className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                      Achievements &amp; Leadership
                    </h3>
                  </div>

                  <ul className="space-y-4 pt-2 text-sm font-bold">
                    {DEVELOPER_PROFILE.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3 bg-amber-50 p-3 border-2 border-slate-200">
                        <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <span className="text-slate-800 leading-relaxed">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 5: Career Goals (Left) */}
            <div className="timeline-card relative flex flex-col md:flex-row justify-between items-center w-full">
              <div className="md:w-5/12 w-full pl-12 md:pl-0 md:pr-12 md:text-right relative">
                <div className="timeline-node absolute top-1/2 -translate-y-1/2 left-0 md:left-auto md:-right-8 w-5 h-5 bg-[#ff2e63] border-2 border-white rounded-full z-10 shadow-[0_0_14px_2px_rgba(255,0,122,0.9)]" />

                <div className="p-6 sm:p-7 bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(16,185,129,1)] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(16,185,129,1)] transition-all space-y-4 rounded-none">
                  <div className="flex items-center gap-3 md:flex-row-reverse md:justify-end">
                    <div className="w-12 h-12 bg-emerald-100 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center text-emerald-600">
                      <Target className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                      Career Goals
                    </h3>
                  </div>

                  <div className="space-y-3 pt-2 text-left md:text-right">
                    {DEVELOPER_PROFILE.careerGoals.map((goal, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-emerald-50 border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(16,185,129,0.3)]"
                      >
                        <span className="text-emerald-700 font-black uppercase text-sm block mb-1">{goal.title}</span>
                        <span className="text-slate-700 font-semibold text-sm">{goal.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hidden md:block w-2/12" />
              <div className="hidden md:block w-5/12" />
            </div>

            {/* Card 6: Languages & Interests (Right) */}
            <div className="timeline-card relative flex flex-col md:flex-row justify-between items-center w-full">
              <div className="hidden md:block w-5/12" />
              <div className="hidden md:block w-2/12" />
              <div className="md:w-5/12 w-full pl-12 relative">
                <div className="timeline-node absolute top-1/2 -translate-y-1/2 left-0 md:-left-8 w-5 h-5 bg-[#ff2e63] border-2 border-white rounded-full z-10 shadow-[0_0_14px_2px_rgba(255,0,122,0.9)]" />

                <div className="p-6 sm:p-7 bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(225,29,72,1)] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(225,29,72,1)] transition-all flex flex-col justify-between rounded-none">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-rose-100 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center text-rose-600">
                        <Languages className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                        Languages &amp; Interests
                      </h3>
                    </div>

                    <div>
                      <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3 border-b-2 border-slate-200 pb-1">
                        Languages
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {DEVELOPER_PROFILE.languages.map((lang) => (
                          <span
                            key={lang}
                            className="px-4 py-1.5 bg-rose-100 border-2 border-slate-900 text-xs font-black text-rose-700 uppercase tracking-widest shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3 border-b-2 border-slate-200 pb-1">
                        Interests
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm font-bold text-slate-700">
                        <div className="flex items-center gap-2 p-2 bg-slate-50 border-2 border-slate-200">
                          <Globe className="w-4 h-4 text-cyan-500" />
                          <span>Web</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-slate-50 border-2 border-slate-200">
                          <PenTool className="w-4 h-4 text-purple-500" />
                          <span>Design</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-slate-50 border-2 border-slate-200">
                          <Palette className="w-4 h-4 text-pink-500" />
                          <span>Drawing</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-slate-50 border-2 border-slate-200">
                          <Headphones className="w-4 h-4 text-emerald-500" />
                          <span>Music</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Professional Experience & Leadership Banner */}
        <div className="mt-32 bento-card bg-slate-900 border-4 border-slate-900 p-8 sm:p-10 shadow-[16px_16px_0px_0px_rgba(236,72,153,1)] relative overflow-hidden text-white rounded-none">
          <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b-4 border-slate-800 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-pink-500 text-white text-xs font-black uppercase tracking-widest mb-4 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
                <Briefcase className="w-4 h-4" />
                <span>Experience &amp; Leadership</span>
              </div>
              <h3 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tighter">
                Research &amp; Professional Experience
              </h3>
              <p className="text-slate-300 text-lg font-bold mt-2">
                Applied AI/ML research at DRDO–CAIR, machine learning pipelines at Torc Infotech, and student leadership at IEDC MEAEC.
              </p>
            </div>

            <div className="inline-flex items-center self-start md:self-auto px-6 py-3 bg-white text-slate-900 font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(236,72,153,1)] text-sm -rotate-2">
              {EXPERIENCE.length} Roles &amp; Internships
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 relative z-10">
            {EXPERIENCE.map((exp, idx) => {
              const isDrdo = exp.id === 'drdo-cair';
              return (
                <div
                  key={exp.id}
                  className={`p-6 bg-slate-800 border-4 ${isDrdo ? 'border-pink-400 shadow-[8px_8px_0px_0px_rgba(236,72,153,1)]' : 'border-slate-900 hover:shadow-[8px_8px_0px_0px_rgba(6,182,212,1)]'
                    } hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`w-14 h-14 border-4 border-slate-900 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] shrink-0 ${idx === 0 ? 'bg-pink-500' : idx === 1 ? 'bg-cyan-500' : 'bg-amber-500'
                          }`}
                      >
                        {exp.type === 'internship' ? (
                          <Cpu className="w-7 h-7 text-white" />
                        ) : (
                          <Award className="w-7 h-7 text-white" />
                        )}
                      </div>

                      <span className="px-3 py-1 bg-slate-900 border-2 border-slate-700 text-[11px] font-black uppercase tracking-widest text-pink-300">
                        {exp.period}
                      </span>
                    </div>

                    <h4 className="text-xl font-black text-white uppercase tracking-tight leading-snug">
                      {exp.role}
                    </h4>
                    <div className="text-sm font-bold text-cyan-300 mt-1">
                      {exp.organization}
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest mt-1.5 mb-4">
                      <MapPin className="w-3.5 h-3.5 text-pink-400" />
                      <span>{exp.location}</span>
                    </div>

                    <ul className="space-y-2 border-t-2 border-slate-700 pt-4 text-sm font-semibold text-slate-300 leading-relaxed">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-pink-400 rounded-full shrink-0 mt-2" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
