import { Easing, interpolate, useCurrentFrame } from "remotion";

const rain = [
  { x: 224, y: 460, length: 48 },
  { x: 328, y: 616, length: 34 },
  { x: 434, y: 488, length: 54 },
  { x: 493, y: 716, length: 42 },
  { x: 612, y: 524, length: 38 },
  { x: 796, y: 666, length: 52 },
  { x: 858, y: 496, length: 36 },
  { x: 281, y: 904, length: 44 },
  { x: 746, y: 948, length: 50 },
  { x: 882, y: 834, length: 40 },
];

const dust = [
  { x: 88, y: 610, radius: 2 },
  { x: 981, y: 550, radius: 2.5 },
  { x: 946, y: 914, radius: 1.8 },
  { x: 120, y: 1120, radius: 2.2 },
  { x: 890, y: 1470, radius: 2 },
  { x: 182, y: 1580, radius: 1.7 },
];

const grainMarks = [
  { x: 85, y: 112, width: 250 },
  { x: 700, y: 166, width: 280 },
  { x: 26, y: 223, width: 180 },
  { x: 744, y: 241, width: 210 },
  { x: 212, y: 1487, width: 160 },
  { x: 740, y: 1512, width: 225 },
  { x: 96, y: 1652, width: 200 },
  { x: 550, y: 1763, width: 300 },
];

