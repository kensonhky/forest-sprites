import { useId } from 'react';
import { ELEMENT_META } from '../data/spritesData';
import type { ArtArchetype, ElementType, Rarity } from '../types';

interface SpriteArtworkProps {
  archetype: ArtArchetype;
  element: ElementType;
  rarity: Rarity;
  name: string;
  className?: string;
}

const INK = '#24352D';

function ElementBackdrop({
  element,
  primary,
  secondary,
}: {
  element: ElementType;
  primary: string;
  secondary: string;
}) {
  switch (element) {
    case '草木系':
      return (
        <g opacity="0.55">
          <path d="M24 128 C28 96, 52 84, 62 118 C46 122, 34 126, 24 128Z" fill={secondary} />
          <path d="M176 128 C172 92, 146 82, 138 118 C154 122, 166 126, 176 128Z" fill={secondary} />
          <circle cx="42" cy="40" r="3" fill={primary} opacity="0.45" />
          <circle cx="158" cy="46" r="2.5" fill={primary} opacity="0.45" />
          <path d="M36 66 Q44 58 52 66" stroke={primary} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.4" />
        </g>
      );
    case '露水系':
      return (
        <g opacity="0.55">
          <ellipse cx="100" cy="136" rx="64" ry="12" fill={secondary} opacity="0.5" />
          <ellipse cx="100" cy="136" rx="44" ry="7" fill="none" stroke={primary} strokeWidth="1.5" opacity="0.45" />
          <circle cx="38" cy="46" r="5" fill="#FFFFFF" opacity="0.65" />
          <circle cx="160" cy="52" r="3.5" fill="#FFFFFF" opacity="0.6" />
          <circle cx="150" cy="36" r="2" fill={primary} opacity="0.45" />
        </g>
      );
    case '螢火系':
      return (
        <g opacity="0.7">
          <circle cx="40" cy="46" r="4" fill="#FFF7DF" />
          <circle cx="40" cy="46" r="9" fill={secondary} opacity="0.35" />
          <circle cx="160" cy="40" r="3.5" fill="#FFF7DF" />
          <circle cx="160" cy="40" r="8" fill={secondary} opacity="0.35" />
          <circle cx="154" cy="108" r="2.5" fill="#FFF7DF" />
          <circle cx="46" cy="104" r="2.5" fill="#FFF7DF" />
        </g>
      );
    case '雷風系':
      return (
        <g opacity="0.55">
          <path d="M24 54 C46 42, 62 42, 74 52" stroke={primary} strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M128 46 C144 36, 162 38, 176 50" stroke={primary} strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M32 104 C50 96, 62 106, 74 100" stroke={secondary} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <polygon points="158,34 152,48 160,48 155,60 166,44 158,44" fill={primary} opacity="0.5" />
        </g>
      );
    case '岩土系':
      return (
        <g opacity="0.55">
          <path d="M20 134 L46 112 L72 134 Z" fill={secondary} />
          <path d="M132 134 L158 108 L182 134 Z" fill={secondary} />
          <ellipse cx="100" cy="138" rx="68" ry="10" fill={primary} opacity="0.22" />
          <polygon points="44,44 50,38 56,44 50,50" fill={primary} opacity="0.35" />
        </g>
      );
    case '霧影系':
      return (
        <g opacity="0.6">
          <path d="M148 28 A14 14 0 1 0 166 46 A11 11 0 1 1 148 28 Z" fill="#FFFDF6" opacity="0.85" />
          <ellipse cx="52" cy="126" rx="34" ry="10" fill={secondary} opacity="0.45" />
          <ellipse cx="146" cy="122" rx="36" ry="10" fill={secondary} opacity="0.45" />
          <circle cx="42" cy="42" r="2.2" fill="#FFFDF6" />
          <circle cx="62" cy="30" r="1.6" fill="#FFFDF6" />
        </g>
      );
  }
}

