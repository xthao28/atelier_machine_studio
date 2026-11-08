import React from "react";
import { interpolate, spring } from "remotion";
import * as k from "./kit/iso-kit";
import {
  AM_ISO_CSS,
  Dots,
  FaceText,
  Line,
  Solid,
  Wire,
  type AmAccent,
} from "./kit/draw";

const EXTRA_RIG_CSS = `
.am-iso .pc-bezel { fill: color-mix(in srgb, var(--am-iso-bg) 82%, var(--am-iso-fg) 18%); }
.am-iso .pc-glass { fill: var(--ink); }
.am-iso .pc-dark { fill: var(--ink); }
.am-iso .pc-well { fill: color-mix(in srgb, var(--am-iso-bg) 75%, var(--am-iso-fg) 25%); }
.am-iso .pc-scan { stroke: color-mix(in srgb, var(--ink) 86%, var(--paper) 14%); stroke-width: 0.7px; fill: none; }
.am-iso .pc-logo { fill: color-mix(in srgb, var(--lime) 26%, var(--ink) 74%); stroke: none; }
.am-iso .pc-text { fill: var(--lime); font-family: var(--f-mono); font-weight: 600; letter-spacing: 0.03em; }
.am-iso .pc-subtext { fill: var(--paper-soft); font-family: var(--f-mono); font-weight: 500; letter-spacing: 0.04em; }
.am-iso .pc-cursor { fill: var(--lime); }
.am-iso .pc-cord { stroke-width: calc(var(--anatomy-weight) * 1.45); stroke-linecap: round; stroke-linejoin: round; }
.am-iso .ms-coil { stroke-linejoin: round; }
.am-iso .ms-needle { fill: var(--orange); stroke: var(--ink); stroke-width: 0.9px; }
.am-iso .ms-shine { stroke-linecap: round; opacity: 0.65; }
.am-iso .pb-glass {
  fill: color-mix(in srgb, var(--am-iso-bg) 86%, var(--am-iso-fg) 14%);
  stroke: var(--am-iso-fg);
  stroke-width: var(--anatomy-weight);
}
.am-iso .pb-glass-lit {
  fill: var(--lime);
  stroke: var(--am-iso-fg);
  stroke-width: calc(var(--anatomy-weight) * 1.25);
}
`;

// ============================================================================
// RIG 1: DESK COMPUTER + KEYBOARD + COILED CORD + XUNA DOCK (Beat 1)
// Direct port of `.agents/skills/anatomy/examples/desk-computer/build.mjs`
// with docked LILYGO T-Display-S3 unit on the left bench wing.
// ============================================================================

const PC_WIDTH = 640;
const PC_HEIGHT = 460;

const PC_PLATE: k.Plan = { x: -136, y: -84, w: 248, d: 242, r: 10 };
const PC_PLATE_H = 10;
const PC_FOOT_H = 5;

const PC_CASE: k.Plan = { x: -62, y: -62, w: 124, d: 118, r: 8 };
const PC_FRONT = PC_CASE.y + PC_CASE.d;
const PC_SIDE = PC_CASE.x + PC_CASE.w;
const PC_PLINTH_H = 5;
const PC_TOP = 170;
const PC_SEAM = PC_FRONT - 12;

interface RecessSpec {
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  r: number;
  depth: number;
}

const PC_BEZEL: RecessSpec = { x0: -48, x1: 48, z0: 68, z1: 158, r: 6, depth: 1.6 };
const PC_CRT: RecessSpec = { x0: -40, x1: 40, z0: 77, z1: 150, r: 8, depth: 5 };
const PC_CRT_MID = (PC_CRT.z0 + PC_CRT.z1) / 2;
const PC_SLOT: RecessSpec = { x0: 8, x1: 46, z0: 45, z1: 50.5, r: 2.4, depth: 4 };

const PC_KB: k.Plan = { x: -76, y: 84, w: 152, d: 58, r: 4 };
const PC_KB_Z = 1.6;
const PC_KB_TOP = 8.6;
const PC_U = 9.2;
const PC_KEYS_X = -PC_U * 7.5;
const PC_KEYS_Y = 88.5;

const PC_ROWS: ReadonlyArray<ReadonlyArray<readonly [string, number]>> = [
  [["`", 1], ["1", 1], ["2", 1], ["3", 1], ["4", 1], ["5", 1], ["6", 1], ["7", 1], ["8", 1], ["9", 1], ["0", 1], ["-", 1], ["=", 1], ["Backspace", 2]],
  [["Tab", 1.5], ["q", 1], ["w", 1], ["e", 1], ["r", 1], ["t", 1], ["y", 1], ["u", 1], ["i", 1], ["o", 1], ["p", 1], ["[", 1], ["]", 1], ["\\", 1.5]],
  [["CapsLock", 1.75], ["a", 1], ["s", 1], ["d", 1], ["f", 1], ["g", 1], ["h", 1], ["j", 1], ["k", 1], ["l", 1], [";", 1], ["'", 1], ["Enter", 2.25]],
  [["Shift", 2.25], ["z", 1], ["x", 1], ["c", 1], ["v", 1], ["b", 1], ["n", 1], ["m", 1], [",", 1], [".", 1], ["/", 1], ["ShiftRight", 2.75]],
  [["Alt", 1.5], ["Meta", 1.5], [" ", 9], ["NumpadEnter", 1.5], ["AltRight", 1.5]],
];
const PC_ROW_H = [5.6, 5.2, 4.8, 4.4, 4];

const PC_PORT = { y: 28, z: 9 };
const PC_COIL = { x: 80, z: 3.6, r: 3.2, from: 44, to: 84, turns: 17 };

// Docked LILYGO T-Display-S3 Symbiotic Companion on the left wing of the bench plate
const XUNA_DOCK_BASE: k.Plan = { x: -124, y: -10, w: 46, d: 74, r: 5 };
const XUNA_DOCK_BODY: k.Plan = { x: -119, y: -4, w: 36, d: 62, r: 4 };
const XUNA_DOCK_OLED: k.Plan = { x: -114, y: 2, w: 26, d: 42, r: 2.5 };

const PC_P = k.fitProjection(
  [
    ...k.boxCorners(PC_PLATE, -PC_PLATE_H - PC_FOOT_H, 0),
    ...k.boxCorners(PC_CASE, 0, PC_TOP),
  ],
  PC_WIDTH,
  PC_HEIGHT,
  { pad: 24, azimuth: 56 },
);

const pcAt = (point: k.Point3) => k.iso(point, PC_P);
const pcByDepth = (points: k.Plane[]) =>
  [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], PC_P) - k.depthOf([b[0], b[1], 0], PC_P));
const pcPlaneOf = (y: number) => k.sideMatrix([0, y], 0, PC_P, "left");
const pcFlat = (x0: number, z0: number, x1: number, z1: number, r: number, steps = 6) =>
  k.pathOf(
    k.roundedPlan({ x: x0, y: z0, w: x1 - x0, d: z1 - z0, r }, steps).map(([u, z]) => [u, -z]),
    true,
  );
const pcSideSlot = (y: number, z0: number, z1: number, half = 0.8) =>
  k.pathOf(
    k
      .roundedPlan({ x: y - half, y: z0, w: half * 2, d: z1 - z0, r: half }, 4)
      .map(([u, z]) => pcAt([PC_SIDE, u, z])),
    true,
  );

function buildRecessGeometry(spec: RecessSpec, y: number) {
  const { x0, x1, z0, z1, r, depth } = spec;
  const ring = k.roundedPlan({ x: x0, y: z0, w: x1 - x0, d: z1 - z0, r }, 6);
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  const { sinA } = k.cameraOf(PC_P);
  const tops: string[] = [];
  const sides: [string[], string[], string[], string[]] = [[], [], [], []];

  ring.forEach(([ax, az], index) => {
    const [bx, bz] = ring[(index + 1) % ring.length]!;
    const length = Math.hypot(bx - ax, bz - az) || 1;
    let [nx, nz] = [(bz - az) / length, -(bx - ax) / length];
    if (nx * (cx - (ax + bx) / 2) + nz * (cz - (az + bz) / 2) < 0) {
      [nx, nz] = [-nx, -nz];
    }
    if (nx <= 0 && nz <= 0) return;
    const quad = k.pathOf(
      [
        pcAt([ax, y, az]),
        pcAt([bx, y, bz]),
        pcAt([bx, y - depth, bz]),
        pcAt([ax, y - depth, az]),
      ],
      true,
    );
    if (nz >= nx) {
      tops.push(quad);
    } else {
      const shadeIdx = Math.min(3, Math.max(0, Math.floor(((nx * -sinA + 1) / 2) * 4))) as 0 | 1 | 2 | 3;
      sides[shadeIdx].push(quad);
    }
  });

  const shape = pcFlat(x0, z0, x1, z1, r);
  return {
    tops: tops.join(""),
    sides: sides.map((s) => s.join("")),
    shape,
    frontPlane: pcPlaneOf(y),
    backPlane: pcPlaneOf(y - depth),
  };
}

const BEZEL_GEO = buildRecessGeometry(PC_BEZEL, PC_FRONT);
const CRT_GEO = buildRecessGeometry(PC_CRT, PC_FRONT - PC_BEZEL.depth);
const SLOT_GEO = buildRecessGeometry(PC_SLOT, PC_FRONT);

interface KeyItem {
  code: string;
  index: number;
  paths: k.SolidPaths;
  dish: string;
}