const Exterior = ({ frame }: { frame: number }) => {
  const lampFlicker =
    0.88 +
    Math.sin(frame * 0.11) * 0.035 +
    Math.sin(frame * 0.037) * 0.025 -
    interpolate(frame, [73, 76, 80], [0, 0.48, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) -
    interpolate(frame, [211, 214, 218], [0, 0.34, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <g clipPath="url(#windowOpening)">
      <rect x="140" y="338" width="800" height="970" fill="url(#nightSky)" />
      <circle cx="298" cy="500" r="2" fill="#d2d9d4" opacity="0.45" />
      <circle cx="423" cy="428" r="1.5" fill="#c6d0ce" opacity="0.38" />
      <circle cx="846" cy="580" r="2" fill="#d6dbd6" opacity="0.35" />
      <circle cx="883" cy="454" r="1.4" fill="#d6dbd6" opacity="0.4" />

      <path
        d="M140 890 Q290 804 438 874 T735 840 T940 868 V1118 H140Z"
        fill="#101819"
      />
      <path
        d="M140 958 Q292 866 440 932 T744 904 T940 934 V1170 H140Z"
        fill="#0b1213"
      />

      <g fill="#080f10">
        <path d="M150 850 Q205 690 274 846 Q320 751 363 887 L363 1065 H150Z" />
        <path d="M794 837 Q838 672 887 839 Q921 758 955 870 L955 1080 H794Z" />
        <path d="M342 886 Q379 780 418 885 L444 1080 H326Z" />
      </g>
      <path
        d="M152 702 Q236 759 306 858 M154 758 Q231 804 326 891 M943 692 Q885 764 824 866 M948 760 Q878 811 797 890"
        fill="none"
        stroke="#10191a"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M174 729 L135 701 M221 784 L237 740 M275 827 L302 789 M915 732 L958 699 M867 794 L852 750 M823 847 L790 814"
        fill="none"
        stroke="#10191a"
        strokeWidth="7"
        strokeLinecap="round"
      />

      <g opacity="0.28">
        <path d="M357 865 L357 821 L421 821 L421 872Z" fill="#6a5944" />
        <path d="M343 823 L389 790 L435 823Z" fill="#4a4235" />
        <rect x="380" y="839" width="14" height="24" fill="#d79c54" opacity="0.65" />
      </g>

      <g transform={`translate(${Math.sin(frame / 47) * 16} ${Math.sin(frame / 62) * 7})`}>
        <path
          d="M140 1000 Q332 956 516 1004 T940 988 V1208 H140Z"
          fill="url(#fieldMist)"
          opacity="0.52"
        />
      </g>

      <path
        d="M720 494 L882 1190 L611 1190Z"
        fill="url(#lampBeam)"
        opacity={lampFlicker * 0.43}
      />
      <ellipse
        cx="721"
        cy="1104"
        rx="155"
        ry="24"
        fill="#d4aa72"
        opacity={lampFlicker * 0.12}
        filter="url(#softGlow)"
      />

      <g opacity="0.84">
        <path d="M722 500 L706 1152" stroke="#111516" strokeWidth="15" />
        <path d="M721 500 L716 1150" stroke="#62605a" strokeWidth="2" opacity="0.38" />
        <path d="M687 501 L753 501 L753 516 L687 516Z" fill="#131819" />
        <path d="M699 489 Q720 474 741 489 L751 504 H687Z" fill="#202322" />
        <path
          d="M696 497 Q720 478 744 497 L741 505 H699Z"
          fill="#f3c680"
          opacity={lampFlicker}
          filter="url(#softGlow)"
        />
        <ellipse
          cx="720"
          cy="502"
          rx="39"
          ry="22"
          fill="#edbd75"
          opacity={lampFlicker * 0.3}
          filter="url(#largeGlow)"
        />
      </g>

      <ellipse cx="620" cy="1188" rx="72" ry="15" fill="#030707" opacity="0.75" />
      <g transform={`translate(${Math.sin(frame / 55) * 2} 0)`}>
        <circle cx="623" cy="864" r="31" fill="#05090a" />
        <path
          d="M596 902 Q610 892 625 897 Q644 895 655 910 L669 976 L661 1068
             L676 1179 Q662 1193 648 1181 L627 1096 L611 1182 Q597 1193 581 1180
             L591 1068 L579 984Z"
          fill="#05090a"
        />
        <path
          d="M597 912 Q575 932 570 979 L558 1042 Q563 1055 572 1047 L597 994
             L610 956 M651 916 Q669 936 671 979 L682 1035 Q679 1048 669 1042
             L649 994 L640 961"
          fill="none"
          stroke="#05090a"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M596 909 Q622 899 649 911"
          fill="none"
          stroke="#84694f"
          strokeWidth="2"
          opacity="0.18"
        />
      </g>

      <path d="M140 1102 Q342 1081 516 1100 T940 1088 V1308 H140Z" fill="#111718" />
      <path d="M140 1158 Q334 1136 516 1155 T940 1144 V1308 H140Z" fill="#0a1011" />
      <path d="M542 1149 Q721 1127 940 1145" stroke="#202a28" strokeWidth="3" opacity="0.42" />

      {rain.map((drop, index) => {
        const y = 390 + ((drop.y - 390 + frame * (7 + (index % 3))) % 910);
        return (
          <path
            key={index}
            d={`M${drop.x} ${y} l-13 ${drop.length}`}
            stroke="#a9b5b2"
            strokeWidth="2"
            opacity="0.13"
          />
        );
      })}
    </g>
  );
};

const Curtains = ({ frame }: { frame: number }) => {
  const sway = Math.sin(frame / 38) * 7;

  return (
    <g>
      <path
        d={`M112 319 Q190 344 275 326 Q252 491 263 666 Q250 865 274 1265
          Q213 1229 190 1272 Q161 1240 112 1264Z`}
        fill="url(#curtainShade)"
      />
      <path
        d={`M141 340 Q178 478 160 694 Q177 955 153 1230 M208 345
          Q224 575 213 787 Q228 1056 210 1246 M250 355 Q${258 + sway} 566
          ${245 + sway} 792 Q${260 + sway} 1058 246 1238`}
        fill="none"
        stroke="#655844"
        strokeWidth="9"
        opacity="0.2"
      />
      <path
        d={`M805 326 Q886 343 966 316 L966 1263 Q914 1233 885 1272
          Q850 1231 808 1262 Q831 1014 817 800 Q828 576 805 326Z`}
        fill="url(#curtainShade)"
      />
      <path
        d={`M839 345 Q${830 - sway} 590 848 790 Q${831 - sway} 1010 846 1235
          M894 342 Q876 556 894 781 Q879 1023 900 1247
          M946 334 Q927 573 945 804 Q926 1039 951 1242`}
        fill="none"
        stroke="#655844"
        strokeWidth="9"
        opacity="0.2"
      />
    </g>
  );
};

export const ProvincialWindowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 299], [1, 1.085], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1080 1920"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="May Nakatayo sa Labas: a slow approach toward a window in a dark provincial house as a silhouette waits beneath a flickering streetlight"
    >
      <defs>
        <linearGradient id="roomWall" x1="0" y1="0" x2="0.12" y2="1">
          <stop offset="0" stopColor="#171815" />
          <stop offset="0.54" stopColor="#211f19" />
          <stop offset="1" stopColor="#151613" />
        </linearGradient>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#18232a" />
          <stop offset="0.52" stopColor="#263237" />
          <stop offset="1" stopColor="#111a1b" />
        </linearGradient>
        <linearGradient id="fieldMist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c1c4b0" stopOpacity="0" />
          <stop offset="0.5" stopColor="#c1c4b0" stopOpacity="0.34" />
          <stop offset="1" stopColor="#b6b9aa" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lampBeam" x1="0.38" y1="0" x2="0.54" y2="1">
          <stop offset="0" stopColor="#f3cc88" stopOpacity="0.68" />
          <stop offset="1" stopColor="#d0a76e" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="curtainShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#171512" />
          <stop offset="0.48" stopColor="#29251d" />
          <stop offset="1" stopColor="#151512" />
        </linearGradient>
        <linearGradient id="woodFrame" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0" stopColor="#211b14" />
          <stop offset="0.5" stopColor="#463828" />
          <stop offset="1" stopColor="#211b14" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#191713" />
          <stop offset="1" stopColor="#090a09" />
        </linearGradient>
        <radialGradient id="warmWallGlow">
          <stop offset="0" stopColor="#705739" stopOpacity="0.24" />
          <stop offset="1" stopColor="#705739" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lampHalo">
          <stop offset="0" stopColor="#f5d69c" stopOpacity="0.6" />
          <stop offset="0.28" stopColor="#edc580" stopOpacity="0.2" />
          <stop offset="1" stopColor="#e9c182" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vignette" cx="50%" cy="47%" r="72%">
          <stop offset="52%" stopColor="#030504" stopOpacity="0" />
          <stop offset="100%" stopColor="#030504" stopOpacity="0.78" />
        </radialGradient>
        <clipPath id="windowOpening">
          <rect x="148" y="349" width="784" height="942" rx="2" />
        </clipPath>
        <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter id="largeGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="34" />
        </filter>
        <filter id="frameShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <g
        transform={`translate(${540 * (1 - zoom)} ${850 * (1 - zoom)}) scale(${zoom})`}
      >
        <rect width="1080" height="1920" fill="#080a09" />
        <rect width="1080" height="1450" fill="url(#roomWall)" />
        <ellipse cx="540" cy="980" rx="680" ry="700" fill="url(#warmWallGlow)" />

        <g
          opacity={interpolate(frame, [0, 18, 30, 94, 116], [0, 0, 0.9, 0.9, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          textAnchor="middle"
          fill="#d2c3a6"
        >
          <text
            x="540"
            y="136"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="39"
            letterSpacing="5"
          >
            May Nakatayo
          </text>
          <text
            x="540"
            y="190"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="39"
            letterSpacing="8"
          >
            sa Labas
          </text>
          <path
            d="M398 218 H682"
            stroke="#b09b75"
            strokeWidth="1"
            opacity="0.55"
          />
        </g>

        <path d="M0 266 L1080 266" stroke="#0a0c0b" strokeWidth="8" opacity="0.35" />
        <path d="M0 279 L1080 279" stroke="#494235" strokeWidth="2" opacity="0.2" />
        {grainMarks.map((mark) => (
          <path
            key={`${mark.x}-${mark.y}`}
            d={`M${mark.x} ${mark.y} h${mark.width}`}
            stroke="#b09b75"
            strokeWidth="2"
            opacity="0.045"
          />
        ))}
        <path
          d="M46 315 L54 1267 M1019 293 L1013 1272 M77 292 L78 1286 M998 292 L1003 1278"
          stroke="#080a09"
          strokeWidth="7"
          opacity="0.34"
        />
        <path
          d="M0 1298 Q290 1280 541 1298 T1080 1290 V1920 H0Z"
          fill="url(#floor)"
        />
        <path d="M0 1318 Q300 1304 540 1319 T1080 1310" stroke="#75634a" strokeWidth="5" opacity="0.34" />
        <path d="M0 1342 Q300 1329 540 1345 T1080 1337" stroke="#080a09" strokeWidth="8" opacity="0.75" />

        <rect
          x="73"
          y="300"
          width="934"
          height="1040"
          fill="#020404"
          opacity="0.45"
          filter="url(#frameShadow)"
        />
        <rect x="93" y="300" width="894" height="1018" fill="url(#woodFrame)" />
        <rect x="109" y="316" width="862" height="986" fill="#0a0e0e" />

        <ellipse cx="720" cy="506" rx="235" ry="236" fill="url(#lampHalo)" opacity="0.8" />
        <Exterior frame={frame} />

        <rect
          x="148"
          y="349"
          width="784"
          height="942"
          fill="none"
          stroke="#070a0a"
          strokeWidth="11"
          opacity="0.9"
        />
        <path d="M540 349 V1291" stroke="#191714" strokeWidth="25" />
        <path d="M540 349 V1291" stroke="#70604a" strokeWidth="4" opacity="0.7" />
        <path d="M148 792 H932" stroke="#191714" strokeWidth="24" />
        <path d="M148 792 H932" stroke="#76634b" strokeWidth="4" opacity="0.65" />
        <path d="M148 1084 H932" stroke="#191714" strokeWidth="20" />
        <path d="M148 1084 H932" stroke="#5d503e" strokeWidth="3" opacity="0.55" />

        <path
          d="M204 450 Q230 604 209 737 M468 401 Q450 576 463 715
             M675 424 Q693 588 678 728 M872 399 Q850 569 868 724
             M310 837 Q329 930 316 1057 M759 838 Q742 951 756 1047"
          fill="none"
          stroke="#b6c1bd"
          strokeWidth="3"
          opacity="0.12"
        />
        <path
          d="M163 600 Q183 623 203 600 M847 917 Q867 936 890 910"
          fill="none"
          stroke="#d3d5ca"
          strokeWidth="2"
          opacity="0.11"
        />

        <Curtains frame={frame} />

        <rect x="78" y="1277" width="924" height="92" fill="url(#woodFrame)" />
        <path d="M78 1278 H1002" stroke="#837052" strokeWidth="5" opacity="0.5" />
        <path d="M93 1300 Q510 1314 987 1297" stroke="#0b0c0b" strokeWidth="8" opacity="0.8" />
        <path d="M112 1350 H968" stroke="#715e43" strokeWidth="3" opacity="0.24" />

        <rect width="1080" height="1920" fill="url(#vignette)" />
        <rect width="1080" height="1920" fill="#111813" opacity="0.08" />

        {dust.map((particle, index) => {
          const drift = Math.sin(frame / 24 + index * 1.7);
          return (
            <circle
              key={`${particle.x}-${particle.y}`}
              cx={particle.x + drift * 12}
              cy={particle.y - ((frame * (0.28 + index * 0.025)) % 110)}
              r={particle.radius}
              fill="#d7c6a5"
              opacity={0.12 + (Math.sin(frame / 20 + index) + 1) * 0.08}
            />
          );
        })}
      </g>
    </svg>
  );
};