function CuteEyes({ cx = 100, cy = 84, spread = 13 }: { cx?: number; cy?: number; spread?: number }) {
  return (
    <g>
      <circle cx={cx - spread} cy={cy} r="3.4" fill={INK} />
      <circle cx={cx + spread} cy={cy} r="3.4" fill={INK} />
      <circle cx={cx - spread + 1.1} cy={cy - 1.1} r="1.15" fill="#FFFFFF" />
      <circle cx={cx + spread + 1.1} cy={cy - 1.1} r="1.15" fill="#FFFFFF" />
      <ellipse cx={cx - spread - 5} cy={cy + 4.5} rx="3.5" ry="2" fill="#E89A8D" opacity="0.55" />
      <ellipse cx={cx + spread + 5} cy={cy + 4.5} rx="3.5" ry="2" fill="#E89A8D" opacity="0.55" />
      <path
        d={`M${cx - 3.2} ${cy + 5.2} Q${cx} ${cy + 8.5} ${cx + 3.2} ${cy + 5.2}`}
        stroke={INK}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

function CreatureIllustration({
  archetype,
  primary,
  secondary,
}: {
  archetype: ArtArchetype;
  primary: string;
  secondary: string;
}) {
  switch (archetype) {
    // ===== 5 RARE LEGENDARIES =====
    case 'stag-legend':
      return (
        <g>
          {/* Golden Antlers */}
          <path d="M84 56 C72 42, 66 30, 56 26 M72 42 C72 32, 78 26, 82 22 M66 35 C58 36, 52 38, 48 44" stroke="#C88B2B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M116 56 C128 42, 134 30, 144 26 M128 42 C128 32, 122 26, 118 22 M134 35 C142 36, 148 38, 152 44" stroke="#C88B2B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Blossom leaves on antlers */}
          <ellipse cx="56" cy="24" rx="5" ry="3" transform="rotate(-24 56 24)" fill="#78B886" />
          <ellipse cx="144" cy="24" rx="5" ry="3" transform="rotate(24 144 24)" fill="#78B886" />
          <circle cx="100" cy="30" r="5" fill="#F4C96B" />
          {/* Body */}
          <ellipse cx="100" cy="112" rx="34" ry="22" fill="#F4EFE2" stroke={INK} strokeWidth="2.4" />
          <path d="M78 104 C90 96, 110 96, 122 104 C118 118, 82 118, 78 104Z" fill={primary} opacity="0.85" />
          {/* Head */}
          <ellipse cx="100" cy="74" rx="22" ry="20" fill="#FAF6EB" stroke={INK} strokeWidth="2.4" />
          {/* Ears */}
          <ellipse cx="75" cy="64" rx="9" ry="4.5" transform="rotate(-22 75 64)" fill="#FAF6EB" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="125" cy="64" rx="9" ry="4.5" transform="rotate(22 125 64)" fill="#FAF6EB" stroke={INK} strokeWidth="2.2" />
          {/* Forehead gem */}
          <polygon points="100,59 104,65 100,71 96,65" fill="#D49A3A" />
          <CuteEyes cx={100} cy={77} spread={10} />
        </g>
      );

    case 'tortoise-legend':
      return (
        <g>
          {/* Starry Dome Shell */}
          <path d="M46 112 C46 66, 154 66, 154 112 Z" fill={primary} stroke={INK} strokeWidth="2.5" />
          <path d="M58 112 C62 80, 138 80, 142 112" fill="none" stroke="#F4D27B" strokeWidth="2.2" strokeDasharray="5 4" />
          <polygon points="100,72 103,80 111,80 105,85 107,93 100,88 93,93 95,85 89,80 97,80" fill="#FCE29C" />
          {/* Feet & Belly */}
          <rect x="44" y="110" width="112" height="14" rx="7" fill="#E8DFC8" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="66" cy="127" rx="11" ry="7" fill={secondary} stroke={INK} strokeWidth="2.2" />
          <ellipse cx="134" cy="127" rx="11" ry="7" fill={secondary} stroke={INK} strokeWidth="2.2" />
          {/* Wise Head */}
          <circle cx="100" cy="100" r="19" fill="#E6F4FC" stroke={INK} strokeWidth="2.4" />
          <CuteEyes cx={100} cy={100} spread={8} />
          {/* Floating water halo */}
          <ellipse cx="100" cy="54" rx="22" ry="5" fill="none" stroke="#8BC5EA" strokeWidth="2.4" />
        </g>
      );

    case 'phoenix-legend':
      return (
        <g>
          {/* Radiant Wings */}
          <path d="M98 92 C66 64, 34 62, 28 84 C44 92, 60 104, 86 106 Z" fill="#F2B44E" stroke={INK} strokeWidth="2.3" />
          <path d="M102 92 C134 64, 166 62, 172 84 C156 92, 140 104, 114 106 Z" fill="#F2B44E" stroke={INK} strokeWidth="2.3" />
          <path d="M40 84 C54 84, 68 92, 82 98" stroke="#FFF4D1" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M160 84 C146 84, 132 92, 118 98" stroke="#FFF4D1" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Crest */}
          <path d="M100 48 C94 34, 86 30, 82 36 C90 42, 94 48, 100 54 C106 48, 110 42, 118 36 C114 30, 106 34, 100 48Z" fill="#D47422" stroke={INK} strokeWidth="1.8" />
          {/* Body */}
          <ellipse cx="100" cy="96" rx="24" ry="28" fill="#FFF5DC" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="100" cy="106" rx="15" ry="15" fill="#F9D584" />
          {/* Beak & Eyes */}
          <polygon points="100,84 105,90 100,94 95,90" fill="#D4822A" stroke={INK} strokeWidth="1.6" />
          <circle cx="90" cy="80" r="3.2" fill={INK} />
          <circle cx="110" cy="80" r="3.2" fill={INK} />
          <circle cx="91" cy="79" r="1.1" fill="#FFFFFF" />
          <circle cx="111" cy="79" r="1.1" fill="#FFFFFF" />
        </g>
      );

    case 'thunder-legend':
      return (
        <g>
          {/* Electric Cloud Cape */}
          <path d="M52 114 C40 94, 54 78, 72 82 C78 66, 122 66, 128 82 C146 78, 160 94, 148 114 Z" fill="#FAF6DE" stroke={INK} strokeWidth="2.3" />
          {/* Twin Lightning Horns */}
          <polygon points="82,66 68,38 84,48 80,28 94,58" fill="#E6C33A" stroke={INK} strokeWidth="2" />
          <polygon points="118,66 132,38 116,48 120,28 106,58" fill="#E6C33A" stroke={INK} strokeWidth="2" />
          {/* Core Spirit */}
          <ellipse cx="100" cy="88" rx="26" ry="24" fill="#FFFBE8" stroke={INK} strokeWidth="2.4" />
          <polygon points="100,104 106,114 98,114 102,126 92,112 99,112" fill="#D49A3A" />
          <CuteEyes cx={100} cy={87} spread={11} />
        </g>
      );

    case 'fox-legend':
      return (
        <g>
          {/* Three Misty Tails */}
          <path d="M74 118 C42 116, 32 88, 52 74 C60 88, 66 96, 80 106 Z" fill={secondary} stroke={INK} strokeWidth="2.2" />
          <path d="M126 118 C158 116, 168 88, 148 74 C140 88, 134 96, 120 106 Z" fill={secondary} stroke={INK} strokeWidth="2.2" />
          {/* Body */}
          <ellipse cx="100" cy="112" rx="24" ry="18" fill="#F8F5FD" stroke={INK} strokeWidth="2.3" />
          {/* Large Fox Ears */}
          <polygon points="74,72 64,34 94,58" fill="#F8F5FD" stroke={INK} strokeWidth="2.4" />
          <polygon points="75,65 70,44 88,58" fill={secondary} />
          <polygon points="126,72 136,34 106,58" fill="#F8F5FD" stroke={INK} strokeWidth="2.4" />
          <polygon points="125,65 130,44 112,58" fill={secondary} />
          {/* Head */}
          <ellipse cx="100" cy="80" rx="25" ry="21" fill="#FDFBFF" stroke={INK} strokeWidth="2.4" />
          {/* Crescent Mark */}
          <path d="M98 63 A5 5 0 1 0 104 69 A4 4 0 1 1 98 63 Z" fill="#D49A3A" />
          <CuteEyes cx={100} cy={83} spread={11} />
        </g>
      );

    // ===== MAGIC & NORMAL ARCHETYPES =====
    case 'sprout':
      return (
        <g>
          <path d="M100 62 C96 42, 78 34, 70 46 C78 58, 92 60, 100 62Z" fill={primary} stroke={INK} strokeWidth="2.2" />
          <path d="M100 62 C104 40, 124 34, 130 46 C122 58, 108 60, 100 62Z" fill={secondary} stroke={INK} strokeWidth="2.2" />
          <ellipse cx="100" cy="96" rx="34" ry="30" fill="#F3F7EE" stroke={INK} strokeWidth="2.4" />
          <path d="M72 108 Q100 122 128 108" fill="none" stroke={secondary} strokeWidth="5" strokeLinecap="round" opacity="0.6" />
          <CuteEyes cx={100} cy={94} spread={13} />
        </g>
      );

    case 'mossling':
      return (
        <g>
          <path d="M56 108 C54 70, 74 56, 100 58 C126 56, 146 70, 144 108 C144 124, 56 124, 56 108Z" fill={primary} stroke={INK} strokeWidth="2.4" />
          <circle cx="74" cy="66" r="10" fill={secondary} stroke={INK} strokeWidth="2" />
          <circle cx="122" cy="64" r="8" fill={secondary} stroke={INK} strokeWidth="2" />
          <ellipse cx="100" cy="96" rx="26" ry="20" fill="#EAF4EC" />
          <CuteEyes cx={100} cy={95} spread={11} />
        </g>
      );

    case 'acorn':
      return (
        <g>
          <ellipse cx="100" cy="100" rx="30" ry="28" fill="#E8CEAA" stroke={INK} strokeWidth="2.4" />
          <path d="M64 84 C66 56, 134 56, 136 84 Z" fill="#7D5A3B" stroke={INK} strokeWidth="2.4" />
          <path d="M100 58 L100 44" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <path d="M76 74 L86 80 M94 72 L104 80 M112 74 L122 80" stroke="#A67E58" strokeWidth="2" strokeLinecap="round" />
          <CuteEyes cx={100} cy={102} spread={12} />
        </g>
      );

    case 'petal':
      return (
        <g>
          <circle cx="100" cy="56" r="16" fill={secondary} stroke={INK} strokeWidth="2.2" />
          <circle cx="72" cy="76" r="16" fill={secondary} stroke={INK} strokeWidth="2.2" />
          <circle cx="128" cy="76" r="16" fill={secondary} stroke={INK} strokeWidth="2.2" />
          <circle cx="80" cy="110" r="16" fill={secondary} stroke={INK} strokeWidth="2.2" />
          <circle cx="120" cy="110" r="16" fill={secondary} stroke={INK} strokeWidth="2.2" />
          <circle cx="100" cy="88" r="24" fill="#FFFDF5" stroke={INK} strokeWidth="2.4" />
          <CuteEyes cx={100} cy={88} spread={10} />
        </g>
      );

    case 'droplet':
      return (
        <g>
          <path d="M100 38 C126 70, 138 92, 134 110 C130 126, 70 126, 66 110 C62 92, 74 70, 100 38Z" fill={secondary} stroke={INK} strokeWidth="2.4" />
          <ellipse cx="86" cy="76" rx="6" ry="12" transform="rotate(-18 86 76)" fill="#FFFFFF" opacity="0.65" />
          <CuteEyes cx={100} cy={98} spread={12} />
        </g>
      );

    case 'otter':
      return (
        <g>
          <circle cx="74" cy="64" r="9" fill={primary} stroke={INK} strokeWidth="2.2" />
          <circle cx="126" cy="64" r="9" fill={primary} stroke={INK} strokeWidth="2.2" />
          <ellipse cx="100" cy="96" rx="34" ry="30" fill={secondary} stroke={INK} strokeWidth="2.4" />
          <ellipse cx="100" cy="108" rx="22" ry="16" fill="#F6FAFD" />
          <ellipse cx="100" cy="94" rx="5" ry="3.5" fill={INK} />
          <CuteEyes cx={100} cy={86} spread={13} />
        </g>
      );

    case 'lotus':
      return (
        <g>
          <ellipse cx="100" cy="116" rx="46" ry="14" fill="#5D9B74" stroke={INK} strokeWidth="2.2" />
          <path d="M74 110 C66 78, 86 64, 100 84 C114 64, 134 78, 126 110 Z" fill="#EAF6FD" stroke={INK} strokeWidth="2.3" />
          <circle cx="100" cy="84" r="22" fill="#FFFFFF" stroke={INK} strokeWidth="2.3" />
          <CuteEyes cx={100} cy={84} spread={9} />
        </g>
      );

    case 'lantern':
      return (
        <g>
          <circle cx="100" cy="92" r="40" fill={secondary} opacity="0.28" />
          <ellipse cx="100" cy="92" rx="28" ry="32" fill="#FFF3C8" stroke={INK} strokeWidth="2.4" />
          <rect x="86" y="54" width="28" height="10" rx="5" fill={primary} stroke={INK} strokeWidth="2.2" />
          <path d="M92 54 C92 42, 108 42, 108 54" fill="none" stroke={INK} strokeWidth="2.2" />
          <CuteEyes cx={100} cy={92} spread={11} />
        </g>
      );

    case 'moth':
      return (
        <g>
          <ellipse cx="64" cy="86" rx="26" ry="18" transform="rotate(-18 64 86)" fill={secondary} stroke={INK} strokeWidth="2.3" />
          <ellipse cx="136" cy="86" rx="26" ry="18" transform="rotate(18 136 86)" fill={secondary} stroke={INK} strokeWidth="2.3" />
          <circle cx="58" cy="84" r="6" fill="#FFF8E2" />
          <circle cx="142" cy="84" r="6" fill="#FFF8E2" />
          <ellipse cx="100" cy="92" rx="18" ry="26" fill="#FFF7E6" stroke={INK} strokeWidth="2.4" />
          <path d="M92 66 Q84 52 76 54 M108 66 Q116 52 124 54" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <CuteEyes cx={100} cy={88} spread={8} />
        </g>
      );

    case 'ember':
      return (
        <g>
          <path d="M100 40 C124 62, 138 82, 132 108 C126 126, 74 126, 68 108 C62 82, 76 62, 100 40Z" fill={primary} stroke={INK} strokeWidth="2.4" />
          <path d="M100 62 C116 78, 122 92, 118 110 C114 120, 86 120, 82 110 C78 92, 84 78, 100 62Z" fill="#FDE1A3" />
          <CuteEyes cx={100} cy={96} spread={11} />
        </g>
      );

    case 'breeze':
      return (
        <g>
          <path d="M58 92 C40 76, 46 62, 74 74" fill={secondary} stroke={INK} strokeWidth="2.2" />
          <path d="M142 92 C160 76, 154 62, 126 74" fill={secondary} stroke={INK} strokeWidth="2.2" />
          <ellipse cx="100" cy="92" rx="28" ry="26" fill="#FBF9EB" stroke={INK} strokeWidth="2.4" />
          <polygon points="100,90 105,96 100,100 95,96" fill="#D49A3A" stroke={INK} strokeWidth="1.5" />
          <circle cx="88" cy="86" r="3.2" fill={INK} />
          <circle cx="112" cy="86" r="3.2" fill={INK} />
        </g>
      );

    case 'owl':
      return (
        <g>
          <polygon points="74,66 68,48 88,58" fill={primary} stroke={INK} strokeWidth="2.2" />
          <polygon points="126,66 132,48 112,58" fill={primary} stroke={INK} strokeWidth="2.2" />
          <ellipse cx="100" cy="92" rx="30" ry="32" fill={secondary} stroke={INK} strokeWidth="2.4" />
          <ellipse cx="100" cy="102" rx="20" ry="18" fill="#FAF8F0" />
          <circle cx="88" cy="80" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <circle cx="112" cy="80" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <circle cx="88" cy="80" r="3.5" fill={INK} />
          <circle cx="112" cy="80" r="3.5" fill={INK} />
          <polygon points="100,84 104,90 100,94 96,90" fill="#D49A3A" />
        </g>
      );

    case 'spark':
      return (
        <g>
          <circle cx="72" cy="94" r="22" fill="#FFFDF4" stroke={INK} strokeWidth="2.3" />
          <circle cx="128" cy="94" r="22" fill="#FFFDF4" stroke={INK} strokeWidth="2.3" />
          <circle cx="100" cy="80" r="28" fill="#FFFDF4" stroke={INK} strokeWidth="2.4" />
          <polygon points="100,44 94,58 102,58 97,70 109,54 101,54" fill={primary} />
          <CuteEyes cx={100} cy={88} spread={12} />
        </g>
      );

    case 'pebble':
      return (
        <g>
          <path d="M58 110 C54 78, 72 60, 102 62 C132 64, 148 80, 142 110 C138 124, 62 124, 58 110Z" fill={secondary} stroke={INK} strokeWidth="2.4" />
          <path d="M70 74 Q84 68 96 74" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.5" fill="none" />
          <CuteEyes cx={100} cy={94} spread={13} />
        </g>
      );

    case 'turtle':
      return (
        <g>
          <path d="M56 108 C58 68, 142 68, 144 108 Z" fill={primary} stroke={INK} strokeWidth="2.4" />
          <rect x="52" y="106" width="96" height="12" rx="6" fill="#E6D8C3" stroke={INK} strokeWidth="2.2" />
          <circle cx="100" cy="98" r="17" fill="#DCE8D5" stroke={INK} strokeWidth="2.3" />
          <CuteEyes cx={100} cy={98} spread={7.5} />
        </g>
      );

    case 'crystal':
      return (
        <g>
          <polygon points="100,42 128,74 120,120 80,120 72,74" fill={secondary} stroke={INK} strokeWidth="2.4" />
          <polygon points="100,42 114,76 100,120 86,76" fill="#FFF7E4" opacity="0.45" />
          <CuteEyes cx={100} cy={92} spread={11} />
        </g>
      );

    case 'wisp':
      return (
        <g>
          <path d="M100 46 C126 48, 138 72, 134 102 C132 118, 120 124, 110 116 C102 126, 94 126, 86 116 C76 124, 66 116, 66 100 C64 72, 74 48, 100 46Z" fill="#F1EEF9" stroke={INK} strokeWidth="2.4" />
          <CuteEyes cx={100} cy={86} spread={11} />
        </g>
      );

    case 'cat':
      return (
        <g>
          <polygon points="74,76 68,46 92,64" fill={secondary} stroke={INK} strokeWidth="2.3" />
          <polygon points="126,76 132,46 108,64" fill={secondary} stroke={INK} strokeWidth="2.3" />
          <ellipse cx="100" cy="94" rx="30" ry="26" fill="#EDEAF6" stroke={INK} strokeWidth="2.4" />
          <path d="M62 92 L74 94 M62 100 L74 99 M138 92 L126 94 M138 100 L126 99" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <CuteEyes cx={100} cy={92} spread={12} />
        </g>
      );

    case 'cloak':
    default:
      return (
        <g>
          <path d="M100 46 C124 58, 138 92, 140 120 L60 120 C62 92, 76 58, 100 46Z" fill={primary} stroke={INK} strokeWidth="2.4" />
          <circle cx="100" cy="84" r="20" fill="#2F3B36" />
          <circle cx="92" cy="84" r="3.4" fill="#F8E192" />
          <circle cx="108" cy="84" r="3.4" fill="#F8E192" />
        </g>
      );
  }
}

export function SpriteArtwork({
  archetype,
  element,
  rarity,
  name,
  className = '',
}: SpriteArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const palette = ELEMENT_META[element];
  const isRare = rarity === 'rare';
  const isMagic = rarity === 'magic';

  return (
    <svg
      viewBox="0 0 200 156"
      role="img"
      aria-label={`${name}插畫`}
      className={`w-full h-full select-none ${className}`}
    >
      <defs>
        <radialGradient id={`bg-${uid}`} cx="50%" cy="46%" r="62%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="68%" stopColor={palette.glow} />
          <stop offset="100%" stopColor={palette.secondary} stopOpacity="0.45" />
        </radialGradient>
        {isRare && (
          <radialGradient id={`gold-${uid}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFF6D1" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#E6B65C" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#D49A3A" stopOpacity="0" />
          </radialGradient>
        )}
      </defs>

      {/* Storybook Frame Backdrop */}
      <rect x="0" y="0" width="200" height="156" rx="12" fill={`url(#bg-${uid})`} />

      {/* Subtle Crest Ring */}
      <circle
        cx="100"
        cy="82"
        r={isRare ? 58 : 52}
        fill="none"
        stroke={isRare ? '#D49A3A' : isMagic ? '#3B82B6' : palette.primary}
        strokeWidth={isRare ? 1.8 : 1.2}
        strokeDasharray={isRare ? '6 4' : '3 5'}
        opacity={isRare ? 0.65 : 0.35}
      />

      {isRare && <circle cx="100" cy="82" r="64" fill={`url(#gold-${uid})`} />}

      {/* Elemental Motifs */}
      <ElementBackdrop
        element={element}
        primary={palette.primary}
        secondary={palette.secondary}
      />

      {/* Soft Ground Shadow */}
      <ellipse cx="100" cy="132" rx="38" ry="7" fill="#1F2924" opacity="0.1" />

      {/* Creature */}
      <CreatureIllustration
        archetype={archetype}
        primary={palette.primary}
        secondary={palette.secondary}
      />

      {/* Rare Corner Stars */}
      {isRare && (
        <g fill="#D49A3A">
          <path d="M18 14 L20 19 L25 21 L20 23 L18 28 L16 23 L11 21 L16 19 Z" />
          <path d="M182 14 L184 19 L189 21 L184 23 L182 28 L180 23 L175 21 L180 19 Z" />
        </g>
      )}
    </svg>
  );
}