const PC_KEYS_GEO: KeyItem[] = (() => {
  const list: KeyItem[] = [];
  PC_ROWS.forEach((row, r) => {
    let x = PC_KEYS_X;
    const h = PC_ROW_H[r]!;
    for (const [code, width] of row) {
      const plan: k.Plan = {
        x: x + 0.7,
        y: PC_KEYS_Y + r * PC_U + 0.7,
        w: width * PC_U - 1.4,
        d: PC_U - 1.4,
        r: 1.4,
      };
      const index = list.length;
      const dish =
        code === " "
          ? k.planOutline(k.insetPlan(plan, 1.8), PC_KB_TOP + h, PC_P, 3)
          : k.planOutline(k.insetPlan(plan, 1.6), PC_KB_TOP + h, PC_P, 3);
      list.push({
        code,
        index,
        paths: k.slabOf(plan, PC_KB_TOP, h, PC_P, 3, 0.4),
        dish,
      });
      x += width * PC_U;
    }
  });
  return list;
})();

const PC_KEY_DOWN_VEC = k.axisVector(PC_P, [0, 0, -2.2]);

const CRT_SCANLINES = (() => {
  const lines: string[] = [];
  for (let z = PC_CRT.z0 + 1.2; z < PC_CRT.z1; z += 1.8) {
    lines.push(`M${PC_CRT.x0} ${(-z).toFixed(1)}H${PC_CRT.x1}`);
  }
  return lines.join("");
})();

const CRT_LOGO_PATH = (() => {
  const H = 18;
  const left = -H * 0.61;
  const base = PC_CRT_MID + 4;
  const glyph = (points: ReadonlyArray<readonly [number, number]>) =>
    k.pathOf(
      points.map(([gx, gy]) => [left + gx * H, -(base + gy * H)]),
      true,
    );
  return (
    glyph([[0, 0], [0.37, 1], [0.55, 1], [0.92, 0], [0.71, 0], [0.63, 0.23], [0.29, 0.23], [0.21, 0]]) +
    glyph([[0.35, 0.41], [0.57, 0.41], [0.46, 0.72]]) +
    glyph([[0.68, 1], [0.89, 1], [1.26, 0], [1.05, 0]])
  );
})();

const PC_COIL_PATHS = k.coil(
  PC_COIL.from,
  PC_COIL.to,
  [PC_COIL.x, PC_COIL.z],
  PC_COIL.r,
  PC_COIL.turns,
  "y",
  PC_P,
);

const PC_CORD_START = k.pathOf(
  (
    [
      [PC_SIDE + 10.4, PC_PORT.y + 4, PC_PORT.z + 3.5],
      [PC_SIDE + 14, PC_PORT.y + 6, PC_PORT.z + 2.4],
      [PC_SIDE + 17, PC_PORT.y + 9.5, PC_PORT.z - 1],
      [PC_SIDE + 19.6, PC_PORT.y + 13, PC_COIL.z + 1.6],
      [PC_COIL.x + PC_COIL.r, PC_COIL.from, PC_COIL.z],
    ] as k.Point3[]
  ).map(pcAt),
);

const PC_CORD_END = k.pathOf(
  (
    [
      [PC_COIL.x + PC_COIL.r, PC_COIL.to, PC_COIL.z],
      [PC_COIL.x + 2.6, PC_COIL.to + 3, PC_COIL.z + 0.2],
      [PC_KB.x + PC_KB.w + 6.4, 91.4, 4.4],
      [PC_KB.x + PC_KB.w + 4, 92, 4.5],
    ] as k.Point3[]
  ).map(pcAt),
);

const PC_COMMANDS = [
  "xtp wake --pc",
  "code --workspace",
  "git push origin",
  "status: ALL DONE",
];

