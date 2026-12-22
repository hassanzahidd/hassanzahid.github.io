import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PANORAMA_SECTIONS, ProjectItem } from './data/portfolio';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';

type Direction = 1 | -1;

interface TransitionState {
  index: number;
  direction: Direction;
  key: number;
}

const WHEEL_THRESHOLD = 38;
const WHEEL_COOLDOWN_MS = 480;
const EXIT_CLEANUP_MS = 280;
const ENTER_CLEANUP_MS = 980;

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [isBooting, setIsBooting] = useState(true);
  const [exiting, setExiting] = useState<TransitionState | null>(null);
  const [enterMeta, setEnterMeta] = useState<{ direction: Direction; key: number } | null>(null);
  const [expandedProjectId, setExpandedProjectId] = useState<ProjectItem['id'] | null>(null);
  const [collapseSignal, setCollapseSignal] = useState(0);

  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  const activeIndexRef = useRef(0);
  const expandedProjectRef = useRef<ProjectItem['id'] | null>(null);
  const transitionKeyRef = useRef(0);
  const exitTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);

  // Wheel & touch gesture refs
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);
  const wheelCooldownUntilRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const navBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    navBtnRefs.current[activeIndex]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeIndex]);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setIsBooting(false), 960);
    return () => {
      window.clearTimeout(t);
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      if (enterTimerRef.current !== null) window.clearTimeout(enterTimerRef.current);
      if (wheelResetTimerRef.current !== null) window.clearTimeout(wheelResetTimerRef.current);
    };
  }, []);

  const requestCollapseProjects = useCallback(() => {
    if (expandedProjectRef.current !== null) {
      expandedProjectRef.current = null;
      setExpandedProjectId(null);
      setCollapseSignal((n) => n + 1);
    }
  }, []);

  const goToSection = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(PANORAMA_SECTIONS.length - 1, targetIndex));
      const current = activeIndexRef.current;

      if (clamped === current) {
        // Clicking the active "projects" title while expanded collapses the showcase
        if (expandedProjectRef.current !== null) {
          requestCollapseProjects();
        }
        return;
      }

      if (expandedProjectRef.current !== null) {
        requestCollapseProjects();
      }

      const direction: Direction = clamped > current ? 1 : -1;
      transitionKeyRef.current += 1;
      const key = transitionKeyRef.current;

      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      if (enterTimerRef.current !== null) {
        window.clearTimeout(enterTimerRef.current);
      }

      setIsBooting(false);
      setHasNavigated(true);
      setExiting({ index: current, direction, key });
      setActiveIndex(clamped);
      setEnterMeta({ direction, key });

      exitTimerRef.current = window.setTimeout(() => {
        setExiting((prev) => (prev && prev.key === key ? null : prev));
      }, EXIT_CLEANUP_MS);

      enterTimerRef.current = window.setTimeout(() => {
        setEnterMeta((prev) => (prev && prev.key === key ? null : prev));
      }, ENTER_CLEANUP_MS);
    },
    [requestCollapseProjects]
  );

  const handleProjectExpandChange = useCallback((projectId: ProjectItem['id'] | null) => {
    expandedProjectRef.current = projectId;
    setExpandedProjectId(projectId);
  }, []);

  // Mouse wheel & touchpad scroll -> discrete Windows Phone Metro Pivot page switching
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Allow lightbox or scrollable textarea to consume vertical wheel naturally
      if (document.querySelector('.metro-lightbox')) return;

      const target = e.target as HTMLElement | null;
      if (target && target.tagName === 'TEXTAREA') {
        const ta = target as HTMLTextAreaElement;
        if (ta.scrollHeight > ta.clientHeight) {
          const atTop = ta.scrollTop <= 0 && e.deltaY < 0;
          const atBottom = ta.scrollTop + ta.clientHeight >= ta.scrollHeight - 1 && e.deltaY > 0;
          if (!atTop && !atBottom) return;
        }
      }

      const unitScale = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      const dx = e.deltaX * unitScale;
      const dy = e.deltaY * unitScale;
      const primaryDelta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (primaryDelta === 0) return;

      e.preventDefault();

      const now = performance.now();
      if (now < wheelCooldownUntilRef.current) {
        return;
      }

      wheelAccumRef.current += primaryDelta;
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 150);

      if (Math.abs(wheelAccumRef.current) >= WHEEL_THRESHOLD) {
        const step: Direction = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        wheelCooldownUntilRef.current = now + WHEEL_COOLDOWN_MS;
        goToSection(activeIndexRef.current + step);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('.metro-nav-items')) {
        touchStartRef.current = null;
        return;
      }
      touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStartRef.current || e.changedTouches.length !== 1) return;
      if (document.querySelector('.metro-lightbox')) {
        touchStartRef.current = null;
        return;
      }
      const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
      const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
      touchStartRef.current = null;

      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        goToSection(activeIndexRef.current + (dx < 0 ? 1 : -1));
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [goToSection]);

  // Keyboard navigation (Left / Right / PageUp / PageDown / Home / End)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      if (
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.isContentEditable)
      ) {
        return;
      }

      if (document.querySelector('.metro-lightbox')) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goToSection(activeIndexRef.current + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goToSection(activeIndexRef.current - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSection(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSection(PANORAMA_SECTIONS.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToSection]);

  // Exact Title Track geometry: active title flush-left, ONLY next title peeks in on right edge
  const { titleLeft, slotStride } = useMemo(() => {
    const isPhone = viewportWidth <= 600;
    const isNarrow = viewportWidth <= 960;
    const left = isPhone
      ? 20
      : isNarrow
        ? 24
        : Math.min(24, Math.max(14, viewportWidth * 0.014));
    const peek = isPhone
      ? Math.round(Math.min(54, Math.max(38, viewportWidth * 0.125)))
      : isNarrow
        ? 68
        : Math.min(168, Math.max(86, viewportWidth * 0.105));
    return {
      titleLeft: left,
      slotStride: Math.max(260, viewportWidth - peek - left),
    };
  }, [viewportWidth]);

  const contactIndex = PANORAMA_SECTIONS.findIndex((s) => s.id === 'contact');
  const projectsIndex = PANORAMA_SECTIONS.findIndex((s) => s.id === 'projects');

  const renderSectionContent = (sectionId: string, isExitingLayer: boolean) => {
    switch (sectionId) {
      case 'hero':
        return (
          <HeroSection
            onGoToContact={() => goToSection(contactIndex)}
            onGoToProjects={() => goToSection(projectsIndex)}
          />
        );
      case 'about':
        return <AboutSection />;
      case 'experience':
        return <ExperienceSection />;
      case 'projects':
        return (
          <ProjectsSection
            collapseSignal={collapseSignal}
            isExiting={isExitingLayer}
            onActiveProjectChange={isExitingLayer ? () => {} : handleProjectExpandChange}
          />
        );
      case 'certifications':
        return <CertificationsSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return null;
    }
  };

  const activeSection = PANORAMA_SECTIONS[activeIndex];
  const exitingSection = exiting ? PANORAMA_SECTIONS[exiting.index] : null;

  return (
    <div
      className={`panorama-shell ${expandedProjectId ? 'is-project-expanded' : ''} ${
        hasNavigated ? 'has-navigated' : ''
      } ${activeSection.id === 'contact' ? 'is-contact-active' : ''}`}
    >
      {/* Layer 1: Independent Windows Phone Metro Title Track (ONLY next title peeks on right) */}
      <header className="metro-title-viewport" aria-label="Section headings">
        <div
          className="metro-title-rail"
          style={{
            transform: `translate3d(${-activeIndex * slotStride}px, 0, 0)`,
          }}
        >
          {PANORAMA_SECTIONS.map((section, idx) => {
            const isActive = idx === activeIndex;
            const isPeek = idx === activeIndex + 1;
            const stateClass = isActive
              ? 'is-active'
              : isPeek
                ? 'is-peek'
                : 'is-offscreen';

            return (
              <div
                key={section.id}
                className="metro-title-slot"
                style={{
                  transform: `translate3d(${titleLeft + idx * slotStride}px, 0, 0)`,
                }}
              >
                <button
                  id={`heading-${section.id}`}
                  type="button"
                  className={`panorama-title ${stateClass}`}
                  tabIndex={isActive || isPeek ? 0 : -1}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => goToSection(idx)}
                >
                  {section.title}
                </button>
              </div>
            );
          })}
        </div>
      </header>

      {/* Layer 2: Discrete Full-Width Content Stage (Windows Phone Metro Pivot transitions) */}
      <main className="metro-stage" aria-live="polite">
        {exiting && exitingSection && (
          <section
            key={`exit-${exitingSection.id}-${exiting.key}`}
            className={`metro-page-layer is-exiting ${
              exiting.direction === 1 ? 'dir-next' : 'dir-prev'
            }`}
            aria-hidden="true"
          >
            {renderSectionContent(exitingSection.id, true)}
          </section>
        )}

        <section
          key={`active-${activeSection.id}`}
          id={activeSection.id}
          className={`metro-page-layer ${
            enterMeta
              ? `is-entering ${enterMeta.direction === 1 ? 'dir-next' : 'dir-prev'}`
              : isBooting
                ? 'is-boot'
                : ''
          }`}
          aria-labelledby={`heading-${activeSection.id}`}
        >
          {renderSectionContent(activeSection.id, false)}
        </section>
      </main>

      {/* Subtle Metro Bottom Pivot Navigation */}
      <nav className="metro-bottom-nav" aria-label="Portfolio sections">
        <div className="metro-nav-items">
          {PANORAMA_SECTIONS.map((section, idx) => (
            <button
              key={section.id}
              ref={(el) => {
                navBtnRefs.current[idx] = el;
              }}
              type="button"
              className={`metro-nav-btn ${activeIndex === idx ? 'is-active' : ''}`}
              onClick={() => goToSection(idx)}
            >
              {section.id === 'hero' ? 'start' : section.title}
            </button>
          ))}
        </div>
        <span className="metro-scroll-cue" aria-hidden="true">
          scroll or ← →
        </span>
      </nav>
    </div>
  );
}
