/**
 * Instagram Pinned Reel #01 — "The Master Capabilities Reveal" (Atelier Machine × Anatomy Edition)
 * (`src/compositions/Reel01MasterReveal.tsx`).
 *
 * Verified via rendered PNG stills:
 * 1. Root wrapper carries `className="am"` so all ATELIER MACHINE CSS tokens (`--c-orange`, `--c-lime`,
 *    `--c-lilac`, `--c-paper`, `--c-ink`, `.am-char`) render with full fidelity.
 * 2. Every beat centers around a large-scale 3D Isometric Engineering Machine (`IsometricDeskHubMachine`,
 *    `IsometricR2ApprovalRig`, `IsometricCapabilityBayRig`, `LilygoExplodedMachine`) with live
 *    leader-line callouts and 2.5D spring camera choreography.
 * 3. Strict font discipline: `"Be Vietnam Pro"` (`FONT_SANS`) for all Vietnamese text with diacritics,
 *    `"IBM Plex Mono"` (`FONT_MONO`) strictly for ASCII hardware codes & numbers.
 */
import React, { useMemo } from "react";
import {
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Abs,
  AmSymbol,
  CharacterFrame,
  Crosshair,
  DimensionLine,
  InfoPanel,
  PixelSprite,
  spriteFrame,
  SvgLayer,
} from "../design-system";
import {
  getLilygoTelemetry,
  LilygoExplodedMachine,
} from "../components/isometric/LilygoExplodedMachine";
import {
  IsometricCapabilityMatrixRig,
  IsometricDeskComputerHub,
  IsometricTestRigApproval,
} from "../components/isometric/XunaSymbioticRigs";
import { useAnatomyClock } from "../hooks/useAnatomyClock";
import { TRACK_A_SPRITE } from "../scenes/Scene01Hook";
import type { ReelLocale, ReelWordItem } from "../data/reel01Data";
import {
  REEL01_MASTER_BEATS,
  REEL01_MASTER_DURATION_FRAMES,
  REEL01_MASTER_PACKS,
  REEL01_MASTER_SFX_CUES,
  type ReelMasterLocalePack,
} from "../data/reel01MasterData";

export { REEL01_MASTER_DURATION_FRAMES };

const PALETTE = {
  sand: "#F4EFE4",
  stone: "#E7DFCF",
  cardLight: "#FAF8F3",
  ink: "#242424",
  inkSoft: "#4A4A46",
  orange: "#FF9B56",
  lime: "#D9F57A",
  lilac: "#D9CBF6",
} as const;

const SAFE_LEFT = 72;
const SAFE_WIDTH = 936;

const FONT_SANS = '"Be Vietnam Pro", "Space Grotesk", sans-serif';
const FONT_MONO = '"IBM Plex Mono", monospace';

// ============================================================================
// ARCHITECTURAL TELEMETRY TOP HEADER
// ============================================================================
const ArchitecturalHeader: React.FC<{
  brand: string;
  figCode: string;
  stepText: string;
  badgeText: string;
  badgeBg?: string;
  dark?: boolean;
}> = ({ brand, figCode, stepText, badgeText, badgeBg = PALETTE.lime, dark = false }) => {
  const fg = dark ? PALETTE.sand : PALETTE.ink;
  return (
    <Abs
      left={SAFE_LEFT}
      top={224}
      width={SAFE_WIDTH}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 14,
        borderBottom: `3px solid ${fg}`,
        zIndex: 20,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 700,
            padding: "4px 10px",
            background: fg,
            color: dark ? PALETTE.ink : PALETTE.sand,
          }}
        >
          {figCode}
        </span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.05em",
            color: fg,
          }}
        >
          {brand}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 17,
            fontWeight: 800,
            padding: "4px 12px",
            background: badgeBg,
            color: PALETTE.ink,
            border: `2px solid ${PALETTE.ink}`,
          }}
        >
          {badgeText}
        </span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 700,
            color: fg,
          }}
        >
          {stepText}
        </span>
      </div>
    </Abs>
  );
};

