import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

// MT-03 styled SVG motorcycle (side view, facing right → left means mirrored)
const Motorcycle: React.FC = () => (
  <svg width="320" height="180" viewBox="0 0 320 180" fill="none">
    {/* Rear wheel */}
    <circle cx="60" cy="140" r="38" stroke="#333" strokeWidth="8" fill="#111" />
    <circle cx="60" cy="140" r="22" stroke="#555" strokeWidth="4" fill="none" />
    <circle cx="60" cy="140" r="6" fill="#888" />

    {/* Front wheel */}
    <circle cx="260" cy="140" r="36" stroke="#333" strokeWidth="8" fill="#111" />
    <circle cx="260" cy="140" r="20" stroke="#555" strokeWidth="4" fill="none" />
    <circle cx="260" cy="140" r="6" fill="#888" />

    {/* Swing arm */}
    <path d="M60 140 L130 110" stroke="#444" strokeWidth="7" strokeLinecap="round" />

    {/* Frame */}
    <path d="M130 110 L170 70 L230 75" stroke="#1a1a2e" strokeWidth="8" strokeLinecap="round" />
    <path d="M130 110 L200 105 L260 140" stroke="#444" strokeWidth="6" strokeLinecap="round" />
    <path d="M170 70 L200 105" stroke="#333" strokeWidth="5" strokeLinecap="round" />

    {/* Engine */}
    <rect x="130" y="105" width="65" height="38" rx="6" fill="#2a2a2a" stroke="#444" strokeWidth="2" />
    <rect x="140" y="112" width="20" height="14" rx="2" fill="#3a3a3a" />
    <rect x="165" y="112" width="20" height="14" rx="2" fill="#3a3a3a" />

    {/* Fuel tank */}
    <path
      d="M170 68 Q200 55 225 62 L228 80 Q205 75 172 82 Z"
      fill="#1a1a2e"
      stroke="#555"
      strokeWidth="2"
    />
    {/* Yamaha blue accent on tank */}
    <path
      d="M180 62 Q205 52 222 60 L224 67 Q205 60 180 67 Z"
      fill="#0055a5"
    />

    {/* Fairing / front */}
    <path
      d="M225 62 L265 68 L268 90 L240 95 L228 80 Z"
      fill="#1a1a2e"
      stroke="#555"
      strokeWidth="2"
    />
    {/* Headlight */}
    <ellipse cx="268" cy="82" rx="8" ry="10" fill="#e8e8a0" stroke="#999" strokeWidth="1" />
    <ellipse cx="268" cy="82" rx="5" ry="7" fill="#ffffc0" />

    {/* Seat */}
    <path
      d="M172 68 Q160 62 130 68 Q132 80 172 78 Z"
      fill="#2a2a2a"
      stroke="#444"
      strokeWidth="1"
    />

    {/* Rider silhouette */}
    <ellipse cx="158" cy="55" rx="12" ry="14" fill="#222" />
    <path d="M152 68 Q145 85 140 110 Q155 112 165 110 Q162 85 166 68 Z" fill="#222" />
    <path d="M145 85 Q130 95 128 105 L140 107 Q142 98 152 90 Z" fill="#222" />
    <path d="M162 85 Q175 90 185 95 L182 105 Q170 100 160 92 Z" fill="#222" />

    {/* Exhaust */}
    <path d="M130 130 Q90 125 60 135" stroke="#888" strokeWidth="5" strokeLinecap="round" />
    <path d="M55 133 Q40 128 30 135" stroke="#aaa" strokeWidth="4" strokeLinecap="round" />

    {/* Front fork */}
    <line x1="240" y1="80" x2="258" y2="105" stroke="#666" strokeWidth="7" strokeLinecap="round" />
    <line x1="250" y1="76" x2="263" y2="107" stroke="#666" strokeWidth="5" strokeLinecap="round" />

    {/* MT-03 label */}
    <text x="145" y="100" fontSize="9" fill="#0055a5" fontFamily="Arial" fontWeight="bold">MT-03</text>
  </svg>
);

const Rope: React.FC<{ length: number }> = ({ length }) => (
  <svg
    width={length + 10}
    height="24"
    viewBox={`0 0 ${length + 10} 24`}
    style={{ display: "block" }}
  >
    <path
      d={`M 5 12 Q ${length / 3} 4 ${length / 2} 12 Q ${(length * 2) / 3} 20 ${length} 12`}
      stroke="#c8a000"
      strokeWidth="3"
      fill="none"
      strokeDasharray="6 3"
    />
  </svg>
);

const SubscribeButton: React.FC<{ opacity: number; scale: number }> = ({
  opacity,
  scale,
}) => (
  <div
    style={{
      opacity,
      transform: `scale(${scale})`,
      transformOrigin: "center center",
      background: "linear-gradient(135deg, #ff1a1a 0%, #cc0000 100%)",
      borderRadius: 10,
      padding: "18px 36px",
      boxShadow:
        "0 6px 24px rgba(255,0,0,0.55), 0 2px 8px rgba(0,0,0,0.5)",
      border: "2px solid rgba(255,140,140,0.35)",
      display: "flex",
      alignItems: "center",
      gap: 14,
      whiteSpace: "nowrap",
    }}
  >
    <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
      <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
    </svg>
    <span
      style={{
        color: "white",
        fontSize: 30,
        fontWeight: 900,
        fontFamily: "'Arial Black', Arial, sans-serif",
        letterSpacing: 2,
        textShadow: "0 2px 6px rgba(0,0,0,0.35)",
      }}
    >
      ПОДПИСАТЬСЯ
    </span>
  </div>
);

