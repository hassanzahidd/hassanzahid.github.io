import React from 'react';
import { HERO_DATA } from '../data/portfolio';
import {
  AndroidBugdroidIllustration,
  AndroidHeadIcon,
  BriefcaseIcon,
  PaperPlaneIcon,
} from './Icons';
import { MetroTiltButton } from './MetroTilt';

interface HeroSectionProps {
  onGoToContact: () => void;
  onGoToProjects: () => void;
}

type MosaicCellVariant =
  | 'gray'
  | 'green'
  | 'black-outline'
  | 'green-semicircle'
  | 'dark-gray'
  | 'split-gray-green'
  | 'split-green-white'
  | 'green-black-circle';

// Exact 4x4 Bauhaus-Metro tile mosaic from the Home design (row-major)
const HERO_MOSAIC_CELLS: MosaicCellVariant[] = [
  'gray', 'green', 'green', 'black-outline',
  'green-semicircle', 'green', 'green', 'green',
  'green', 'green', 'green', 'green',
  'dark-gray', 'split-gray-green', 'split-green-white', 'green-black-circle',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onGoToContact,
  onGoToProjects,
}) => (
  <div className="panorama-content">
    <div className="hero-layout">
      {/* Left Column: Android badge + title, 3-line tagline, and two Metro Live Tiles stacked underneath */}
      <div className="hero-left">
        <div
          className="hero-role-row metro-stagger"
          style={{ '--stagger': 0 } as React.CSSProperties}
        >
          <AndroidHeadIcon className="hero-android-icon" />
          <h2 className="hero-role-title">
            {HERO_DATA.roleLines.map((line, index) => (
              <React.Fragment key={line}>
                {line}
                {index < HERO_DATA.roleLines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </h2>
        </div>

        <p
          className="hero-tagline metro-stagger"
          style={{ '--stagger': 1 } as React.CSSProperties}
        >
          {HERO_DATA.taglineLines.map((line, index) => (
            <React.Fragment key={line}>
              {line}
              {index < HERO_DATA.taglineLines.length - 1 && (
                <>
                  {' '}
                  <br className="hero-tagline-br" />
                </>
              )}
            </React.Fragment>
          ))}
        </p>

        <div className="hero-tiles" aria-label="Quick actions">
          <div className="metro-stagger" style={{ '--stagger': 2 } as React.CSSProperties}>
            <MetroTiltButton
              type="button"
              className="metro-tile metro-tile--green"
              onClick={onGoToContact}
              aria-label="Go to get in touch section"
            >
              <PaperPlaneIcon className="metro-tile__icon" />
              <span className="metro-tile__label">{HERO_DATA.tiles.contactLabel}</span>
            </MetroTiltButton>
          </div>

          <div className="metro-stagger" style={{ '--stagger': 3 } as React.CSSProperties}>
            <MetroTiltButton
              type="button"
              className="metro-tile metro-tile--gray"
              onClick={onGoToProjects}
              aria-label="Go to projects section"
            >
              <BriefcaseIcon className="metro-tile__icon" />
              <span className="metro-tile__label">{HERO_DATA.tiles.workLabel}</span>
            </MetroTiltButton>
          </div>
        </div>
      </div>

      {/* Right Column: 4x4 Metro Green/Gray Live Tile Mosaic + Full-Body Android Bugdroid */}
      <div
        className="hero-mosaic-wrap metro-stagger"
        style={{ '--stagger': 2 } as React.CSSProperties}
        aria-hidden="true"
      >
        <div className="hero-mosaic-grid">
          {HERO_MOSAIC_CELLS.map((variant, idx) => {
            const row = Math.floor(idx / 4);
            const col = idx % 4;
            return (
              <div
                key={idx}
                className={`hero-mosaic-cell hero-mosaic-cell--${variant}`}
                style={{ '--tile-wave': row + col } as React.CSSProperties}
              />
            );
          })}
        </div>

        <AndroidBugdroidIllustration className="hero-bugdroid" />
      </div>
    </div>
  </div>
);