// ============================================================================
// BEAT 1 (0.0s..7.4s): MACRO SPECIMEN CALIPER -> 3D ISOMETRIC DESK ECOSYSTEM
// ============================================================================
const Beat1MasterHook: React.FC<{ pack: ReelMasterLocalePack }> = ({ pack }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const revealed = frame >= 145;

  // 2.5D Camera spring: starts zoomed in on the specimen (1.08x), pulls back smoothly on reveal
  const revealSpring = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });
  const camScale = interpolate(revealSpring, [0, 1], [1.06, 1.0]);
  const camY = interpolate(revealSpring, [0, 1], [18, 0]);

  return (
    <div
      className="am"
      style={{
        width: 1080,
        height: 1920,
        background: PALETTE.sand,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <ArchitecturalHeader
        brand={pack.headerBrand}
        figCode="FIG.01"
        stepText="01 / 05"
        badgeText={revealed ? pack.beat1.tagReveal : pack.beat1.tagHook}
        badgeBg={revealed ? PALETTE.lime : PALETTE.cardLight}
      />

      {/* Camera-driven stage */}
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `translateY(${camY}px) scale(${camScale})`,
          transformOrigin: "540px 760px",
        }}
      >
        {/* Top Kinetic Headline Block + Anti-Toy Stamp */}
        <Abs left={SAFE_LEFT} top={300} width={SAFE_WIDTH}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
            <span
              style={{
                background: PALETTE.stone,
                border: `2px solid ${PALETTE.ink}`,
                padding: "5px 16px",
                fontFamily: FONT_SANS,
                fontSize: 21,
                fontWeight: 700,
                color: PALETTE.inkSoft,
                textDecoration: "line-through",
                textDecorationThickness: "3px",
                textDecorationColor: PALETTE.ink,
              }}
            >
              {pack.beat1.rejectBadge}
            </span>
            <span
              style={{
                background: PALETTE.orange,
                border: `2px solid ${PALETTE.ink}`,
                padding: "5px 14px",
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: PALETTE.ink,
              }}
            >
              62.0 × 26.0 MM
            </span>
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 44,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.025em",
              color: PALETTE.ink,
              marginBottom: 8,
            }}
          >
            {revealed ? pack.beat1.headlineReveal : pack.beat1.headlineHook}
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 500,
              lineHeight: 1.32,
              color: PALETTE.inkSoft,
            }}
          >
            {revealed ? pack.beat1.subheadReveal : pack.beat1.subheadHook}
          </div>
        </Abs>

        {/* Top Specimen Target & Live Xuna Character Frame */}
        <Abs
          left={SAFE_LEFT}
          top={504}
          width={SAFE_WIDTH}
          style={{
            display: "grid",
            gridTemplateColumns: "226px 1fr",
            gap: 20,
            alignItems: "stretch",
          }}
        >
          {/* Stepped 8px CharacterFrame with live Xuna sprite */}
          <div
            style={{
              background: PALETTE.cardLight,
              border: `3px solid ${PALETTE.ink}`,
              padding: 14,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <CharacterFrame size={184}>
              <PixelSprite
                sheet={TRACK_A_SPRITE}
                column={spriteFrame(frame, TRACK_A_SPRITE.columns, revealed ? 4 : 6, 0)}
                row={revealed ? 2 : 0}
                scale={2}
              />
            </CharacterFrame>
          </div>

          {/* Right Live Telemetry & 3-Node Status Matrix */}
          <div
            style={{
              background: PALETTE.cardLight,
              border: `3px solid ${PALETTE.ink}`,
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: `2px solid ${PALETTE.ink}`,
                paddingBottom: 10,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  fontWeight: 800,
                  color: PALETTE.ink,
                }}
              >
                {pack.beat1.boardTitle}
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "4px 10px",
                  background: revealed ? PALETTE.lime : PALETTE.stone,
                  border: `2px solid ${PALETTE.ink}`,
                  color: PALETTE.ink,
                  whiteSpace: "nowrap",
                }}
              >
                {pack.beat1.boardSpec}
              </span>
            </div>

            {/* 3 Node Pills */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {pack.beat1.nodes.map((node, idx) => {
                const active = frame >= 150 + idx * 24;
                const bg =
                  node.accent === "lime"
                    ? PALETTE.lime
                    : node.accent === "orange"
                      ? PALETTE.orange
                      : PALETTE.lilac;
                return (
                  <div
                    key={node.code}
                    style={{
                      background: active ? bg : PALETTE.stone,
                      border: `2px solid ${PALETTE.ink}`,
                      padding: "10px 12px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: FONT_SANS,
                        fontSize: 14,
                        fontWeight: 800,
                        color: PALETTE.ink,
                      }}
                    >
                      <span>{node.code}</span>
                      <span style={{ fontFamily: FONT_MONO }}>{active ? node.metricValue : "---"}</span>
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_SANS,
                        fontSize: 17,
                        fontWeight: 800,
                        color: PALETTE.ink,
                        lineHeight: 1.15,
                      }}
                    >
                      {node.title}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_SANS,
                        fontSize: 14,
                        fontWeight: 600,
                        color: PALETTE.ink,
                      }}
                    >
                      {node.status}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Abs>

        {/* CENTERPIECE: 3D ISOMETRIC SYMBIOTIC DESK RIG (`IsometricDeskHubMachine`) */}
        <Abs
          left={SAFE_LEFT}
          top={744}
          width={SAFE_WIDTH}
          height={616}
          style={{
            background: PALETTE.cardLight,
            border: `3px solid ${PALETTE.ink}`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Top-left & Top-right Blueprint Figure Header inside the isometric frame */}
          <div
            style={{
              position: "absolute",
              left: 20,
              right: 20,
              top: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              zIndex: 5,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 700,
                padding: "4px 12px",
                background: PALETTE.ink,
                color: PALETTE.sand,
              }}
            >
              ISO-BENCH // XTP v1 MULTI-DEVICE BRIDGE
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 17,
                fontWeight: 800,
                padding: "4px 14px",
                background: revealed ? PALETTE.lime : PALETTE.stone,
                border: `2px solid ${PALETTE.ink}`,
                color: PALETTE.ink,
              }}
            >
              {revealed ? pack.beat1.boardStatusReveal : pack.beat1.boardStatusHook}
            </span>
          </div>

          <div style={{ width: "100%", height: "100%", paddingTop: 22 }}>
            <IsometricDeskComputerHub
              frame={frame}
              fps={fps}
              locale={pack.locale}
            />
          </div>
        </Abs>

        {/* Precision Registration Crosshairs */}
        <SvgLayer format="9:16">
          <Crosshair x={SAFE_LEFT - 14} y={744 - 14} size="S" />
          <Crosshair x={SAFE_LEFT + SAFE_WIDTH + 14} y={744 - 14} size="S" />
          <Crosshair x={SAFE_LEFT - 14} y={744 + 616 + 14} size="S" />
          <Crosshair x={SAFE_LEFT + SAFE_WIDTH + 14} y={744 + 616 + 14} size="S" />
        </SvgLayer>
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 2 (7.4s..14.8s): INDUSTRIAL SECURITY TERMINAL + ISOMETRIC R2 PROBE RIG
// ============================================================================
const Beat2HardwareApproval: React.FC<{ pack: ReelMasterLocalePack }> = ({ pack }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Stillness Before Climax: frames 240..254, then physical plunger slams onto GPIO0 at frame 255!
  const pressSpring = spring({
    frame: Math.max(0, frame - 255),
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.7 },
  });
  const releaseSpring = spring({
    frame: Math.max(0, frame - 315),
    fps,
    config: { damping: 16, stiffness: 140 },
  });
  const pressProgress = Math.max(0, pressSpring - releaseSpring * 0.65);
  const isApproved = frame >= 262;

  const camZoom = interpolate(pressSpring, [0, 1], [1.0, 1.028]);

  return (
    <div
      className="am"
      style={{
        width: 1080,
        height: 1920,
        background: PALETTE.stone,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <ArchitecturalHeader
        brand={pack.headerBrand}
        figCode="FIG.02"
        stepText="02 / 05"
        badgeText={pack.beat2.kicker}
        badgeBg={isApproved ? PALETTE.lime : PALETTE.orange}
      />

      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${camZoom})`,
          transformOrigin: "540px 980px",
        }}
      >
        <Abs left={SAFE_LEFT} top={300} width={SAFE_WIDTH}>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 43,
              fontWeight: 800,
              lineHeight: 1.13,
              letterSpacing: "-0.02em",
              color: PALETTE.ink,
              marginBottom: 8,
            }}
          >
            {pack.beat2.headline}
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 500,
              lineHeight: 1.32,
              color: PALETTE.inkSoft,
            }}
          >
            {pack.beat2.subhead}
          </div>
        </Abs>

        {/* Top: Industrial Security Terminal Window (Pure FONT_SANS for VI diacritics!) */}
        <Abs left={SAFE_LEFT} top={468} width={SAFE_WIDTH}>
          <div
            style={{
              background: PALETTE.cardLight,
              border: `3px solid ${PALETTE.ink}`,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Retro Industrial Window Title Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                height: 44,
                padding: "0 16px",
                background: PALETTE.stone,
                borderBottom: `3px solid ${PALETTE.ink}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 15, height: 15, border: `2px solid ${PALETTE.ink}`, background: PALETTE.cardLight, display: "inline-block" }} />
                <span style={{ width: 15, height: 15, border: `2px solid ${PALETTE.ink}`, background: PALETTE.orange, display: "inline-block" }} />
                <span style={{ width: 15, height: 15, border: `2px solid ${PALETTE.ink}`, background: PALETTE.lime, display: "inline-block" }} />
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 700,
                    color: PALETTE.ink,
                    marginLeft: 12,
                  }}
                >
                  XTP-V1 // WORKSTATION SECURITY GATE
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  color: PALETTE.inkSoft,
                }}
              >
                PORT 9420 · TLS
              </span>
            </div>

            {/* Dark Terminal Body */}
            <div
              style={{
                background: PALETTE.ink,
                padding: 18,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {/* 3 Remote Commands */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                {pack.beat2.actions.map((act, idx) => {
                  const done = frame >= 18 + idx * 45;
                  return (
                    <div
                      key={act.code}
                      style={{
                        background: done ? "#2F2F2C" : PALETTE.ink,
                        border: `2px solid ${done ? PALETTE.lime : PALETTE.stone}`,
                        padding: "10px 14px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 4,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontFamily: FONT_SANS,
                          fontSize: 14,
                          fontWeight: 800,
                          color: done ? PALETTE.lime : PALETTE.stone,
                        }}
                      >
                        <span>{act.code}</span>
                        <span>{act.target}</span>
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_SANS,
                          fontSize: 19,
                          fontWeight: 700,
                          color: PALETTE.sand,
                          lineHeight: 1.2,
                        }}
                      >
                        {act.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Security Gate Command Line */}
              <div
                style={{
                  background: isApproved ? PALETTE.lime : PALETTE.orange,
                  color: PALETTE.ink,
                  border: `2px solid ${PALETTE.sand}`,
                  padding: "12px 18px",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: 16,
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 16,
                      fontWeight: 800,
                    }}
                  >
                    {pack.beat2.promptBadge} — {pack.beat2.promptTitle}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 21,
                      fontWeight: 800,
                    }}
                  >
                    {isApproved ? pack.beat2.approvedStatus : pack.beat2.promptCommand}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 700,
                    padding: "8px 14px",
                    background: PALETTE.ink,
                    color: isApproved ? PALETTE.lime : PALETTE.orange,
                    whiteSpace: "nowrap",
                  }}
                >
                  {isApproved ? "EXEC · OK" : "HOLD · R2"}
                </span>
              </div>
            </div>
          </div>
        </Abs>

        {/* Bottom Centerpiece: 3D ISOMETRIC R2 BUTTON PROBE RIG (`IsometricR2ApprovalRig`) */}
        <Abs
          left={SAFE_LEFT}
          top={792}
          width={SAFE_WIDTH}
          height={568}
          style={{
            background: PALETTE.cardLight,
            border: `3px solid ${PALETTE.ink}`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Top Bar inside Rig Card */}
          <div
            style={{
              position: "absolute",
              left: 20,
              right: 20,
              top: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              zIndex: 5,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 700,
                padding: "4px 12px",
                background: PALETTE.ink,
                color: PALETTE.sand,
              }}
            >
              RIG-02 // TACTILE GPIO0 PROBE & DIAL GAUGE
            </span>
            <div style={{ display: "flex", gap: 10 }}>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 17,
                  fontWeight: 800,
                  padding: "4px 12px",
                  background: isApproved ? PALETTE.ink : PALETTE.lime,
                  color: isApproved ? PALETTE.lime : PALETTE.ink,
                  border: `2px solid ${PALETTE.ink}`,
                }}
              >
                {pack.beat2.btnApprove}
              </span>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 17,
                  fontWeight: 700,
                  padding: "4px 12px",
                  background: PALETTE.stone,
                  color: PALETTE.ink,
                  border: `2px solid ${PALETTE.ink}`,
                }}
              >
                {pack.beat2.btnReject}
              </span>
            </div>
          </div>

          <div style={{ width: "100%", height: "100%", paddingTop: 26 }}>
            <IsometricTestRigApproval
              frame={frame}
              fps={fps}
              locale={pack.locale}
            />
          </div>
        </Abs>

        <SvgLayer format="9:16">
          <Crosshair x={SAFE_LEFT - 14} y={792 - 14} size="S" />
          <Crosshair x={SAFE_LEFT + SAFE_WIDTH + 14} y={792 - 14} size="S" />
          <Crosshair x={SAFE_LEFT - 14} y={792 + 568 + 14} size="S" />
          <Crosshair x={SAFE_LEFT + SAFE_WIDTH + 14} y={792 + 568 + 14} size="S" />
        </SvgLayer>
      </div>
    </div>
  );
};