export const MotoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // --- Timeline (30fps, 210 frames = 7s) ---
  // 0  – 80 : moto + button ride in from right to center
  // 80 – 100: brief pause in center
  // 100– 120: button detaches, slides to center; moto starts exiting
  // 100– 160: moto exits left
  // 120– 150: button settles center with bounce
  // 150– 210: button fades out (4s window → ~3-4s fade)

  const MOTO_W = 320;
  const BTN_W = 300; // approximate button width
  const ROPE = 30; // gap between button right edge and moto left edge

  const centerMotoX = width / 2 - MOTO_W / 2;
  const startMotoX = width + 80;
  const exitMotoX = -MOTO_W - 120;

  // Phase 1: arrive (0 → 80)
  const motoArriveX = interpolate(frame, [0, 80], [startMotoX, centerMotoX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Phase 2: exit (100 → 160)
  const motoExitX = interpolate(frame, [100, 160], [centerMotoX, exitMotoX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 1, 0.45),
  });

  const motoX = frame < 100 ? motoArriveX : motoExitX;
  const motoY = height / 2 - 90;

  // Button: towed behind moto rear (left edge of moto) until detach at frame 100
  const towedBtnX = motoX - BTN_W - ROPE;

  // After detach: button slides to center (frames 100 → 125)
  const centerBtnX = width / 2 - BTN_W / 2;
  const detachedBtnX = interpolate(frame, [100, 125], [towedBtnX, centerBtnX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const btnX = frame < 100 ? towedBtnX : detachedBtnX;
  const btnY = height / 2 - 38;

  // Rope: visible while button is attached or briefly stretching
  const showRope = frame < 112;
  const ropeLeft = btnX + BTN_W;
  const ropeRight = motoX;
  const ropeLen = Math.max(0, ropeRight - ropeLeft);

  // Button bounce scale on landing (frames 123 – 135)
  const btnScale = interpolate(
    frame,
    [123, 129, 135],
    [1, 1.09, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.sin),
    }
  );

  // Button fade out (frames 150 → 210)
  const btnOpacity = interpolate(frame, [150, 210], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.ease,
  });

  // Animated road dashes
  const groundY = height * 0.72;

  // Speed lines opacity (visible while fast)
  const speedAlpha = interpolate(
    frame,
    [0, 20, 75, 105],
    [0, 0.8, 0.8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ background: "#0d0d1a", overflow: "hidden" }}>
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 55%, #16163a 0%, #0d0d1a 70%)",
        }}
      />

      {/* Road surface */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: height - groundY,
          background: "linear-gradient(180deg, #1c1c1c 0%, #0a0a0a 100%)",
          borderTop: "3px solid #2a2a2a",
        }}
      />

      {/* Road dashes */}
      {Array.from({ length: 16 }).map((_, i) => {
        const dashX = ((i * 110 - (frame * 7) % 110) + width * 2) % (width + 110) - 55;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: dashX,
              top: groundY + 16,
              width: 65,
              height: 5,
              background: "#ffdd00",
              opacity: 0.65,
              borderRadius: 3,
            }}
          />
        );
      })}

      {/* Speed lines (behind moto) */}
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: motoX - 60 - i * 26,
            top: groundY - 85 + i * 10,
            width: 60 - i * 5,
            height: 2,
            background: `rgba(80,130,255,${0.55 - i * 0.06})`,
            opacity: speedAlpha,
            borderRadius: 2,
          }}
        />
      ))}

      {/* Rope */}
      {showRope && ropeLen > 5 && (
        <div
          style={{
            position: "absolute",
            left: ropeLeft,
            top: btnY + 32,
          }}
        >
          <Rope length={ropeLen} />
        </div>
      )}

      {/* Subscribe button */}
      <div style={{ position: "absolute", left: btnX, top: btnY }}>
        <SubscribeButton opacity={btnOpacity} scale={btnScale} />
      </div>

      {/* Motorcycle */}
      <div style={{ position: "absolute", left: motoX, top: motoY }}>
        <Motorcycle />
      </div>

      {/* Exhaust dust */}
      {frame > 5 && frame < 165 &&
        Array.from({ length: 5 }).map((_, i) => {
          const pf = (frame + i * 8) % 22;
          const px = motoX - 15 - pf * 4.5;
          const py = groundY - 8 - pf * 1.2;
          const po = interpolate(pf, [0, 22], [0.45, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: px,
                top: py,
                width: 9 + i * 3,
                height: 9 + i * 3,
                borderRadius: "50%",
                background: "rgba(170,150,110,0.4)",
                opacity: po,
              }}
            />
          );
        })}
    </AbsoluteFill>
  );
};