export const IsometricDeskComputerHub: React.FC<{
  frame: number;
  fps: number;
  locale: "vi" | "en";
}> = ({ frame }) => {
  // Determine which command & character is currently being typed at 60fps
  const cycleFrames = 110;
  const cmdIndex = Math.floor(frame / cycleFrames) % PC_COMMANDS.length;
  const localFrame = frame % cycleFrames;
  const phrase = PC_COMMANDS[cmdIndex]!;
  const charsTyped = Math.min(phrase.length, Math.floor(localFrame / 3.2));
  const shownLine = phrase.slice(0, charsTyped);
  const activeChar = charsTyped < phrase.length ? phrase[charsTyped]!.toLowerCase() : "";
  const isTypingChar = charsTyped < phrase.length && localFrame % 3.2 < 1.8;

  const textX = PC_CRT.x0 + 6;
  const textZ = PC_CRT.z0 + 13;
  const cursorX = textX + 6.5 + shownLine.length * 3.1;
  const cursorBlink = Math.floor(frame / 14) % 2 === 0 || isTypingChar;

  const rowOf = (from: number, to: number) =>
    Array.from({ length: Math.floor((to - from) / 3.2 + 1e-9) + 1 }, (_, i) => from + i * 3.2);

  const plateScrews = k.corners(PC_PLATE, 10);
  const labelPlan: k.Plan = { x: -124, y: 144, w: 44, d: 9, r: 1.2 };
  const handlePlan: k.Plan = { x: -42, y: PC_CASE.y + 7, w: 84, d: 11, r: 5.5 };
  const kbWell: k.Plan = {
    x: PC_KEYS_X - 1.4,
    y: PC_KEYS_Y - 1.4,
    w: PC_U * 15 + 2.8,
    d: PC_U * 5 + 2.8,
    r: 2,
  };

  const rockerY = PC_CASE.y + 8;

  // Pulse along the symbiotic bus from Xuna Dock to Computer
  const busT = (frame % 48) / 48;
  const busWaypoints: k.Point3[] = [
    [-101, -10, 4],
    [-101, -32, 1.5],
    [-62, -32, 9],
  ];
  const busPts = busWaypoints.map(pcAt);
  const pulsePt: k.Flat =
    busT < 0.5
      ? [
          busPts[0]![0] + (busPts[1]![0] - busPts[0]![0]) * (busT * 2),
          busPts[0]![1] + (busPts[1]![1] - busPts[0]![1]) * (busT * 2),
        ]
      : [
          busPts[1]![0] + (busPts[2]![0] - busPts[1]![0]) * ((busT - 0.5) * 2),
          busPts[1]![1] + (busPts[2]![1] - busPts[1]![1]) * ((busT - 0.5) * 2),
        ];

  return (
    <div className="am-iso" style={{ width: "100%", height: "100%", position: "relative" }}>
      <style>{AM_ISO_CSS + EXTRA_RIG_CSS}</style>
      <svg
        className="am-iso-svg"
        viewBox={`0 0 ${PC_WIDTH} ${PC_HEIGHT}`}
        role="img"
        aria-label="1984 all-in-one desk computer with CRT terminal, 58-key mechanical keyboard, coiled cord, and docked Xuna LILYGO T-Display-S3 companion"
      >
        {/* 1. BENCH PLATE & STEPPED FEET */}
        <g>
          {pcByDepth(k.corners(PC_PLATE, 22)).map(([x, y], idx) => (
            <React.Fragment key={`foot-${idx}`}>
              <Solid
                paths={k.cylinder(x, y, 7, -PC_PLATE_H - PC_FOOT_H, 1.6, PC_P, 28)}
                tone="lo"
              />
              <Solid
                paths={k.cylinder(
                  x,
                  y,
                  5.4,
                  -PC_PLATE_H - PC_FOOT_H + 1.6,
                  PC_FOOT_H - 1.6,
                  PC_P,
                  28,
                )}
                tone="mid"
              />
            </React.Fragment>
          ))}
          <Solid paths={k.slabOf(PC_PLATE, -PC_PLATE_H, PC_PLATE_H, PC_P, 8, 1.6)} tone="mid" />
          <Line d={k.planOutline(k.insetPlan(PC_PLATE, 5), 0, PC_P)} tone="lo" />
          <Line
            d={plateScrews.map(([x, y]) => k.ring(x, y, 2.2, 0, PC_P, 16)).join("")}
            tone="lo"
          />
          <Dots points={plateScrews.map(([x, y]) => pcAt([x, y, 0]))} size={0.5} />
          <Solid paths={k.slabOf(labelPlan, 0, 0.8, PC_P, 3)} tone="lo" crease="none" />
          <FaceText
            transform={k.topMatrix([labelPlan.x + 3.5, labelPlan.y + 6.2], 0.85, PC_P, "x")}
            size={3.2}
            tone="hi"
          >
            XUNA-PC-84
          </FaceText>
        </g>

        {/* 2. SYMBIOTIC XUNA LILYGO T-DISPLAY-S3 DOCK (Left Wing of Bench Plate) */}
        <g>
          <Wire
            from={busPts[0]!}
            via={[busPts[1]!]}
            to={busPts[2]!}
            tone="lit"
            size={1.6}
          />
          <circle
            cx={pulsePt[0]}
            cy={pulsePt[1]}
            r={3.2}
            fill="var(--lime)"
            stroke="var(--ink)"
            strokeWidth={1.1}
          />
          <Solid paths={k.slabOf(XUNA_DOCK_BASE, 0, 4.5, PC_P, 6, 0.8)} tone="mid" />
          <Solid
            paths={k.slabOf(XUNA_DOCK_BODY, 4.5, 6.5, PC_P, 6, 0.8)}
            tone="hi"
            accent="lilac"
          />
          <Solid
            paths={k.slabOf(XUNA_DOCK_OLED, 11, 1.6, PC_P, 4, 0.3)}
            tone="hi"
            accent="ink"
          />
          {/* GPIO0 & GPIO14 tactile buttons on Xuna Dock */}
          <Solid
            paths={k.cylinder(-109, 49, 2.6, 11, 2.8, PC_P, 18)}
            tone="hi"
            accent="lime"
          />
          <Solid
            paths={k.cylinder(-93, 49, 2.6, 11, 2.8, PC_P, 18)}
            tone="hi"
            accent="orange"
          />
          <FaceText
            transform={k.topMatrix([-111, 18], 12.8, PC_P, "x")}
            size={3.4}
            tone="faint"
          >
            XUNA S3
          </FaceText>
          <FaceText
            transform={k.topMatrix([-111, 27], 12.8, PC_P, "x")}
            size={2.8}
            tone="faint"
          >
            ESP32-16R8
          </FaceText>
        </g>

        {/* 3. ALL-IN-ONE DESK COMPUTER (85-solid Macintosh-1984 style workstation) */}
        <g className="pc-computer">
          <Solid paths={k.slabOf(k.insetPlan(PC_CASE, 3), 0, PC_PLINTH_H, PC_P, 8)} tone="lo" />
          <Solid
            paths={k.slabOf(PC_CASE, PC_PLINTH_H, PC_TOP - PC_PLINTH_H, PC_P, 8, 1.6)}
            tone="mid"
          />
          {/* Top carrying handle recess & cooling vents */}
          <Line d={k.planOutline(handlePlan, PC_TOP, PC_P, 8)} tone="lo" />
          <Line d={k.planOutline(k.insetPlan(handlePlan, 2.2), PC_TOP, PC_P, 8)} tone="faint" />
          <Line
            d={Array.from({ length: 7 }, (_, i) =>
              k.planOutline(
                { x: -34, y: PC_CASE.y + 27.3 + i * 3.4, w: 68, d: 1.4, r: 0.7 },
                PC_TOP,
                PC_P,
                4,
              ),
            ).join("")}
            tone="faint"
          />
          {/* Case molding seam */}
          <Line
            d={
              k.lineOnTop([PC_CASE.x, PC_SEAM], [PC_SIDE, PC_SEAM], PC_TOP, PC_P) +
              k.segment([PC_SIDE, PC_SEAM, PC_TOP], [PC_SIDE, PC_SEAM, PC_PLINTH_H], PC_P)
            }
            tone="lo"
          />
          {/* Side ventilation louvers */}
          <Line
            d={rowOf(PC_CASE.y + 10, PC_CASE.y + 52)
              .map((y) => pcSideSlot(y, PC_TOP - 48, PC_TOP - 14))
              .join("")}
            tone="faint"
          />
          <Line
            d={rowOf(PC_CASE.y + 10, PC_CASE.y + 40)
              .map((y) => pcSideSlot(y, 20, 30))
              .join("")}
            tone="faint"
          />
          {/* Front face frame border */}
          <g transform={pcPlaneOf(PC_FRONT)}>
            <path
              className="iso-line"
              data-tone="faint"
              d={pcFlat(PC_CASE.x + 4, PC_PLINTH_H + 4, PC_SIDE - 4, PC_TOP - 4, 5)}
            />
          </g>

          {/* RECESSED BEZEL & CRT SCREEN */}
          <defs>
            <clipPath id="pc-clip-bezel">
              <path transform={BEZEL_GEO.frontPlane} d={BEZEL_GEO.shape} />
            </clipPath>
            <clipPath id="pc-clip-crt">
              <path transform={CRT_GEO.frontPlane} d={CRT_GEO.shape} />
            </clipPath>
            <clipPath id="pc-clip-slot">
              <path transform={SLOT_GEO.frontPlane} d={SLOT_GEO.shape} />
            </clipPath>
          </defs>

          <g clipPath="url(#pc-clip-bezel)">
            <path className="iso-top" d={BEZEL_GEO.tops} />
            {BEZEL_GEO.sides.map((d, shade) =>
              d ? <path key={shade} className="iso-shade" data-shade={shade} d={d} /> : null,
            )}
            <g transform={BEZEL_GEO.backPlane}>
              <path className="pc-bezel" d={BEZEL_GEO.shape} />
              <path className="iso-line" data-tone="faint" d={BEZEL_GEO.shape} />
            </g>

            {/* Inner CRT Recess */}
            <g clipPath="url(#pc-clip-crt)">
              <path className="iso-top" d={CRT_GEO.tops} />
              {CRT_GEO.sides.map((d, shade) =>
                d ? <path key={shade} className="iso-shade" data-shade={shade} d={d} /> : null,
              )}
              <g transform={CRT_GEO.backPlane}>
                <path className="pc-glass" d={CRT_GEO.shape} />
                <path className="pc-scan" d={CRT_SCANLINES} />
                <path className="pc-logo" d={CRT_LOGO_PATH} />
                <text className="pc-subtext" x={textX} y={-(PC_CRT.z1 - 12)} fontSize={4.1}>
                  XUNA BRIDGE // TTY0
                </text>
                <text className="pc-text" x={textX} y={-textZ} fontSize={4.8}>
                  {`> ${shownLine}`}
                </text>
                {cursorBlink ? (
                  <rect
                    className="pc-cursor"
                    x={cursorX}
                    y={-textZ - 3.9}
                    width={2.8}
                    height={4.6}
                  />
                ) : null}
                {/* CRT glass corner reflection arc */}
                <path
                  className="iso-line"
                  data-tone="lo"
                  d={`M${PC_CRT.x0 + 6} ${-(PC_CRT.z1 - 16)}Q${PC_CRT.x0 + 7} ${-(PC_CRT.z1 - 7)} ${PC_CRT.x0 + 16} ${-(PC_CRT.z1 - 6)}`}
                />
                <path className="iso-line" data-tone="faint" d={CRT_GEO.shape} />
              </g>
            </g>
            <g transform={CRT_GEO.frontPlane}>
              <path className="iso-line" data-tone="lo" d={CRT_GEO.shape} />
            </g>
          </g>
          <g transform={BEZEL_GEO.frontPlane}>
            <path className="iso-line" data-tone="lo" d={BEZEL_GEO.shape} />
          </g>

          {/* Floppy Drive Slot Recess */}
          <g clipPath="url(#pc-clip-slot)">
            <path className="iso-top" d={SLOT_GEO.tops} />
            {SLOT_GEO.sides.map((d, shade) =>
              d ? <path key={shade} className="iso-shade" data-shade={shade} d={d} /> : null,
            )}
            <g transform={SLOT_GEO.backPlane}>
              <path className="pc-dark" d={SLOT_GEO.shape} />
              <path
                className="iso-line"
                data-tone="lo"
                d={`M${PC_SLOT.x0} ${-(PC_SLOT.z0 + 1.6)}H${PC_SLOT.x1}`}
              />
              <path className="iso-line" data-tone="faint" d={SLOT_GEO.shape} />
            </g>
          </g>
          <g transform={SLOT_GEO.frontPlane}>
            <path className="iso-line" data-tone="lo" d={SLOT_GEO.shape} />
          </g>
          <Dots points={[pcAt([PC_SLOT.x1 + 4, PC_FRONT, PC_SLOT.z0 - 1])]} size={0.5} tone="mid" />

          {/* 9 Front Speaker Grille Slots */}
          <g transform={pcPlaneOf(PC_FRONT)}>
            <Line
              d={Array.from({ length: 9 }, (_, i) =>
                pcFlat(-46.7 + i * 3, 42, -45.3 + i * 3, 54, 0.7, 4),
              ).join("")}
              tone="lo"
            />
          </g>
          {/* Power LED */}
          <Dots points={[pcAt([-46, PC_FRONT, 36])]} size={1.1} tone="hi" />

          {/* Side Rocker Power Switch */}
          <Solid
            paths={k.slabOf({ x: PC_SIDE, y: rockerY, w: 1.2, d: 12, r: 1 }, 12, 15, PC_P, 3)}
            tone="mid"
          />
          <Solid
            paths={k.slabOf(
              { x: PC_SIDE + 1.2, y: rockerY + 1.5, w: 2.4, d: 9, r: 0.6 },
              13,
              5.6,
              PC_P,
              2,
            )}
            tone="hi"
            accent="orange"
          />
          <Solid
            paths={k.slabOf(
              { x: PC_SIDE + 1.2, y: rockerY + 1.5, w: 0.8, d: 9, r: 0.6 },
              20.4,
              5.6,
              PC_P,
              2,
            )}
            tone="mid"
          />

          {/* Side Keyboard Connector Port */}
          <Solid
            paths={k.slabOf(
              { x: PC_SIDE - 0.4, y: PC_PORT.y - 1, w: 1.4, d: 10, r: 1 },
              PC_PORT.z - 1,
              9,
              PC_P,
              3,
            )}
            tone="lo"
          />
          <Solid
            paths={k.slabOf(
              { x: PC_SIDE + 1, y: PC_PORT.y, w: 4.4, d: 8, r: 1 },
              PC_PORT.z,
              7,
              PC_P,
              3,
              0.4,
            )}
            tone="mid"
          />
          <Solid
            paths={k.slabOf(
              { x: PC_SIDE + 5.4, y: PC_PORT.y + 2, w: 5, d: 4, r: 1.6 },
              PC_PORT.z + 1.5,
              4,
              PC_P,
              4,
            )}
            tone="mid"
          />
          <Dots
            points={[
              pcAt([PC_SIDE + 3.2, PC_PORT.y + 1.6, PC_PORT.z + 7]),
              pcAt([PC_SIDE + 3.2, PC_PORT.y + 6.4, PC_PORT.z + 7]),
            ]}
            size={0.4}
          />
        </g>

        {/* 4. 58-KEY MECHANICAL KEYBOARD WITH DEPRESSING KEYCAPS */}
        <g>
          {pcByDepth(k.corners(PC_KB, 8)).map(([x, y], idx) => (
            <Solid
              key={`kb-foot-${idx}`}
              paths={k.cylinder(x, y, 2.8, 0, PC_KB_Z, PC_P, 16)}
              tone="lo"
            />
          ))}
          <Solid paths={k.slabOf(PC_KB, PC_KB_Z, PC_KB_TOP - PC_KB_Z, PC_P, 6, 1)} tone="mid" />
          <Line d={k.planOutline(kbWell, PC_KB_TOP, PC_P, 4)} tone="lo" />
          <Dots
            points={[
              pcAt([PC_KB.x + 4, PC_KB.y + 2.4, PC_KB_TOP]),
              pcAt([PC_KB.x + PC_KB.w - 4, PC_KB.y + 2.4, PC_KB_TOP]),
            ]}
            size={0.45}
          />
          {PC_KEYS_GEO.map((keyItem) => {
            const isPressed =
              isTypingChar &&
              (keyItem.code.toLowerCase() === activeChar ||
                (activeChar === ":" && keyItem.code === ";") ||
                (activeChar === "-" && keyItem.code === "-"));
            const tx = isPressed ? PC_KEY_DOWN_VEC[0] : 0;
            const ty = isPressed ? PC_KEY_DOWN_VEC[1] : 0;
            return (
              <g
                key={keyItem.index}
                transform={isPressed ? `translate(${tx.toFixed(2)} ${ty.toFixed(2)})` : undefined}
              >
                <Solid
                  paths={keyItem.paths}
                  tone={isPressed ? "hi" : "mid"}
                  accent={isPressed ? "lime" : undefined}
                  crease="faint"
                />
                <Line d={keyItem.dish} tone="faint" />
              </g>
            );
          })}
          {/* Keyboard side cord plug */}
          <Solid
            paths={k.slabOf({ x: PC_KB.x + PC_KB.w, y: 90, w: 4, d: 4, r: 1.5 }, 2.5, 4, PC_P, 4)}
            tone="mid"
          />
        </g>

        {/* 5. COILED KEYBOARD CORD */}
        <g>
          <path className="iso-line pc-cord" data-tone="mid" d={PC_CORD_START} />
          <Line d={PC_COIL_PATHS.back} tone="lo" />
          <Line d={PC_COIL_PATHS.front} tone="mid" />
          <path className="iso-line pc-cord" data-tone="mid" d={PC_CORD_END} />
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// RIG 2: MECHANICAL BUTTON TEST RIG & DIAL INDICATOR GAUGE (Beat 2)
// Direct port of `.agents/skills/anatomy/examples/test-rig/`
// (`geometry.ts` + `art.tsx` + `pose.ts` + `rig.ts` + `view.ts`)
// ============================================================================

const TR_WIDTH = 600;
const TR_HEIGHT = 360;
const TR_AZIMUTH = 57;

const TR_BASE: k.Plan = { x: -134, y: -82, w: 298, d: 150, r: 9 };
const TR_BASE_H = 9;
const TR_FOOT_H = 5;

const TR_FRAME_X = 101;
const TR_FRAME_Y = 37;
const TR_BAR = 9;
const TR_BAR_H = 12;

const TR_ROD_Y = 18;
const TR_ROD_Z = 6;
const TR_ROD_HALF = 2;
const TR_COIL_R = 4.2;
const TR_COIL_TURNS = 6;

const TR_CARRIAGE: k.Plan = { x: -72, y: -26, w: 144, d: 52, r: 4 };
const TR_CARRIAGE_Z = 3;
const TR_CARRIAGE_H = 5;
const TR_CARRIAGE_TOP = TR_CARRIAGE_Z + TR_CARRIAGE_H;
const TR_BUSH_END = 80;
const TR_BUSH_W = 14;
const TR_BUSH_D = 12;

const TR_GLASS_Z = TR_CARRIAGE_TOP;
const TR_GLASS_H = 10;
const TR_GLASS_TOP = TR_GLASS_Z + TR_GLASS_H;

const TR_PLUNGER_Z = 6;
const TR_DIAL: k.Flat = [131, 0];
const TR_DIAL_R = 15;
const TR_DIAL_Z = 3;
const TR_DIAL_H = 8;
const TR_DIAL_TOP = TR_DIAL_Z + TR_DIAL_H;
const TR_DIAL_SPAN = 20;

const TR_RAIL_Y = -66;
const TR_RAIL_D = 8;
const TR_RAIL_Z = 50;
const TR_RAIL_H = 8;
const TR_POST_L = -124;
const TR_POST_R = 66;
const TR_POST = 12;

const TR_PROBE_HOME = 45;
const TR_HOUSING_R = 5.5;
const TR_HOUSING_Z = 44;
const TR_HOUSING_H = 20;
const TR_PAD_R = 4.4;
const TR_PAD_H = 3;
const TR_HOVER = 12;
const TR_STEM = 28;

const TR_P = k.fitProjection(
  [
    ...k.boxCorners(TR_BASE, -TR_BASE_H - TR_FOOT_H, 0),
    ...k.boxCorners(
      { x: TR_POST_L, y: TR_RAIL_Y - TR_RAIL_D / 2, w: TR_POST_R + TR_POST - TR_POST_L, d: TR_RAIL_D, r: 0 },
      TR_RAIL_Z,
      TR_RAIL_Z + TR_RAIL_H + 6,
    ),
  ],
  TR_WIDTH,
  TR_HEIGHT,
  { pad: 26, azimuth: TR_AZIMUTH },
);

const trAt = (point: k.Point3) => k.iso(point, TR_P);
const TR_ORIGIN = trAt([0, 0, 0]);
const TR_EX: k.Flat = [trAt([1, 0, 0])[0] - TR_ORIGIN[0], trAt([1, 0, 0])[1] - TR_ORIGIN[1]];
const TR_EZ: k.Flat = [trAt([0, 0, 1])[0] - TR_ORIGIN[0], trAt([0, 0, 1])[1] - TR_ORIGIN[1]];
const trFine = (v: number) => Math.round(v * 100) / 100;
const trShift = (x: number, z = 0) =>
  `translate(${trFine(TR_EX[0] * x + TR_EZ[0] * z)} ${trFine(TR_EX[1] * x + TR_EZ[1] * z)})`;

const trBar = (x: number, y: number, w: number, d: number, z: number, h: number, r = 2) =>
  k.slabOf({ x, y, w, d, r }, z, h, TR_P, 4, 0.5);

function trCoil(from: number, to: number, y: number) {
  return k.coil(from, to, [y, TR_ROD_Z], TR_COIL_R, TR_COIL_TURNS, "x", TR_P);
}

function trNeedleOf(lean: number) {
  const angle = (-lean / TR_DIAL_SPAN) * Math.PI * 2;
  const ux = Math.sin(angle);
  const uy = -Math.cos(angle);
  const [cx, cy] = TR_DIAL;
  const point = (along: number, across: number) =>
    trAt([cx + ux * along - uy * across, cy + uy * along + ux * across, TR_DIAL_TOP + 0.1]);
  return k.pathOf(
    [point(TR_DIAL_R - 3.4, 0), point(0, 0.75), point(-3, 0.35), point(-3, -0.35), point(0, -0.75)],
    true,
  );
}

// Precompute static geometry pieces of Test Rig
const TR_BASE_SCREWS = k.corners(TR_BASE, 10);
const TR_RAIL_FRONT = TR_RAIL_Y + TR_RAIL_D / 2;
const TR_RAIL_TOP = TR_RAIL_Z + TR_RAIL_H;
const TR_RAIL_TICKS = k.topTicks(
  -100,
  50,
  5,
  5,
  TR_RAIL_FRONT - 0.6,
  TR_RAIL_TOP,
  [-2, -4.4],
  TR_P,
);

const TR_DIAL_TICKS = k.radialTicks(
  TR_DIAL[0],
  TR_DIAL[1],
  TR_DIAL_R - 2.4,
  56,
  7,
  TR_DIAL_TOP,
  [1.1, 2.5],
  TR_P,
);

const TR_DIAL_KNURL = k.knurl(
  TR_DIAL[0],
  TR_DIAL[1],
  TR_DIAL_R,
  TR_DIAL_Z + 0.6,
  TR_DIAL_TOP - 1.2,
  56,
  TR_P,
  0.35,
);

export const IsometricTestRigApproval: React.FC<{
  frame: number;
  fps: number;
  locale: "vi" | "en";
}> = ({ frame, fps }) => {
  // Choreograph the Test Rig finger probe pressing GPIO0 and pulling left across the carriage
  // 0..28: probe hovers and moves to grab point
  // 28..52: probe descends onto the GPIO0 button (held becomes true, button swells & lights up LIME)
  // 52..150: probe pulls left along the rail (-68px), compressing springs & sweeping dial gauge needle
  // 150..210: holds approved state, then releases cleanly
  const pressProgress = spring({
    frame: frame - 26,
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.75 },
  });
  const pullProgress = spring({
    frame: frame - 56,
    fps,
    config: { damping: 16, stiffness: 95, mass: 0.9 },
  });

  const held = frame >= 28;
  const lift = TR_HOVER * (1 - pressProgress);
  const grab = TR_PROBE_HOME;
  const finger = TR_PROBE_HOME - 68 * pullProgress;
  const lean = -11.5 * pullProgress;

  // Dynamic button dimensions (swells when pressed & stretches slightly under pull)
  const swell = 1 + 0.065 * pressProgress;
  const hx = 60 * swell * (1 + 0.04 * pullProgress);
  const hy = 16 * swell * (1 - 0.02 * pullProgress);
  const mid = lean * 0.72;

  const buttonPlan: k.Plan = { x: mid - hx, y: -hy, w: hx * 2, d: hy * 2, r: hy };
  const buttonPaths = k.slabOf(buttonPlan, TR_GLASS_Z, TR_GLASS_H, TR_P, 10, 1.2);
  const buttonRim = k.planOutline(k.insetPlan(buttonPlan, 3.2), TR_GLASS_TOP, TR_P, 10);
  const buttonShine = [
    k.onTop(
      [
        [mid - hx * 0.62, -hy + 5.4],
        [mid + hx * 0.18, -hy + 5.4],
      ],
      TR_GLASS_TOP,
      TR_P,
    ),
    k.onTop(
      [
        [mid + hx * 0.3, -hy + 5.4],
        [mid + hx * 0.42, -hy + 5.4],
      ],
      TR_GLASS_TOP,
      TR_P,
    ),
  ].join("");

  const coils = [
    trCoil(-TR_FRAME_X, -TR_BUSH_END + lean, -TR_ROD_Y),
    trCoil(-TR_FRAME_X, -TR_BUSH_END + lean, TR_ROD_Y),
    trCoil(TR_BUSH_END + lean, TR_FRAME_X, -TR_ROD_Y),
    trCoil(TR_BUSH_END + lean, TR_FRAME_X, TR_ROD_Y),
  ];

  const grabX = mid + (hx / 60) * grab;
  const grabAt = trAt([grabX, 0, TR_GLASS_TOP]);
  const fingerAt = trAt([finger, 0, TR_GLASS_TOP + lift]);
  const pullLine =
    held && Math.abs(grabX - finger) > 0.8 ? k.pathOf([grabAt, fingerAt]) : "";

  const carriageShift = trShift(lean);
  const riderShift = trShift(grab);
  const probeShift = trShift(finger - TR_PROBE_HOME);
  const tipShift = trShift(finger - TR_PROBE_HOME, lift);
  const needlePath = trNeedleOf(lean);

  const buttonAccent: AmAccent = held ? "lime" : "orange";

  const labelPlan: k.Plan = {
    x: TR_BASE.x + 16,
    y: TR_BASE.y + TR_BASE.d - 16,
    w: 54,
    d: 9,
    r: 1.2,
  };

  return (
    <div className="am-iso" style={{ width: "100%", height: "100%", position: "relative" }}>
      <style>{AM_ISO_CSS + EXTRA_RIG_CSS}</style>
      <svg
        className="am-iso-svg"
        viewBox={`0 0 ${TR_WIDTH} ${TR_HEIGHT}`}
        role="img"
        aria-label="Mechanical button test rig with twin guide rods, four springs, overhead ruler rail, descending finger probe, and 56-tick dial indicator gauge"
      >
        {/* 1. BASE PLATE & FEET */}
        <g>
          {k
            .corners(TR_BASE, 22)
            .sort((a, b) => k.depthOf([a[0], a[1], 0], TR_P) - k.depthOf([b[0], b[1], 0], TR_P))
            .map(([x, y], idx) => (
              <React.Fragment key={`tr-foot-${idx}`}>
                <Solid
                  paths={k.cylinder(x, y, 7.5, -TR_BASE_H - TR_FOOT_H, 1.6, TR_P, 28)}
                  tone="lo"
                />
                <Solid
                  paths={k.cylinder(
                    x,
                    y,
                    5.6,
                    -TR_BASE_H - TR_FOOT_H + 1.6,
                    TR_FOOT_H - 1.6,
                    TR_P,
                    28,
                  )}
                  tone="mid"
                />
              </React.Fragment>
            ))}
          <Solid paths={k.slabOf(TR_BASE, -TR_BASE_H, TR_BASE_H, TR_P, 8, 1.4)} tone="mid" />
          <Line d={k.planOutline(k.insetPlan(TR_BASE, 5), 0, TR_P)} tone="lo" />
          <Line
            d={TR_BASE_SCREWS.map(([x, y]) => k.ring(x, y, 2.2, 0, TR_P, 16)).join("")}
            tone="lo"
          />
          <Dots points={TR_BASE_SCREWS.map(([x, y]) => trAt([x, y, 0]))} size={0.5} />
          <Solid paths={k.slabOf(labelPlan, 0, 0.8, TR_P, 3)} tone="lo" crease="none" />
          <FaceText
            transform={k.topMatrix([labelPlan.x + 3.5, labelPlan.y + 6.2], 0.85, TR_P, "x")}
            size={3.1}
            tone="hi"
          >
            GPIO0 GATE
          </FaceText>
        </g>

        {/* 2. OVERHEAD RULER RAIL, RIDER & PROBE BLOCK */}
        <g>
          {[TR_POST_L, TR_POST_R].map((x) => {
            const foot: k.Plan = { x: x - 3, y: TR_RAIL_Y - 9, w: TR_POST + 6, d: 18, r: 2.5 };
            return (
              <React.Fragment key={`post-${x}`}>
                <Solid paths={k.slabOf(foot, 0, 3, TR_P, 4, 0.5)} tone="mid" />
                <Dots
                  points={[
                    trAt([foot.x + 2.6, TR_RAIL_Y - 5.5, 3]),
                    trAt([foot.x + foot.w - 2.6, TR_RAIL_Y - 5.5, 3]),
                    trAt([foot.x + 2.6, TR_RAIL_Y + 5.5, 3]),
                    trAt([foot.x + foot.w - 2.6, TR_RAIL_Y + 5.5, 3]),
                  ]}
                  size={0.45}
                />
                <Solid
                  paths={trBar(x, TR_RAIL_Y - 6, TR_POST, 12, 3, TR_RAIL_Z - 3, 2)}
                  tone="mid"
                />
              </React.Fragment>
            );
          })}
          <Solid
            paths={trBar(
              TR_POST_L - 4,
              TR_RAIL_Y - TR_RAIL_D / 2,
              TR_POST_R + TR_POST - TR_POST_L + 8,
              TR_RAIL_D,
              TR_RAIL_Z,
              TR_RAIL_H,
              2,
            )}
            tone="mid"
          />
          <Line
            d={k.lineOnTop(
              [TR_POST_L, TR_RAIL_Y],
              [TR_POST_R + TR_POST, TR_RAIL_Y],
              TR_RAIL_TOP,
              TR_P,
            )}
            tone="lo"
          />
          <Line d={TR_RAIL_TICKS.minor} tone="lo" />
          <Line d={TR_RAIL_TICKS.major} tone="mid" />
          {[-102, 50].map((x) => (
            <React.Fragment key={`stop-${x}`}>
              <Solid
                paths={trBar(x - 2, TR_RAIL_Y - 5, 4, 10, TR_RAIL_TOP, 2.5, 1)}
                tone="mid"
              />
              <Dots points={[trAt([x, TR_RAIL_Y, TR_RAIL_TOP + 2.5])]} size={0.45} />
            </React.Fragment>
          ))}

          {/* Rider */}
          <g transform={riderShift}>
            <Solid
              paths={trBar(-4, TR_RAIL_Y - 5.4, 8, 10.8, TR_RAIL_Z - 0.8, TR_RAIL_H + 2, 1.4)}
              tone="lo"
            />
            <Line
              d={k.pathOf(
                [
                  trAt([0, TR_RAIL_FRONT + 0.5, TR_RAIL_TOP + 1.2]),
                  trAt([-1.6, TR_RAIL_FRONT - 2.4, TR_RAIL_TOP + 1.2]),
                  trAt([1.6, TR_RAIL_FRONT - 2.4, TR_RAIL_TOP + 1.2]),
                ],
                true,
              )}
              tone="mid"
            />
          </g>

          {/* Probe Carriage Block + Knurled Thumb Knob */}
          <g transform={probeShift}>
            <Solid
              paths={trBar(
                TR_PROBE_HOME - 11,
                TR_RAIL_Y - 7,
                22,
                14,
                TR_RAIL_Z - 2,
                TR_RAIL_H + 4,
                2.2,
              )}
              tone="mid"
            />
            <Solid
              paths={k.cylinder(
                TR_PROBE_HOME,
                TR_RAIL_Y,
                4,
                TR_RAIL_Z + TR_RAIL_H + 2,
                3.5,
                TR_P,
                20,
                0.4,
              )}
              tone="mid"
            />
            <Line
              d={k.knurl(
                TR_PROBE_HOME,
                TR_RAIL_Y,
                4,
                TR_RAIL_Z + TR_RAIL_H + 2.4,
                TR_RAIL_Z + TR_RAIL_H + 5.1,
                18,
                TR_P,
                0.25,
              )}
              tone="lo"
            />
            <Line
              d={k.ring(TR_PROBE_HOME, TR_RAIL_Y, 2.3, TR_RAIL_Z + TR_RAIL_H + 5.5, TR_P, 16)}
              tone="lo"
            />
            <Line
              d={k.pathOf([
                trAt([TR_PROBE_HOME, TR_RAIL_FRONT - 0.3, TR_RAIL_TOP + 2]),
                trAt([TR_PROBE_HOME, TR_RAIL_FRONT + 2, TR_RAIL_TOP + 0.2]),
                trAt([TR_PROBE_HOME, TR_RAIL_FRONT + 2, TR_RAIL_Z - 1.5]),
              ])}
              tone="hi"
            />
          </g>
        </g>

        {/* 3. BACK FRAME BAR */}
        <g>
          <Solid
            paths={trBar(
              -TR_FRAME_X - TR_BAR,
              -TR_FRAME_Y,
              TR_BAR,
              TR_FRAME_Y * 2,
              0,
              TR_BAR_H,
            )}
            tone="mid"
          />
          <Dots
            points={[
              [-TR_FRAME_X - TR_BAR / 2, -TR_FRAME_Y + 5],
              [-TR_FRAME_X - TR_BAR / 2, TR_FRAME_Y - 5],
            ].map(([x, y]) => trAt([x!, y!, TR_BAR_H]))}
            size={0.55}
          />
          {[-TR_ROD_Y, TR_ROD_Y].map((y) => (
            <Solid
              key={`back-mount-${y}`}
              paths={trBar(-TR_FRAME_X, y - 4, 2.5, 8, TR_ROD_Z - 3.5, 7, 1.2)}
              tone="lo"
            />
          ))}
        </g>

        {/* 4. GUIDE RODS, SPRINGS & CARRIAGE */}
        <g>
          <path
            className="iso-line ms-coil"
            data-tone="lo"
            d={coils.map((c) => c.back).join("")}
          />
          {[-TR_ROD_Y, TR_ROD_Y].map((y) => (
            <Solid
              key={`rod-${y}`}
              paths={trBar(
                -TR_FRAME_X,
                y - TR_ROD_HALF,
                TR_FRAME_X * 2,
                TR_ROD_HALF * 2,
                TR_ROD_Z - TR_ROD_HALF,
                TR_ROD_HALF * 2,
                1,
              )}
              tone="lo"
              crease="none"
            />
          ))}
          <path
            className="iso-line ms-coil"
            data-tone="mid"
            d={coils[0]!.front + coils[1]!.front}
          />

          {/* Sliding Carriage */}
          <g transform={carriageShift}>
            {([-1, 1] as const).map((sx) =>
              ([-1, 1] as const).map((sy) => (
                <Solid
                  key={`bush-${sx}-${sy}`}
                  paths={trBar(
                    sx > 0 ? TR_BUSH_END - TR_BUSH_W : -TR_BUSH_END,
                    sy * TR_ROD_Y - TR_BUSH_D / 2,
                    TR_BUSH_W,
                    TR_BUSH_D,
                    TR_CARRIAGE_Z - 1,
                    TR_CARRIAGE_H + 2,
                    2,
                  )}
                  tone="mid"
                />
              )),
            )}
            <Solid
              paths={k.slabOf(TR_CARRIAGE, TR_CARRIAGE_Z, TR_CARRIAGE_H, TR_P, 8, 0.8)}
              tone="mid"
            />
            <Line
              d={k.planOutline(k.insetPlan(TR_CARRIAGE, 4), TR_CARRIAGE_TOP, TR_P, 6)}
              tone="faint"
            />
            <Dots
              points={k
                .corners(TR_CARRIAGE, 6)
                .map(([x, y]) => trAt([x, y, TR_CARRIAGE_TOP]))}
              size={0.5}
            />
          </g>
        </g>

        {/* 5. HARDWARE APPROVAL CAPSULE BUTTON ON CARRIAGE */}
        <g>
          <Solid
            paths={buttonPaths}
            tone="hi"
            accent={buttonAccent}
            crease="lo"
          />
          <Line d={buttonRim} tone="mid" />
          <Line d={buttonShine} tone="hi" className="ms-shine" />
          <FaceText
            transform={k.topMatrix([mid - 34, 4], TR_GLASS_TOP + 0.2, TR_P, "x")}
            size={5.2}
            tone="hi"
            onAccent
          >
            {held ? "GPIO0 // APPROVED" : "GPIO0 // HOLD"}
          </FaceText>
        </g>

        {/* 6. PULL VECTOR WIRE & SPRINGS RIGHT */}
        {pullLine ? (
          <g className="iso-wire" data-tone="hi">
            <Line d={pullLine} tone="lit" />
            <circle className="iso-wire-end" cx={grabAt[0]} cy={grabAt[1]} r={1.5} />
            <circle className="iso-wire-end" cx={fingerAt[0]} cy={fingerAt[1]} r={1.5} />
          </g>
        ) : null}

        <path className="iso-line ms-coil" data-tone="mid" d={coils[2]!.front} />

        {/* Plunger connecting Carriage to Dial Gauge */}
        <g transform={carriageShift}>
          <Solid
            paths={trBar(
              TR_CARRIAGE.x + TR_CARRIAGE.w,
              -3.5,
              4,
              7,
              TR_PLUNGER_Z - 2.5,
              5,
              1,
            )}
            tone="mid"
          />
          <Solid
            paths={trBar(
              TR_CARRIAGE.x + TR_CARRIAGE.w + 4,
              -1.3,
              TR_DIAL[0] - TR_DIAL_R - (TR_CARRIAGE.x + TR_CARRIAGE.w + 4),
              2.6,
              TR_PLUNGER_Z - 1.3,
              2.6,
              0.8,
            )}
            tone="mid"
            crease="none"
          />
          <Solid
            paths={trBar(TR_DIAL[0] - TR_DIAL_R - 2, -2.4, 2.5, 4.8, TR_PLUNGER_Z - 2, 4, 0.8)}
            tone="hi"
          />
        </g>

        <path className="iso-line ms-coil" data-tone="mid" d={coils[3]!.front} />

        {/* 7. FRONT FRAME BAR */}
        <g>
          <Solid
            paths={trBar(TR_FRAME_X, -TR_FRAME_Y, TR_BAR, TR_FRAME_Y * 2, 0, TR_BAR_H)}
            tone="mid"
          />
          <Dots
            points={[
              [TR_FRAME_X + TR_BAR / 2, -TR_FRAME_Y + 5],
              [TR_FRAME_X + TR_BAR / 2, TR_FRAME_Y - 5],
            ].map(([x, y]) => trAt([x!, y!, TR_BAR_H]))}
            size={0.55}
          />
          {[-TR_ROD_Y, TR_ROD_Y].map((y) => (
            <Solid
              key={`front-mount-${y}`}
              paths={trBar(TR_FRAME_X - 2.5, y - 4, 2.5, 8, TR_ROD_Z - 3.5, 7, 1.2)}
              tone="lo"
            />
          ))}
        </g>

        {/* 8. 56-TICK DIAL INDICATOR GAUGE & SWEEPING NEEDLE */}
        <g>
          <Solid
            paths={trBar(TR_DIAL[0] - 8, -8, 22, 16, 0, TR_DIAL_Z, 2.5)}
            tone="lo"
          />
          <Dots
            points={[
              trAt([TR_DIAL[0] + 10, -4.5, TR_DIAL_Z]),
              trAt([TR_DIAL[0] + 10, 4.5, TR_DIAL_Z]),
            ]}
            size={0.45}
          />
          <Solid
            paths={trBar(
              TR_FRAME_X + TR_BAR,
              -3.5,
              TR_DIAL[0] - TR_DIAL_R - (TR_FRAME_X + TR_BAR) + 2,
              7,
              TR_PLUNGER_Z - 3,
              6,
              1.4,
            )}
            tone="mid"
          />
          <Solid
            paths={trBar(TR_FRAME_X + TR_BAR + 2, -2, 3.5, 4, TR_PLUNGER_Z + 3, 2.5, 1)}
            tone="mid"
          />
          <Dots points={[trAt([TR_FRAME_X + TR_BAR + 3.75, 0, TR_PLUNGER_Z + 5.5])]} size={0.45} />
          <Solid
            paths={k.cylinder(
              TR_DIAL[0],
              TR_DIAL[1],
              TR_DIAL_R,
              TR_DIAL_Z,
              TR_DIAL_H,
              TR_P,
              48,
              0.9,
            )}
            tone="mid"
          />
          <Line d={TR_DIAL_KNURL} tone="lo" />
          <Line
            d={k.ring(TR_DIAL[0], TR_DIAL[1], TR_DIAL_R - 1.8, TR_DIAL_TOP, TR_P, 48)}
            tone="mid"
          />
          <Line d={TR_DIAL_TICKS.minor} tone="lo" />
          <Line d={TR_DIAL_TICKS.major} tone="mid" />
          <Solid
            paths={trBar(TR_DIAL[0] + TR_DIAL_R - 1, -2.5, 4, 5, TR_DIAL_Z + 2, 4, 1)}
            tone="mid"
          />
          <Solid
            paths={k.cylinder(TR_DIAL[0], TR_DIAL[1], 1.8, TR_DIAL_TOP, 1.4, TR_P, 18)}
            tone="hi"
          />
          <path className="iso-line ms-needle" data-tone="hi" d={needlePath} />
        </g>

        {/* 9. DESCENDING FINGER PROBE TIP & OVERHEAD ARM */}
        <g transform={tipShift}>
          <Solid
            paths={k.cylinder(
              TR_PROBE_HOME,
              0,
              TR_PAD_R,
              TR_GLASS_TOP,
              TR_PAD_H,
              TR_P,
              28,
              0.5,
            )}
            tone="hi"
            accent={held ? "lime" : undefined}
          />
          <Line
            d={k.ring(TR_PROBE_HOME, 0, TR_PAD_R - 1.3, TR_GLASS_TOP + TR_PAD_H, TR_P, 20)}
            tone="lo"
          />
          <Solid
            paths={k.cylinder(
              TR_PROBE_HOME,
              0,
              2.1,
              TR_GLASS_TOP + TR_PAD_H,
              TR_STEM,
              TR_P,
              20,
            )}
            tone="mid"
          />
          <Line
            d={[6, 11, 16, 21]
              .map((dz) =>
                k.sideArc(TR_PROBE_HOME, 0, 2.15, TR_GLASS_TOP + TR_PAD_H + dz, TR_P, 14),
              )
              .join("")}
            tone="lo"
          />
        </g>

        <g transform={probeShift}>
          <Solid
            paths={trBar(
              TR_PROBE_HOME - 4,
              TR_RAIL_Y + 5,
              8,
              -TR_RAIL_Y - 5,
              TR_RAIL_Z + 1,
              6,
              1.6,
            )}
            tone="mid"
          />
          <Line
            d={k.lineOnTop(
              [TR_PROBE_HOME, TR_RAIL_Y + 7],
              [TR_PROBE_HOME, -4],
              TR_RAIL_Z + 7,
              TR_P,
            )}
            tone="faint"
          />
          <Solid
            paths={k.cylinder(
              TR_PROBE_HOME,
              0,
              TR_HOUSING_R + 1.3,
              TR_HOUSING_Z - 2.5,
              2.5,
              TR_P,
              28,
              0.4,
            )}
            tone="mid"
          />
          <Solid
            paths={k.cylinder(
              TR_PROBE_HOME,
              0,
              TR_HOUSING_R,
              TR_HOUSING_Z,
              TR_HOUSING_H,
              TR_P,
              28,
              0.7,
            )}
            tone="mid"
          />
          <Line
            d={k.knurl(
              TR_PROBE_HOME,
              0,
              TR_HOUSING_R,
              TR_HOUSING_Z + 2,
              TR_HOUSING_Z + 9,
              22,
              TR_P,
              0.3,
            )}
            tone="lo"
          />
          <Line
            d={k.sideArc(TR_PROBE_HOME, 0, TR_HOUSING_R, TR_HOUSING_Z + 11, TR_P, 20)}
            tone="lo"
          />
          <Solid
            paths={k.cylinder(
              TR_PROBE_HOME,
              0,
              3.4,
              TR_HOUSING_Z + TR_HOUSING_H,
              2.5,
              TR_P,
              20,
              0.4,
            )}
            tone="hi"
          />
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// RIG 3: SYMBIOTIC PUSH-BUTTON CIRCUIT & CAPSULE LOOP (Beat 3)
// Direct port of `.agents/skills/anatomy/examples/push-button/build.mjs`
// (100% flat — zero radialGradient or blur)
// ============================================================================

const PB_WIDTH = 600;
const PB_HEIGHT = 380;

const PB_PLATE: k.Plan = { x: -120, y: -62, w: 240, d: 124, r: 8 };
const PB_PLATE_H = 10;
const PB_FOOT_H = 5;

const PB_BASE: k.Plan = { x: -80, y: -20, w: 64, d: 40, r: 3 };
const PB_BASE_H = 8;
const PB_POSTS: ReadonlyArray<readonly [number, number]> = [
  [-70, 0],
  [-26, 0],
];
const PB_POST_TOP = 24;
const PB_STEM: readonly [number, number] = [-48, 0];
const PB_GAP = 7;
const PB_BRIDGE: k.Plan = { x: -73, y: -5, w: 50, d: 10, r: 1.5 };
const PB_BRIDGE_H = 2.5;
const PB_BRIDGE_UP = PB_POST_TOP + PB_GAP;
const PB_FRAME_TOP = 60;
const PB_TOP_PLATE: k.Plan = { x: -82, y: -8, w: 68, d: 16, r: 2 };
const PB_TOP_H = 4;
const PB_CAP_UP = 76;
const PB_CAP_R = 9;
const PB_CAP_H = 6;
const PB_SPRING_R = 4.6;
const PB_SPRING_TURNS = 6;

const PB_HOLDER: k.Plan = { x: 40, y: -44, w: 36, d: 28, r: 3 };
const PB_CELL: readonly [number, number] = [58, -30];
const PB_CELL_R = 11;
const PB_CELL_Z = 4;
const PB_CELL_H = 44;

const PB_SOCKET_BASE: k.Plan = { x: 52, y: 20, w: 28, d: 24, r: 3 };
const PB_SOCKET: readonly [number, number] = [66, 32];
const PB_SOCKET_Z = 6;
const PB_SOCKET_H = 9;
const PB_GLOBE_R = 10;
const PB_GLOBE_Z = PB_SOCKET_Z + PB_SOCKET_H + PB_GLOBE_R - 1;

const PB_P = k.fitProjection(
  [
    ...k.boxCorners(PB_PLATE, -PB_PLATE_H - PB_FOOT_H, 0),
    [PB_STEM[0], PB_STEM[1], PB_CAP_UP + PB_CAP_H + 2],
    [PB_SOCKET[0], PB_SOCKET[1], PB_GLOBE_Z + PB_GLOBE_R],
  ],
  PB_WIDTH,
  PB_HEIGHT,
  { pad: 28, azimuth: 42 },
);

const pbAt = (point: k.Point3) => k.iso(point, PB_P);
const pbDepth = (x: number, y: number, z = 0) => k.depthOf([x, y, z], PB_P);

const PB_WIRES: ReadonlyArray<ReadonlyArray<k.Point3>> = [
  [
    [74, -20, 4],
    [80, -12, 0.4],
    [96, -12, 0.4],
    [96, 52, 0.4],
    [76, 52, 0.4],
    [76, 44, 6],
  ],
  [
    [56, 44, 6],
    [56, 52, 0.4],
    [-26, 52, 0.4],
    [-26, 28, 0.4],
    [-26, 20, PB_BASE_H],
  ],
  [
    [-70, 20, PB_BASE_H],
    [-70, 30, 0.4],
    [-100, 30, 0.4],
    [-100, -42, 0.4],
    [30, -42, 0.4],
    [30, -20, 0.4],
    [42, -20, 4],
  ],
];

const PB_COLUMNS = [-80, -22]
  .map((x0) => ({ x0, depth: pbDepth(x0 + 3, 0, 30) }))
  .sort((a, b) => a.depth - b.depth);

function pbSpringPath(capBottom: number) {
  const from = PB_FRAME_TOP + PB_TOP_H + 0.6;
  const to = capBottom - 0.6;
  return Array.from({ length: PB_SPRING_TURNS }, (_, i) =>
    k.ring(
      PB_STEM[0],
      PB_STEM[1],
      PB_SPRING_R,
      from + ((to - from) * (i + 0.5)) / PB_SPRING_TURNS,
      PB_P,
      24,
    ),
  ).join("");
}

export const IsometricCapabilityMatrixRig: React.FC<{
  frame: number;
  fps: number;
  locale: "vi" | "en";
}> = ({ frame }) => {
  // Cycle through pressing the push-button switch to close the circuit loop
  const cycle = frame % 120;
  const pos = interpolate(
    cycle,
    [0, 18, 28, 86, 102, 120],
    [0, 0, 1, 1, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const closed = pos > 0.92;
  const dz = -PB_GAP * pos;
  const moveTransform = k.translateAlong(PB_P, [0, 0, dz]);

  const activeStage = Math.floor(frame / 90) % 4;
  const stageLabels = ["01 MEMORY", "02 EMOTION", "03 VOICE", "04 OTA"];
  const cellAccents: AmAccent[] = ["lime", "orange", "lilac", "lime"];

  const plateScrews = k.corners(PB_PLATE, 10);
  const stripPlan: k.Plan = { x: -112, y: PB_PLATE.y + PB_PLATE.d - 13, w: 150, d: 6, r: 1 };
  const stripTicks = k.topTicks(
    stripPlan.x + 4,
    stripPlan.x + stripPlan.w - 4,
    4,
    5,
    stripPlan.y + 0.8,
    0.6,
    [1.8, 3.4],
    PB_P,
  );
  const labelPlan: k.Plan = { x: 44, y: PB_PLATE.y + PB_PLATE.d - 15, w: 66, d: 9, r: 1.2 };

  // Globe coordinates
  const globeC = pbAt([PB_SOCKET[0], PB_SOCKET[1], PB_GLOBE_Z]);
  const globeR = PB_P.scale * PB_GLOBE_R;
  const neckC = pbAt([PB_SOCKET[0], PB_SOCKET[1], PB_SOCKET_Z + PB_SOCKET_H]);
  const f0: k.Flat = [globeC[0] - globeR * 0.32, globeC[1] + globeR * 0.05];
  const f1: k.Flat = [globeC[0] + globeR * 0.32, globeC[1] + globeR * 0.05];
  const zigPoints: k.Flat[] = Array.from({ length: 9 }, (_, i) => [
    f0[0] + ((f1[0] - f0[0]) * i) / 8,
    f0[1] + (i % 2 ? -1.6 : 1.6),
  ]);
  const supportsPath = `M${(neckC[0] - 2.4).toFixed(1)} ${neckC[1].toFixed(1)}L${f0[0].toFixed(1)} ${f0[1].toFixed(1)}M${(neckC[0] + 2.4).toFixed(1)} ${neckC[1].toFixed(1)}L${f1[0].toFixed(1)} ${f1[1].toFixed(1)}`;

  return (
    <div className="am-iso" style={{ width: "100%", height: "100%", position: "relative" }}>
      <style>{AM_ISO_CSS + EXTRA_RIG_CSS}</style>
      <svg
        className="am-iso-svg"
        viewBox={`0 0 ${PB_WIDTH} ${PB_HEIGHT}`}
        role="img"
        aria-label="Open-frame push-button switch wired in a loop with a cylindrical Xuna capsule cell and indicator lamp on a graduated bench plate"
      >
        {/* 1. BENCH PLATE, RULER STRIP & NAMEPLATE */}
        <g>
          {k
            .corners(PB_PLATE, 22)
            .sort((a, b) => pbDepth(a[0], a[1]) - pbDepth(b[0], b[1]))
            .map(([x, y], idx) => (
              <React.Fragment key={`pb-foot-${idx}`}>
                <Solid
                  paths={k.cylinder(x, y, 7, -PB_PLATE_H - PB_FOOT_H, 1.6, PB_P, 28)}
                  tone="lo"
                />
                <Solid
                  paths={k.cylinder(
                    x,
                    y,
                    5.4,
                    -PB_PLATE_H - PB_FOOT_H + 1.6,
                    PB_FOOT_H - 1.6,
                    PB_P,
                    28,
                  )}
                  tone="mid"
                />
              </React.Fragment>
            ))}
          <Solid paths={k.slabOf(PB_PLATE, -PB_PLATE_H, PB_PLATE_H, PB_P, 8, 1.6)} tone="mid" />
          <Line d={k.planOutline(k.insetPlan(PB_PLATE, 5), 0, PB_P)} tone="lo" />
          <Line
            d={plateScrews.map(([x, y]) => k.ring(x, y, 2.2, 0, PB_P, 16)).join("")}
            tone="lo"
          />
          <Dots points={plateScrews.map(([x, y]) => pbAt([x, y, 0]))} size={0.5} />

          {/* 150mm Ruler Strip */}
          <Solid paths={k.slabOf(stripPlan, 0, 0.6, PB_P, 3)} tone="lo" crease="none" />
          <Line d={stripTicks.minor} tone="lo" />
          <Line d={stripTicks.major} tone="mid" />

          {/* Nameplate */}
          <Solid paths={k.slabOf(labelPlan, 0, 0.8, PB_P, 3)} tone="mid" crease="none" />
          <FaceText
            transform={k.topMatrix([labelPlan.x + 4, labelPlan.y + 6], 0.85, PB_P, "x")}
            size={3.2}
            tone="hi"
          >
            {stageLabels[activeStage]}
          </FaceText>
        </g>

        {/* 2. CIRCUIT WIRES */}
        <g>
          {PB_WIRES.map((route, idx) => {
            const pts = route.map(pbAt);
            return (
              <Wire
                key={`pb-wire-${idx}`}
                from={pts[0]!}
                via={pts.slice(1, -1)}
                to={pts[pts.length - 1]!}
                tone={closed ? "lit" : "lo"}
                size={1.2}
              />
            );
          })}
        </g>

        {/* 3. CYLINDRICAL XUNA MEMORY/POWER CELL IN HOLDER */}
        <g>
          <Solid paths={k.slabOf(PB_HOLDER, 0, 4, PB_P, 4, 0.6)} tone="lo" />
          <Solid
            paths={k.cylinder(PB_CELL[0], PB_CELL[1], PB_CELL_R + 2, 4, 2, PB_P, 40)}
            tone="lo"
          />
          {(
            [
              [42, -20],
              [74, -20],
            ] as const
          ).map(([x, y], idx) => (
            <React.Fragment key={`holder-term-${idx}`}>
              <Line d={k.ring(x, y, 2.4, 4, PB_P, 16)} tone="mid" />
              <Dots points={[pbAt([x, y, 4])]} size={0.55} />
            </React.Fragment>
          ))}
          <Solid
            paths={k.cylinder(
              PB_CELL[0],
              PB_CELL[1],
              PB_CELL_R,
              PB_CELL_Z,
              PB_CELL_H,
              PB_P,
              48,
              0.8,
            )}
            tone="mid"
            accent={cellAccents[activeStage]}
          />
          <Line
            d={[PB_CELL_Z + 9, PB_CELL_Z + PB_CELL_H - 8]
              .map((z) => k.sideArc(PB_CELL[0], PB_CELL[1], PB_CELL_R, z, PB_P, 32))
              .join("")}
            tone="lo"
          />
          <Solid
            paths={k.cylinder(
              PB_CELL[0],
              PB_CELL[1],
              4,
              PB_CELL_Z + PB_CELL_H,
              3,
              PB_P,
              24,
            )}
            tone="hi"
          />
          <FaceText
            transform={k.topMatrix(
              [PB_CELL[0] - 4.5, PB_CELL[1] + 8.5],
              PB_CELL_Z + PB_CELL_H,
              PB_P,
              "x",
            )}
            size={2.8}
            tone="hi"
            onAccent
          >
            3.3 V
          </FaceText>
          <Solid
            paths={k.slabOf(
              { x: PB_CELL[0] + PB_CELL_R - 0.5, y: PB_CELL[1] + 6, w: 2, d: 4, r: 0.5 },
              4,
              PB_CELL_H + 2,
              PB_P,
              2,
            )}
            tone="hi"
            crease="none"
          />
          <Solid
            paths={k.slabOf(
              {
                x: PB_CELL[0] + 4,
                y: PB_CELL[1] + 6.5,
                w: PB_CELL_R - 3.5,
                d: 3,
                r: 0.5,
              },
              PB_CELL_Z + PB_CELL_H + 1.4,
              1.2,
              PB_P,
              2,
            )}
            tone="hi"
            crease="none"
          />
        </g>

        {/* 4. OPEN-FRAME PUSH BUTTON SWITCH */}
        <g>
          {/* Switch Base & Back Column */}
          <Solid paths={k.slabOf(PB_BASE, 0, PB_BASE_H, PB_P, 4, 0.8)} tone="mid" />
          <Line d={k.planOutline(k.insetPlan(PB_BASE, 3), PB_BASE_H, PB_P, 4)} tone="faint" />
          {PB_POSTS.map(([x], idx) => (
            <React.Fragment key={`pb-term-${idx}`}>
              <Line d={k.ring(x, 17, 2.4, PB_BASE_H, PB_P, 16)} tone="mid" />
              <Dots points={[pbAt([x, 17, PB_BASE_H])]} size={0.55} />
            </React.Fragment>
          ))}
          <Solid
            paths={k.slabOf(
              { x: PB_COLUMNS[0]!.x0, y: -6, w: 6, d: 12, r: 1.2 },
              PB_BASE_H,
              PB_FRAME_TOP - PB_BASE_H,
              PB_P,
              3,
              0.5,
            )}
            tone="mid"
          />

          {/* Twin Contact Posts */}
          {PB_POSTS.map(([x, y], idx) => (
            <React.Fragment key={`pb-post-${idx}`}>
              <Solid
                paths={k.cylinder(x, y, 4.5, PB_BASE_H, PB_POST_TOP - 2 - PB_BASE_H, PB_P, 28)}
                tone="mid"
              />
              <Solid
                paths={k.cylinder(x, y, 5, PB_POST_TOP - 2, 2, PB_P, 28)}
                tone="hi"
                accent={closed ? "lime" : undefined}
              />
            </React.Fragment>
          ))}

          {/* Movable Copper Bridge + Plunger Stem */}
          <g transform={moveTransform}>
            <Solid
              paths={k.slabOf(PB_BRIDGE, PB_BRIDGE_UP, PB_BRIDGE_H, PB_P, 3, 0.5)}
              tone="hi"
              lit
            />
            <Dots
              points={[
                pbAt([PB_BRIDGE.x + 4, 0, PB_BRIDGE_UP + PB_BRIDGE_H]),
                pbAt([PB_BRIDGE.x + PB_BRIDGE.w - 4, 0, PB_BRIDGE_UP + PB_BRIDGE_H]),
              ]}
              size={0.5}
              tone="lo"
            />
            <Solid
              paths={k.cylinder(
                PB_STEM[0],
                PB_STEM[1],
                2.2,
                PB_BRIDGE_UP + PB_BRIDGE_H,
                PB_CAP_UP - PB_BRIDGE_UP - PB_BRIDGE_H,
                PB_P,
                18,
              )}
              tone="hi"
              crease="none"
            />
          </g>

          {/* Front Column & Top Bridge Plate */}
          <Solid
            paths={k.slabOf(
              { x: PB_COLUMNS[1]!.x0, y: -6, w: 6, d: 12, r: 1.2 },
              PB_BASE_H,
              PB_FRAME_TOP - PB_BASE_H,
              PB_P,
              3,
              0.5,
            )}
            tone="mid"
          />
          <Solid paths={k.slabOf(PB_TOP_PLATE, PB_FRAME_TOP, PB_TOP_H, PB_P, 3, 0.5)} tone="mid" />
          <Line
            d={k.ring(PB_STEM[0], PB_STEM[1], 3.2, PB_FRAME_TOP + PB_TOP_H, PB_P, 20)}
            tone="lo"
          />
          <Dots
            points={[
              pbAt([PB_TOP_PLATE.x + 3, 0, PB_FRAME_TOP + PB_TOP_H]),
              pbAt([PB_TOP_PLATE.x + PB_TOP_PLATE.w - 3, 0, PB_FRAME_TOP + PB_TOP_H]),
            ]}
            size={0.5}
          />

          {/* Helical Compression Spring */}
          <Line d={pbSpringPath(PB_CAP_UP + dz)} tone="mid" />

          {/* Movable Knurled Cap */}
          <g transform={moveTransform}>
            <Solid
              paths={k.cylinder(PB_STEM[0], PB_STEM[1], PB_CAP_R, PB_CAP_UP, PB_CAP_H, PB_P, 48, 1)}
              tone="hi"
              lit
            />
            <Line
              d={k.knurl(
                PB_STEM[0],
                PB_STEM[1],
                PB_CAP_R,
                PB_CAP_UP + 0.6,
                PB_CAP_UP + PB_CAP_H - 1,
                54,
                PB_P,
                0.3,
              )}
              tone="lo"
            />
            <Line
              d={k.ring(
                PB_STEM[0],
                PB_STEM[1],
                PB_CAP_R - 2.6,
                PB_CAP_UP + PB_CAP_H,
                PB_P,
                40,
              )}
              tone="faint"
            />
          </g>
        </g>

        {/* 5. INDICATOR LAMP SOCKET & FILAMENT GLOBE */}
        <g>
          <Solid paths={k.slabOf(PB_SOCKET_BASE, 0, PB_SOCKET_Z, PB_P, 4, 0.6)} tone="mid" />
          {(
            [
              [56, 41],
              [76, 41],
            ] as const
          ).map(([tx, ty], idx) => (
            <React.Fragment key={`sock-term-${idx}`}>
              <Line d={k.ring(tx, ty, 2.2, PB_SOCKET_Z, PB_P, 16)} tone="mid" />
              <Dots points={[pbAt([tx, ty, PB_SOCKET_Z])]} size={0.55} />
            </React.Fragment>
          ))}
          <Solid
            paths={k.cylinder(
              PB_SOCKET[0],
              PB_SOCKET[1],
              6.5,
              PB_SOCKET_Z,
              PB_SOCKET_H,
              PB_P,
              36,
              0.6,
            )}
            tone="mid"
          />
          <Line
            d={[2, 4, 6]
              .map((zOff) =>
                k.sideArc(PB_SOCKET[0], PB_SOCKET[1], 6.5, PB_SOCKET_Z + zOff, PB_P, 24),
              )
              .join("")}
            tone="lo"
          />
          {/* Filament Globe (Flat 100% — switches class when circuit closes) */}
          <g>
            <circle
              className={closed ? "pb-glass-lit" : "pb-glass"}
              cx={globeC[0]}
              cy={globeC[1]}
              r={globeR}
            />
            <Line d={supportsPath} tone="lo" />
            <Line d={k.pathOf(zigPoints)} tone={closed ? "hi" : "mid"} />
            <path
              className="iso-line"
              data-tone="faint"
              d={`M${(globeC[0] - globeR * 0.55).toFixed(1)} ${(globeC[1] - globeR * 0.35).toFixed(1)}Q${(globeC[0] - globeR * 0.4).toFixed(1)} ${(globeC[1] - globeR * 0.7).toFixed(1)} ${(globeC[0] - globeR * 0.05).toFixed(1)} ${(globeC[1] - globeR * 0.72).toFixed(1)}`}
            />
          </g>
        </g>
      </svg>
    </div>
  );
};