// ============================================================================
// BEAT 3 (14.8s..25.6s): 4-BAY MODULAR INSTRUMENT RACK + BESPOKE SCHEMATICS
// ============================================================================
const CAP_SYMBOLS = ["disc", "ring", "square", "pixel-cluster"] as const;

const CapabilityLiveSchematic: React.FC<{
  activeIdx: number;
  frame: number;
  locale: "vi" | "en";
}> = ({ activeIdx, frame, locale }) => {
  if (activeIdx === 0) {
    return (
      <div
        style={{
          background: PALETTE.ink,
          border: `2px solid ${PALETTE.ink}`,
          padding: "14px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 700,
            color: PALETTE.lime,
          }}
        >
          <span>WATCHDOG // PID 4821 · C++11 BUILD</span>
          <span>100% · DONE</span>
        </div>
        <div
          style={{
            height: 54,
            display: "grid",
            gridTemplateColumns: "repeat(16, 1fr)",
            gap: 6,
            alignItems: "end",
          }}
        >
          {Array.from({ length: 16 }, (_, i) => {
            const h = 22 + ((frame * 2 + i * 11) % 32);
            return (
              <div
                key={i}
                style={{
                  height: h,
                  background: i > 11 ? PALETTE.orange : PALETTE.lime,
                }}
              />
            );
          })}
        </div>
      </div>
    );
  }

  if (activeIdx === 1) {
    return (
      <div
        style={{
          background: PALETTE.ink,
          border: `2px solid ${PALETTE.ink}`,
          padding: "14px 18px",
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            background: "#2F2F2C",
            border: `2px solid ${PALETTE.lilac}`,
            padding: "8px 12px",
            fontFamily: FONT_SANS,
            fontSize: 16,
            fontWeight: 700,
            color: PALETTE.sand,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, color: PALETTE.lilac, fontWeight: 700 }}>
            23:45 · FREEZE
          </div>
          <div>3 IDE · 12 TABS · GIT</div>
        </div>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 700,
            color: PALETTE.lime,
          }}
        >
          {"===[CRC32]===>"}
        </span>
        <div
          style={{
            background: "#2F2F2C",
            border: `2px solid ${PALETTE.lime}`,
            padding: "8px 12px",
            fontFamily: FONT_SANS,
            fontSize: 16,
            fontWeight: 700,
            color: PALETTE.sand,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, color: PALETTE.lime, fontWeight: 700 }}>
            08:00 · RESTORE
          </div>
          <div>{locale === "vi" ? "Khôi phục trọn vẹn 1 chạm" : "1-Tap Full Rehydrate"}</div>
        </div>
      </div>
    );
  }

  if (activeIdx === 2) {
    return (
      <div
        style={{
          background: PALETTE.ink,
          border: `2px solid ${PALETTE.ink}`,
          padding: "14px 18px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
        }}
      >
        <div
          style={{
            background: "#2F2F2C",
            border: `2px solid ${PALETTE.orange}`,
            padding: "8px 12px",
            fontFamily: FONT_SANS,
            fontSize: 16,
            fontWeight: 700,
            color: PALETTE.sand,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, color: PALETTE.orange, fontWeight: 700 }}>
            RAG · LOCAL DOCS
          </div>
          <div>SPEC.PDF · ARCHITECTURE.MD</div>
        </div>
        <div
          style={{
            background: "#2F2F2C",
            border: `2px solid ${PALETTE.lime}`,
            padding: "8px 12px",
            fontFamily: FONT_SANS,
            fontSize: 16,
            fontWeight: 700,
            color: PALETTE.sand,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, color: PALETTE.lime, fontWeight: 700 }}>
            VOICE + LAN BEAM
          </div>
          <div>{locale === "vi" ? "Trả lời giọng nói & gửi ghi chú" : "Desk Voice + Phone Note"}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: PALETTE.ink,
        border: `2px solid ${PALETTE.ink}`,
        padding: "14px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: FONT_MONO,
          fontSize: 16,
          fontWeight: 700,
          color: PALETTE.orange,
        }}
      >
        <span>Q1.14 TEMPERAMENT // 10 TRAITS</span>
        <span>48 TIME SLOTS</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 8 }}>
        {[82, 68, 91, 74, 88, 64, 95, 79, 85, 90].map((v, i) => (
          <div
            key={i}
            style={{
              background: "#2F2F2C",
              border: `1px solid ${PALETTE.sand}`,
              height: 46,
              display: "flex",
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                width: "100%",
                height: `${v}%`,
                background: i % 2 === 0 ? PALETTE.lime : PALETTE.orange,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const Beat3SymbioticCapabilities: React.FC<{ pack: ReelMasterLocalePack }> = ({ pack }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const caps = pack.beat3.capabilities;
  const activeIdx =
    sec >= caps[3].highlightAtSec
      ? 3
      : sec >= caps[2].highlightAtSec
        ? 2
        : sec >= caps[1].highlightAtSec
          ? 1
          : 0;
  const activeCap = caps[activeIdx]!;
  const activeSymbol = CAP_SYMBOLS[activeIdx]!;

  return (
    <div
      className="am"
      style={{
        width: 1080,
        height: 1920,
        background: PALETTE.sand,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <ArchitecturalHeader
        brand={pack.headerBrand}
        figCode="FIG.03"
        stepText="03 / 05"
        badgeText={pack.beat3.kicker}
        badgeBg={PALETTE.lime}
      />

      <Abs left={SAFE_LEFT} top={300} width={SAFE_WIDTH}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 38,
            fontWeight: 800,
            lineHeight: 1.14,
            letterSpacing: "-0.02em",
            color: PALETTE.ink,
          }}
        >
          {pack.beat3.headline}
        </div>
      </Abs>

      {/* Top Hero Inspection Stage with Stepped CharacterFrame + Symbol + Live Schematic */}
      <Abs left={SAFE_LEFT} top={398} width={SAFE_WIDTH}>
        <div
          style={{
            background: PALETTE.cardLight,
            border: `3px solid ${PALETTE.ink}`,
            padding: 24,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "210px 1fr auto",
              gap: 22,
              alignItems: "center",
            }}
          >
            <div
              style={{
                height: 190,
                background: PALETTE.orange,
                border: `3px solid ${PALETTE.ink}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PixelSprite
                sheet={TRACK_A_SPRITE}
                column={spriteFrame(frame, TRACK_A_SPRITE.columns, 4, 0)}
                row={activeCap.row}
                scale={2.0}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 18,
                    fontWeight: 800,
                    padding: "4px 12px",
                    background: PALETTE.lime,
                    border: `2px solid ${PALETTE.ink}`,
                    color: PALETTE.ink,
                  }}
                >
                  MODULE {activeCap.step} · {activeCap.badge}
                </span>
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 33,
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: PALETTE.ink,
                }}
              >
                {activeCap.title}
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 23,
                  fontWeight: 500,
                  lineHeight: 1.34,
                  color: PALETTE.inkSoft,
                }}
              >
                {activeCap.desc}
              </div>
            </div>

            <div
              style={{
                background: PALETTE.stone,
                border: `2px solid ${PALETTE.ink}`,
                padding: 12,
              }}
            >
              <AmSymbol kind={activeSymbol} size={74} fill="lime" />
            </div>
          </div>

          {/* Bespoke Live Technical Schematic for the Active Module */}
          <CapabilityLiveSchematic
            activeIdx={activeIdx}
            frame={frame}
            locale={pack.locale}
          />
        </div>
      </Abs>

      {/* Bottom Centerpiece: 3D ISOMETRIC 4-BAY INSTRUMENT RACK (`IsometricCapabilityBayRig`) */}
      <Abs
        left={SAFE_LEFT}
        top={804}
        width={SAFE_WIDTH}
        height={556}
        style={{
          background: PALETTE.cardLight,
          border: `3px solid ${PALETTE.ink}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 20,
            right: 20,
            top: 14,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 5,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 700,
              padding: "4px 12px",
              background: PALETTE.ink,
              color: PALETTE.sand,
            }}
          >
            GANTRY RACK // 4 SYMBIOTIC BAYS
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 700,
              padding: "4px 12px",
              background: PALETTE.lime,
              border: `2px solid ${PALETTE.ink}`,
              color: PALETTE.ink,
            }}
          >
            LOCKED BAY: 0{activeIdx + 1} / 04
          </span>
        </div>

        <div style={{ width: "100%", height: 420, paddingTop: 28 }}>
          <IsometricCapabilityMatrixRig
            frame={frame}
            fps={fps}
            locale={pack.locale}
          />
        </div>

        {/* 4-Bay Mechanical Selector Strip at Bottom of Rack */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            borderTop: `3px solid ${PALETTE.ink}`,
            background: PALETTE.stone,
          }}
        >
          {caps.map((cap, idx) => {
            const isCurrent = idx === activeIdx;
            const isDone = idx < activeIdx;
            return (
              <div
                key={cap.step}
                style={{
                  padding: "14px 14px",
                  borderLeft: idx > 0 ? `2px solid ${PALETTE.ink}` : "none",
                  background: isCurrent
                    ? PALETTE.ink
                    : isDone
                      ? PALETTE.cardLight
                      : PALETTE.stone,
                  color: isCurrent ? PALETTE.sand : PALETTE.ink,
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 700,
                    color: isCurrent ? PALETTE.lime : PALETTE.inkSoft,
                  }}
                >
                  <span>BAY {cap.step}</span>
                  <span>{isCurrent ? "ACTIVE" : isDone ? "OK" : "WAIT"}</span>
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 18,
                    fontWeight: 800,
                    lineHeight: 1.2,
                  }}
                >
                  {cap.badge}
                </div>
              </div>
            );
          })}
        </div>
      </Abs>
    </div>
  );
};

