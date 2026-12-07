import React from 'react';
import { BuddyMood } from '../data/sarangQuips';

interface SarangCartoonCharacterProps {
  mood: BuddyMood;
  className?: string;
}

export const SarangCartoonCharacter: React.FC<SarangCartoonCharacterProps> = ({
  mood,
  className = 'w-20 h-28',
}) => {
  const isTeasing = mood === 'teasing';
  const isLaughing = mood === 'laughing';
  const isCheering = mood === 'cheering';

  return (
    <svg
      viewBox="0 0 120 165"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sarangShadowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(15, 23, 42, 0.28)" />
          <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
        </radialGradient>
        <linearGradient id="sarangCoatGrad" x1="34" y1="79" x2="86" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="55%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#090D16" />
        </linearGradient>
        <linearGradient id="sarangTrouserGrad" x1="41" y1="122" x2="79" y2="149" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="sarangSkinGrad" x1="42" y1="26" x2="78" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAD2B3" />
          <stop offset="65%" stopColor="#F2BE96" />
          <stop offset="100%" stopColor="#E4A77D" />
        </linearGradient>
        <linearGradient id="sarangHairGrad" x1="35" y1="10" x2="85" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#292524" />
          <stop offset="50%" stopColor="#1C1917" />
          <stop offset="100%" stopColor="#0C0A09" />
        </linearGradient>
        <linearGradient id="sarangGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="sarangPenGrad" x1="92" y1="50" x2="96" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>

      {/* Soft floor ambient shadow */}
      <ellipse cx="60" cy="156" rx="31" ry="6" fill="url(#sarangShadowGrad)" />

      {/* Polished Shoes */}
      <ellipse cx="47" cy="151" rx="9.5" ry="5" fill="#0F172A" />
      <ellipse cx="45.5" cy="149.8" rx="4.5" ry="1.6" fill="#334155" opacity="0.65" />
      <ellipse cx="73" cy="151" rx="9.5" ry="5" fill="#0F172A" />
      <ellipse cx="71.5" cy="149.8" rx="4.5" ry="1.6" fill="#334155" opacity="0.65" />

      {/* Trousers */}
      <rect x="41" y="122" width="13" height="27" rx="5" fill="url(#sarangTrouserGrad)" />
      <rect x="66" y="122" width="13" height="27" rx="5" fill="url(#sarangTrouserGrad)" />

      {/* Left Arm (raised when cheering) */}
      {isCheering ? (
        <g transform="rotate(-38 33 88)">
          <rect x="21" y="64" width="13" height="32" rx="6.5" fill="url(#sarangCoatGrad)" />
          <circle cx="27.5" cy="61" r="6" fill="url(#sarangSkinGrad)" />
        </g>
      ) : (
        <g>
          <rect x="23" y="83" width="13" height="34" rx="6.5" fill="url(#sarangCoatGrad)" />
          <circle cx="29.5" cy="117" r="5.5" fill="url(#sarangSkinGrad)" />
        </g>
      )}

      {/* Right Arm (pointing/study pen gesture when teasing/tutor) */}
      {isTeasing || mood === 'tutor' ? (
        <g transform="rotate(28 87 88)">
          <rect x="84" y="68" width="13" height="31" rx="6.5" fill="url(#sarangCoatGrad)" />
          <circle cx="90.5" cy="66" r="5.5" fill="url(#sarangSkinGrad)" />
          {/* Sky-blue sapphire fountain pen */}
          <rect
            x="92"
            y="50"
            width="4"
            height="18"
            rx="1.8"
            transform="rotate(14 92 50)"
            fill="url(#sarangPenGrad)"
          />
          <polygon
            points="93,49 95.8,49 94.6,44.5"
            transform="rotate(14 92 50)"
            fill="url(#sarangGoldGrad)"
          />
        </g>
      ) : (
        <g>
          <rect x="84" y="83" width="13" height="34" rx="6.5" fill="url(#sarangCoatGrad)" />
          <circle cx="90.5" cy="117" r="5.5" fill="url(#sarangSkinGrad)" />
        </g>
      )}

      {/* Tailored Double-Breasted Peacoat */}
      <rect x="34" y="79" width="52" height="49" rx="14" fill="url(#sarangCoatGrad)" />
      {/* Coat lapels with edge highlight */}
      <path d="M44 79 L54 96 L43 102 Z" fill="#273549" />
      <path d="M76 79 L66 96 L77 102 Z" fill="#273549" />
      {/* Gold Academic Pin on lapel */}
      <circle cx="71.5" cy="91" r="2.1" fill="url(#sarangGoldGrad)" />
      {/* Brushed Brass Coat Buttons */}
      <circle cx="51" cy="102" r="2.3" fill="#CBD5E1" />
      <circle cx="69" cy="102" r="2.3" fill="#CBD5E1" />
      <circle cx="51" cy="115" r="2.3" fill="#CBD5E1" />
      <circle cx="69" cy="115" r="2.3" fill="#CBD5E1" />

      {/* Cream White Turtleneck Collar */}
      <path d="M47 75 H73 L68 92 L60 95 L52 92 Z" fill="#F8FAFC" />
      <rect
        x="49"
        y="72"
        width="22"
        height="9"
        rx="4"
        fill="#F1F5F9"
        stroke="#CBD5E1"
        strokeWidth="1"
      />

      {/* Ears */}
      <circle cx="34" cy="49" r="5.5" fill="#E6AE86" />
      <circle cx="86" cy="49" r="5.5" fill="#E6AE86" />

      {/* Back Hair Volume */}
      <path
        d="M32 45 C31 20, 44 10, 60 10 C76 10, 89 20, 88 45 C88 53, 84 56, 82 54 L38 54 C36 56, 32 53, 32 45 Z"
        fill="url(#sarangHairGrad)"
      />

      {/* Face with warm studio gradient */}
      <rect x="37" y="25" width="46" height="49" rx="22" fill="url(#sarangSkinGrad)" />

      {/* Warm Cheek Blush */}
      <ellipse cx="45" cy="52" rx="4.5" ry="2.6" fill="#F48B7B" opacity="0.4" />
      <ellipse cx="75" cy="52" rx="4.5" ry="2.6" fill="#F48B7B" opacity="0.4" />

      {/* Wavy Top Hair Bangs */}
      <path
        d="M35 39 C36 22, 47 13, 61 13 C75 13, 85 22, 85 38 C80 30, 72 28, 65 30 C58 32, 50 28, 42 32 C39 34, 37 37, 35 39 Z"
        fill="url(#sarangHairGrad)"
      />
      <path
        d="M44 21 C50 16, 62 15, 72 19"
        stroke="#57534E"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Trimmed Beard & Moustache */}
      <path
        d="M37 51 C37 68, 47 76, 60 76 C73 76, 83 68, 83 51 C81 58, 76 62, 70 62 C66 62, 64 59, 60 59 C56 59, 54 62, 50 62 C44 62, 39 58, 37 51 Z"
        fill="url(#sarangHairGrad)"
      />
      <path
        d="M49 57 C53 54, 58 55, 60 56 C62 55, 67 54, 71 57"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Eyebrows */}
      {isTeasing ? (
        <>
          <path d="M43 38 Q48 36 53 38" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M67 35 Q72 32 77 36" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M43 37 Q48 35 53 37" stroke="#1C1917" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M67 37 Q72 35 77 37" stroke="#1C1917" strokeWidth="2.3" strokeLinecap="round" />
        </>
      )}

      {/* Eyes */}
      {isLaughing ? (
        <>
          <path d="M44 45 Q48.5 41 53 45" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M67 45 Q71.5 41 76 45" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="48.5" cy="44.5" r="3.1" fill="#1C1917" />
          <circle cx="71.5" cy="44.5" r="3.1" fill="#1C1917" />
          <circle cx="49.5" cy="43.5" r="1.05" fill="#FFFFFF" />
          <circle cx="72.5" cy="43.5" r="1.05" fill="#FFFFFF" />
        </>
      )}

      {/* Subtle Nose */}
      <path d="M60 45 L58.5 52 L61.5 52.5" stroke="#D99B72" strokeWidth="1.6" strokeLinecap="round" />

      {/* Mouth Expression */}
      {isTeasing ? (
        <path
          d="M53 62 Q61 64 68 59"
          stroke="#FDE6D8"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ) : isLaughing || isCheering ? (
        <path
          d="M52 60 Q60 68 68 60 Z"
          fill="#FFFFFF"
          stroke="#FDE6D8"
          strokeWidth="1.2"
        />
      ) : (
        <path
          d="M53 61 Q60 65 67 61"
          stroke="#FDE6D8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};