// ============================================================================
// BEAT 4 (25.6s..34.0s): 3-TIER ISOMETRIC HARDWARE AUTOPSY + RIVETED INFOPANEL
// ============================================================================
const Beat4HardwareArchitecture: React.FC<{ pack: ReelMasterLocalePack }> = ({ pack }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clock = useAnatomyClock({
    explodeStart: 42,
    collapseStart: 395,
    gpio0Frames: [120],
    gpio14Frames: [235],
    slotToggleFrame: 235,
    quantized: false,
  });

  const telemetry = getLilygoTelemetry(
    clock.explode,
    clock.gpio0Press,
    clock.gpio14Press,
    clock.activeSlot,
  );

  const explodeZoom = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 18, stiffness: 90 },
  });
  const camScale = interpolate(explodeZoom, [0, 1], [0.98, 1.03]);

  return (
    <div
      className="am"
      style={{
        width: 1080,
        height: 1920,
        background: PALETTE.sand,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <ArchitecturalHeader
        brand={pack.headerBrand}
        figCode="FIG.04"
        stepText="04 / 05"
        badgeText={pack.beat4.kicker}
        badgeBg={PALETTE.lime}
      />

      <Abs left={SAFE_LEFT} top={300} width={SAFE_WIDTH}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 45,
            fontWeight: 800,
            lineHeight: 1.12,
            color: PALETTE.ink,
            marginBottom: 8,
          }}
        >
          {pack.beat4.headline}
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 25,
            fontWeight: 500,
            lineHeight: 1.34,
            color: PALETTE.inkSoft,
          }}
        >
          {pack.beat4.subhead}
        </div>
      </Abs>

      {/* Centerpiece 60fps 3-Tier Isometric Exploded Rig (`LilygoExplodedMachine`) */}
      <Abs
        left={SAFE_LEFT}
        top={480}
        width={SAFE_WIDTH}
        height={644}
        style={{
          background: PALETTE.cardLight,
          border: `3px solid ${PALETTE.ink}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 20,
            right: 20,
            top: 14,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 5,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 700,
              padding: "4px 12px",
              background: PALETTE.ink,
              color: PALETTE.sand,
            }}
          >
            Z-AXIS EXPLODE · {telemetry.explodeMm}
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 700,
              padding: "4px 12px",
              background: clock.activeSlot === 1 ? PALETTE.orange : PALETTE.lime,
              border: `2px solid ${PALETTE.ink}`,
              color: PALETTE.ink,
            }}
          >
            NVS: {telemetry.activeBank} · {telemetry.crcStatus}
          </span>
        </div>

        <div
          style={{
            width: "100%",
            height: "100%",
            transform: `scale(${camScale})`,
            transformOrigin: "center center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LilygoExplodedMachine
            explode={clock.explode}
            gpio0Press={clock.gpio0Press}
            gpio14Press={clock.gpio14Press}
            activeSlot={clock.activeSlot}
            showCallouts
          />
        </div>
      </Abs>

      {/* Bottom 3-Column Riveted Spec Panel (FONT_SANS for keys, FONT_MONO for values) */}
      <Abs
        left={SAFE_LEFT}
        top={1148}
        width={SAFE_WIDTH}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          border: `3px solid ${PALETTE.ink}`,
          background: PALETTE.stone,
        }}
      >
        {pack.beat4.specs.map((s, idx) => (
          <div
            key={s.k}
            style={{
              padding: "20px 22px",
              borderLeft: idx > 0 ? `2px solid ${PALETTE.ink}` : "none",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 17,
                fontWeight: 800,
                color: PALETTE.inkSoft,
              }}
            >
              {s.k}
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 700,
                color: PALETTE.ink,
              }}
            >
              {s.v}
            </span>
          </div>
        ))}
      </Abs>

      <SvgLayer format="9:16">
        <Crosshair x={SAFE_LEFT - 14} y={480 - 14} size="S" />
        <Crosshair x={SAFE_LEFT + SAFE_WIDTH + 14} y={480 - 14} size="S" />
        <DimensionLine
          from={[SAFE_LEFT + SAFE_WIDTH + 28, 520]}
          to={[SAFE_LEFT + SAFE_WIDTH + 28, 1080]}
          label={telemetry.explodeMm}
        />
      </SvgLayer>
    </div>
  );
};

// ============================================================================
// BEAT 5 (34.0s..38.0s): DARK ARCHITECTURAL BLUEPRINT & BUILD LOG LAUNCH
// ============================================================================
const PILLAR_SYMBOLS = ["disc", "half-disc", "square", "pixel-cluster"] as const;

const Beat5BuildLogCta: React.FC<{ pack: ReelMasterLocalePack }> = ({ pack }) => {
  const frame = useCurrentFrame();

  return (
    <div
      className="am is-dark"
      style={{
        width: 1080,
        height: 1920,
        background: PALETTE.ink,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <ArchitecturalHeader
        brand={pack.headerBrand}
        figCode="EP.01 -> 02"
        stepText="05 / 05"
        badgeText={pack.beat5.kicker}
        badgeBg={PALETTE.orange}
        dark
      />

      <Abs left={SAFE_LEFT} top={300} width={SAFE_WIDTH}>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 45,
            fontWeight: 800,
            lineHeight: 1.12,
            color: PALETTE.sand,
            marginBottom: 10,
          }}
        >
          {pack.beat5.headline}
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 24,
            fontWeight: 500,
            lineHeight: 1.34,
            color: PALETTE.stone,
          }}
        >
          {pack.beat5.subhead}
        </div>
      </Abs>

      {/* Dedicated Hero Xuna Specimen Banner (No overlap with the 2×2 Pillar Grid below!) */}
      <Abs left={SAFE_LEFT} top={496} width={SAFE_WIDTH}>
        <div
          style={{
            background: "#2F2F2C",
            border: `3px solid ${PALETTE.sand}`,
            padding: 20,
            display: "grid",
            gridTemplateColumns: "200px 1fr",
            gap: 24,
            alignItems: "center",
          }}
        >
          <div
            style={{
              height: 154,
              background: PALETTE.orange,
              border: `3px solid ${PALETTE.ink}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <PixelSprite
              sheet={TRACK_A_SPRITE}
              column={spriteFrame(frame, TRACK_A_SPRITE.columns, 4, 0)}
              row={2}
              scale={1.8}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  padding: "4px 12px",
                  background: PALETTE.lime,
                  color: PALETTE.ink,
                }}
              >
                PRJ—001 · XUNA SYMBIOTIC CORE
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  padding: "4px 12px",
                  background: PALETTE.ink,
                  color: PALETTE.orange,
                  border: `2px solid ${PALETTE.sand}`,
                }}
              >
                ESP32-S3 · C++11
              </span>
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 800,
                color: PALETTE.sand,
                lineHeight: 1.2,
              }}
            >
              {pack.locale === "vi"
                ? "4 Trụ cột năng lực thực chiến của Xuna trên bàn làm việc"
                : "4 Real-World Symbiotic Pillars Living on Your Desk"}
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 16,
                color: PALETTE.stone,
              }}
            >
              50+ XTP TOOLS · GPIO0/14 R2 KEY · TIME-CAPSULE · 10 Q1.14 TRAITS
            </div>
          </div>
        </div>
      </Abs>

      {/* Clean, Unobstructed 2×2 Architectural Pillar Matrix */}
      <Abs
        left={SAFE_LEFT}
        top={716}
        width={SAFE_WIDTH}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
        }}
      >
        {pack.beat5.pillars.map((p, idx) => (
          <div
            key={p.num}
            style={{
              background: "#2F2F2C",
              border: `3px solid ${PALETTE.sand}`,
              padding: "20px 22px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: 204,
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 17,
                  fontWeight: 800,
                  padding: "4px 12px",
                  background: idx % 2 === 0 ? PALETTE.lime : PALETTE.orange,
                  color: PALETTE.ink,
                  border: `2px solid ${PALETTE.ink}`,
                }}
              >
                {p.num} · {p.tag}
              </span>
              <AmSymbol
                kind={PILLAR_SYMBOLS[idx]!}
                size={46}
                fill={idx % 2 === 0 ? "lime" : "orange"}
              />
            </div>

            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 25,
                fontWeight: 800,
                lineHeight: 1.22,
                color: PALETTE.sand,
              }}
            >
              {p.title}
            </div>
          </div>
        ))}
      </Abs>

      {/* High-Impact Mechanical Launch Bar */}
      <Abs left={SAFE_LEFT} top={1168} width={SAFE_WIDTH}>
        <div
          style={{
            background: PALETTE.lime,
            color: PALETTE.ink,
            border: `3px solid ${PALETTE.sand}`,
            padding: "22px 26px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.02em",
            }}
          >
            {pack.beat5.ctaText}
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 21,
              fontWeight: 700,
              padding: "6px 16px",
              background: PALETTE.ink,
              color: PALETTE.lime,
            }}
          >
            EP.02 {"->"}
          </span>
        </div>
      </Abs>
    </div>
  );
};

// ============================================================================
// UNIFIED FULL-WIDTH SUBTITLE CARD STRIP + VOICEOVER AUDIO & SFX
// ============================================================================
const ReelMasterSubtitleAndAudio: React.FC<{
  pack: ReelMasterLocalePack;
  words: ReelWordItem[];
}> = ({ pack, words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const CHUNK_SIZE = 6;
  const { activeWord, chunkWords } = useMemo(() => {
    let foundIdx = -1;
    for (let i = 0; i < words.length; i++) {
      const w = words[i]!;
      const next = words[i + 1];
      const effectiveEnd = next ? Math.min(next.startMs, w.endMs + 350) : w.endMs + 420;
      if (currentMs >= w.startMs && currentMs < effectiveEnd) {
        foundIdx = i;
        break;
      }
    }
    if (foundIdx === -1) {
      return { activeWord: null, chunkWords: [] as ReelWordItem[] };
    }
    const chunkStart = Math.floor(foundIdx / CHUNK_SIZE) * CHUNK_SIZE;
    return {
      activeWord: words[foundIdx]!,
      chunkWords: words.slice(chunkStart, chunkStart + CHUNK_SIZE),
    };
  }, [words, currentMs]);

  return (
    <>
      {chunkWords.length > 0 && (
        <Abs
          left={SAFE_LEFT}
          top={1394}
          width={SAFE_WIDTH}
          style={{
            pointerEvents: "none",
            zIndex: 50,
          }}
        >
          <div
            style={{
              width: "100%",
              background: PALETTE.cardLight,
              border: `3px solid ${PALETTE.ink}`,
              display: "grid",
              gridTemplateColumns: "56px 1fr",
              alignItems: "stretch",
              boxSizing: "border-box",
            }}
          >
            {/* Left Orange Voice Pulse Tab */}
            <div
              style={{
                background: PALETTE.orange,
                borderRight: `2px solid ${PALETTE.ink}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
              }}
            >
              {[0, 1, 2].map((barIdx) => {
                const h = 12 + ((Math.floor(frame / 4) + barIdx * 2) % 3) * 8;
                return (
                  <span
                    key={barIdx}
                    style={{
                      width: 4,
                      height: h,
                      background: PALETTE.ink,
                      display: "inline-block",
                    }}
                  />
                );
              })}
            </div>

            {/* Right Cohesive Editorial Subtitle Strip */}
            <div
              style={{
                padding: "16px 24px",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                gap: "6px 8px",
              }}
            >
              {chunkWords.map((w) => {
                const isCurrent = activeWord?.startMs === w.startMs;
                const highlightBg = w.isXuna ? PALETTE.orange : PALETTE.lime;

                return (
                  <span
                    key={`${w.startMs}-${w.text}`}
                    style={{
                      fontFamily: w.isTechnicalTerm ? FONT_MONO : FONT_SANS,
                      fontSize: w.isTechnicalTerm ? 26 : 29,
                      fontWeight: isCurrent ? 700 : 600,
                      lineHeight: 1.2,
                      padding: "2px 9px",
                      background: isCurrent ? highlightBg : "transparent",
                      color: PALETTE.ink,
                      border: isCurrent ? `2px solid ${PALETTE.ink}` : "2px solid transparent",
                    }}
                  >
                    {w.text}
                  </span>
                );
              })}
            </div>
          </div>
        </Abs>
      )}

      {/* Real Neural Voiceover Track (VI or EN) + Low BGM + Subtle Tactile SFX */}
      <Audio src={staticFile(pack.audioFile)} volume={1.0} />
      <Audio src={staticFile("audio/bgm/house-vibez.mp3")} volume={0.1} />
      {REEL01_MASTER_SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.round((cue.atMs / 1000) * fps)}
          durationInFrames={45}
          name={`sfx-${cue.id}`}
        >
          <Audio src={staticFile(`audio/sfx/${cue.sfx}.mp3`)} volume={cue.volume ?? 0.4} />
        </Sequence>
      ))}
    </>
  );
};

// ============================================================================
// MASTER CAPABILITIES REVEAL COMPOSITION (PINNED REEL #01)
// ============================================================================
export const Reel01MasterReveal: React.FC<{
  locale?: ReelLocale;
  voiceWordsOverride?: ReelWordItem[];
}> = ({ locale = "vi", voiceWordsOverride }) => {
  const pack = REEL01_MASTER_PACKS[locale];
  const words = voiceWordsOverride ?? pack.fallbackWords;

  return (
    <>
      <Sequence
        from={REEL01_MASTER_BEATS.beat1.startFrame}
        durationInFrames={REEL01_MASTER_BEATS.beat1.durationInFrames}
        name="Beat1-MasterHook"
      >
        <Beat1MasterHook pack={pack} />
      </Sequence>

      <Sequence
        from={REEL01_MASTER_BEATS.beat2.startFrame}
        durationInFrames={REEL01_MASTER_BEATS.beat2.durationInFrames}
        name="Beat2-HardwareApproval"
      >
        <Beat2HardwareApproval pack={pack} />
      </Sequence>

      <Sequence
        from={REEL01_MASTER_BEATS.beat3.startFrame}
        durationInFrames={REEL01_MASTER_BEATS.beat3.durationInFrames}
        name="Beat3-SymbioticCapabilities"
      >
        <Beat3SymbioticCapabilities pack={pack} />
      </Sequence>

      <Sequence
        from={REEL01_MASTER_BEATS.beat4.startFrame}
        durationInFrames={REEL01_MASTER_BEATS.beat4.durationInFrames}
        name="Beat4-HardwareArchitecture"
      >
        <Beat4HardwareArchitecture pack={pack} />
      </Sequence>

      <Sequence
        from={REEL01_MASTER_BEATS.beat5.startFrame}
        durationInFrames={REEL01_MASTER_BEATS.beat5.durationInFrames}
        name="Beat5-BuildLogCta"
      >
        <Beat5BuildLogCta pack={pack} />
      </Sequence>

      <ReelMasterSubtitleAndAudio pack={pack} words={words} />
    </>
  );
};
