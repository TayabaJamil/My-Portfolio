import { forwardRef } from 'react';

/**
 * Pixar/chibi-proportioned inline SVG character guide with named animated <g id="..."> layers
 * and ref hooks for 60fps requestAnimationFrame breathing, blinking, eye/head cursor follow,
 * viseme mouth morphing, wave-on-load, and speaking gestures.
 */
const SvgCharacter = forwardRef(function SvgCharacter(
  { fullBody = false, refs = {}, pivots = {}, className = '', style },
  ref
) {
  // Upper-body framing (default) shows head to hips cleanly with side clearance for waving hand
  const viewBox = fullBody ? '6 6 348 608' : '6 6 348 406';

  const eyeOffsetY = pivots.eyeOffsetY ?? 0;
  const eyelidOffsetY = pivots.eyelidOffsetY ?? 0;
  const mouthOffsetY = pivots.mouthOffsetY ?? 0;
  const rightShoulderPivot = `${pivots.rightShoulderX ?? 138}px ${pivots.rightShoulderY ?? 234}px`;
  const rightElbowPivot = `${pivots.rightElbowX ?? 112}px ${pivots.rightElbowY ?? 298}px`;
  const rightWristPivot = `${pivots.rightWristX ?? 88}px ${pivots.rightWristY ?? 344}px`;
  const leftShoulderPivot = `${pivots.leftShoulderX ?? 222}px ${pivots.leftShoulderY ?? 234}px`;
  const leftElbowPivot = `${pivots.leftElbowX ?? 248}px ${pivots.leftElbowY ?? 298}px`;
  const leftWristPivot = `${pivots.leftWristX ?? 272}px ${pivots.leftWristY ?? 344}px`;

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      className={className}
      style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        userSelect: 'none',
        ...style,
      }}
      role="img"
      aria-label="Tayaba Jamil illustrated character guide"
    >
      <defs>
        <filter id="softShadow" x="-18%" y="-18%" width="136%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#462675" floodOpacity="0.16" />
        </filter>
        <filter id="plushFoldBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id="blushBlur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4.2" />
        </filter>

        {/* Warm natural Pixar skin gradients */}
        <radialGradient id="skinFaceGrad" cx="46%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FFECE1" />
          <stop offset="52%" stopColor="#FAC7B1" />
          <stop offset="86%" stopColor="#E9A38D" />
          <stop offset="100%" stopColor="#D98B75" />
        </radialGradient>
        <linearGradient id="skinLimbGrad" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFE6D9" />
          <stop offset="58%" stopColor="#F8C2AB" />
          <stop offset="100%" stopColor="#DE9680" />
        </linearGradient>
        <linearGradient id="neckShadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#CE826D" />
          <stop offset="100%" stopColor="#F9C3AD" />
        </linearGradient>
        <radialGradient id="cheekBlush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F17F7B" stopOpacity="0.52" />
          <stop offset="65%" stopColor="#F59B96" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F59B96" stopOpacity="0" />
        </radialGradient>

        {/* Soft face-framing lavender hijab gradients */}
        <radialGradient id="hijabCrownGrad" cx="38%" cy="22%" r="78%">
          <stop offset="0%" stopColor="#E3CFF7" />
          <stop offset="42%" stopColor="#BA96E0" />
          <stop offset="82%" stopColor="#946DC3" />
          <stop offset="100%" stopColor="#734EA3" />
        </radialGradient>
        <linearGradient id="hijabInnerCap" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E0CDF5" />
          <stop offset="100%" stopColor="#B897DE" />
        </linearGradient>
        <radialGradient id="hijabInnerShadow" cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#6D499B" />
          <stop offset="100%" stopColor="#4F3376" />
        </radialGradient>
        <linearGradient id="hijabDrapeGrad" x1="18%" y1="0%" x2="82%" y2="100%">
          <stop offset="0%" stopColor="#CEB0EE" />
          <stop offset="50%" stopColor="#A67FD4" />
          <stop offset="100%" stopColor="#7C56AD" />
        </linearGradient>

        {/* Corduroy ribbed lavender shirt */}
        <linearGradient id="shirtBaseGrad" x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#D3B9F0" />
          <stop offset="50%" stopColor="#AD87D8" />
          <stop offset="100%" stopColor="#845EB3" />
        </linearGradient>
        <linearGradient id="shirtBackHem" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7E59AC" />
          <stop offset="100%" stopColor="#603E8C" />
        </linearGradient>
        <linearGradient id="sleeveGrad" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#CFB4EE" />
          <stop offset="52%" stopColor="#A882D4" />
          <stop offset="100%" stopColor="#7F59AF" />
        </linearGradient>
        <pattern id="corduroyRibs" width="3.6" height="12" patternUnits="userSpaceOnUse">
          <rect width="1.5" height="12" fill="#FFFFFF" fillOpacity="0.1" />
          <rect x="1.8" width="1.3" height="12" fill="#44246E" fillOpacity="0.085" />
        </pattern>

        {/* Glossy brown eyes */}
        <radialGradient id="scleraGrad" cx="50%" cy="62%" r="58%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F6F0F4" />
          <stop offset="100%" stopColor="#DDD0DB" />
        </radialGradient>
        <radialGradient id="irisGrad" cx="44%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#A36136" />
          <stop offset="48%" stopColor="#693317" />
          <stop offset="86%" stopColor="#3B1909" />
          <stop offset="100%" stopColor="#260E04" />
        </radialGradient>

        {/* Clean white wide-leg pants & sneakers */}
        <linearGradient id="whiteTeeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EFEAF6" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E8E1F0" />
        </linearGradient>
        <linearGradient id="pantsLeftGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ECE7F3" />
          <stop offset="30%" stopColor="#FFFFFF" />
          <stop offset="76%" stopColor="#FAF8FD" />
          <stop offset="100%" stopColor="#DFD7EA" />
        </linearGradient>
        <linearGradient id="pantsRightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DFD7EA" />
          <stop offset="24%" stopColor="#FAF8FD" />
          <stop offset="70%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#ECE7F3" />
        </linearGradient>
        <linearGradient id="sneakerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C19EE7" />
          <stop offset="100%" stopColor="#845CB5" />
        </linearGradient>
        <linearGradient id="watchMetal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D7D5DF" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#A5A0B3" />
        </linearGradient>

        <clipPath id="leftEyeClip">
          <ellipse cx="151" cy={117 + eyeOffsetY} rx="18.2" ry="16.4" />
        </clipPath>
        <clipPath id="rightEyeClip">
          <ellipse cx="209" cy={117 + eyeOffsetY} rx="18.2" ry="16.4" />
        </clipPath>
      </defs>

      {fullBody && (
        <ellipse cx="180" cy="596" rx="76" ry="10" fill="#4C1D95" fillOpacity="0.14" />
      )}

      {/* ==================== LEGS (Wide-leg white pants) ==================== */}
      <g id="legs">
        <path d="M144 334 L216 334 L220 351 L140 351 Z" fill="#FFFFFF" stroke="#DED5EA" strokeWidth="0.9" />
        <line x1="180" y1="335" x2="180" y2="375" stroke="#DBD1E7" strokeWidth="1.2" />
        <path
          d="M140 350 C134 405, 121 482, 108 558 C128 566, 159 566, 174 558 C177 492, 178 424, 179 376 L180 350 Z"
          fill="url(#pantsLeftGrad)"
        />
        <path d="M150 364 C146 426, 139 496, 134 556" fill="none" stroke="#E4DDEC" strokeWidth="2.6" strokeLinecap="round" />
        <path
          d="M180 350 L181 376 C182 424, 183 492, 186 558 C201 566, 232 566, 252 558 C239 482, 226 405, 220 350 Z"
          fill="url(#pantsRightGrad)"
        />
        <path d="M210 364 C214 426, 221 496, 226 556" fill="none" stroke="#E4DDEC" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M110 552 Q142 560 173 552" fill="none" stroke="#D8CFE4" strokeWidth="1.8" />
        <path d="M187 552 Q218 560 250 552" fill="none" stroke="#D8CFE4" strokeWidth="1.8" />
      </g>

      {/* ==================== SHOES (Lavender Sneakers) ==================== */}
      <g id="shoes">
        <g id="left-shoe">
          <path d="M119 557 L166 557 C171 569, 172 581, 170 590 L108 590 C107 577, 111 566, 119 557 Z" fill="url(#sneakerGrad)" />
          <path d="M128 564 L147 564 M126 569 L148 569 M124 574 L149 574" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M150 570 L158 585 M156 569 L164 585 M162 568 L169 584" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M107 588 Q139 591 171 588 L171 596 Q139 599 107 596 Z" fill="#FFFFFF" />
          <path d="M107 594 Q139 597 171 594" stroke="#DDD4E9" strokeWidth="1.4" fill="none" />
        </g>
        <g id="right-shoe">
          <path d="M194 557 L241 557 C249 566, 253 577, 252 590 L190 590 C188 581, 189 569, 194 557 Z" fill="url(#sneakerGrad)" />
          <path d="M213 564 L232 564 M212 569 L234 569 M211 574 L236 574" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M191 584 L198 568 M196 585 L204 569 M202 585 L210 570" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M189 588 Q221 591 253 588 L253 596 Q221 599 189 596 Z" fill="#FFFFFF" />
          <path d="M189 594 Q221 597 253 594" stroke="#DDD4E9" strokeWidth="1.4" fill="none" />
        </g>
      </g>

      {/* ==================== UPPER BODY BREATHING WRAPPER ==================== */}
      <g ref={refs.breathGroup} id="upper-body-breath" style={{ transformOrigin: '180px 334px' }}>
        {/* ==================== RIGHT ARM (Viewer-Left — Waves on Load) ==================== */}
        <g
          ref={refs.rightUpperArm}
          id="right-upper-arm"
          style={{ transformOrigin: rightShoulderPivot }}
        >
          <path
            d="M132 232 C116 248, 106 272, 97 297 L125 307 C134 285, 141 264, 147 244 Z"
            fill="url(#sleeveGrad)"
          />
          <path
            d="M132 232 C116 248, 106 272, 97 297 L125 307 C134 285, 141 264, 147 244 Z"
            fill="url(#corduroyRibs)"
          />

          <g
            ref={refs.rightForearm}
            id="right-forearm"
            style={{ transformOrigin: rightElbowPivot }}
          >
            <path
              d="M95 292 C91 299, 88 306, 86 312 L119 324 C122 318, 125 310, 128 304 Z"
              fill="#BA96E2"
              stroke="#8760B6"
              strokeWidth="0.9"
            />
            <path d="M92 300 L124 312" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="1.2" />

            <path
              d="M92 314 C86 325, 81 337, 79 346 L94 351 C100 341, 106 330, 111 320 Z"
              fill="url(#skinLimbGrad)"
            />

            <g
              ref={refs.rightHand}
              id="right-hand"
              style={{ transformOrigin: rightWristPivot }}
            >
              {/* Relaxed open hand in natural resting pose */}
              <path
                d="M79 345 C72 349, 68 357, 70 364 C72 367, 75 366, 77 362 C78 359, 79 357, 80 357 C79 364, 79 370, 82 372 C85 373, 87 370, 88 364 C89 361, 90 361, 91 364 C92 368, 95 367, 96 361 C97 355, 95 348, 92 345 Z"
                fill="url(#skinLimbGrad)"
              />
            </g>
          </g>
        </g>

        {/* ==================== LEFT ARM (Viewer-Right — Watch + Speaking Gestures) ==================== */}
        <g
          ref={refs.leftArm}
          id="left-arm"
          style={{ transformOrigin: leftShoulderPivot }}
        >
          <path
            d="M228 232 C244 248, 254 272, 263 297 L235 307 C226 285, 219 264, 213 244 Z"
            fill="url(#sleeveGrad)"
          />
          <path
            d="M228 232 C244 248, 254 272, 263 297 L235 307 C226 285, 219 264, 213 244 Z"
            fill="url(#corduroyRibs)"
          />

          <g
            ref={refs.leftForearm}
            id="left-forearm"
            style={{ transformOrigin: leftElbowPivot }}
          >
            <path
              d="M265 292 C269 299, 272 306, 274 312 L241 324 C238 318, 235 310, 232 304 Z"
              fill="#BA96E2"
              stroke="#8760B6"
              strokeWidth="0.9"
            />
            <path d="M268 300 L236 312" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="1.2" />

            <path
              d="M268 314 C274 325, 279 337, 281 346 L266 351 C260 341, 254 330, 249 320 Z"
              fill="url(#skinLimbGrad)"
            />

            <g transform="rotate(-24 268 334)">
              <rect x="259" y="330" width="18" height="7.5" rx="3.2" fill="url(#watchMetal)" stroke="#9894A6" strokeWidth="0.7" />
              <ellipse cx="268" cy="333.8" rx="4.6" ry="3.2" fill="#FFFFFF" stroke="#B6B2C4" strokeWidth="0.8" />
            </g>

            <g
              ref={refs.leftHand}
              id="left-hand"
              style={{ transformOrigin: leftWristPivot }}
            >
              <path
                d="M281 345 C289 348, 293 356, 291 364 C289 368, 285 368, 283 364 C282 361, 281 358, 280 358 C280 364, 280 369, 277 371 C274 372, 272 369, 271 364 C270 360, 269 359, 268 361 C267 364, 264 363, 263 358 C262 353, 265 347, 268 345 Z"
                fill="url(#skinLimbGrad)"
              />
            </g>
          </g>
        </g>

        {/* ==================== TORSO / LAVENDER RIBBED SHIRT ==================== */}
        <g id="torso" filter="url(#softShadow)">
          <path
            d="M132 326 C125 362, 125 384, 138 394 C150 400, 165 401, 180 398 C195 401, 210 400, 222 394 C235 384, 235 362, 228 326 Z"
            fill="url(#shirtBackHem)"
          />
          <path d="M167 210 L195 210 L193 336 L167 336 Z" fill="url(#whiteTeeGrad)" />
          <path
            d="M140 218 C132 232, 129 272, 125 332 C122 360, 125 376, 137 385 C151 391, 163 389, 173 381 L173 218 Z"
            fill="url(#shirtBaseGrad)"
          />
          <path
            d="M140 218 C132 232, 129 272, 125 332 C122 360, 125 376, 137 385 C151 391, 163 389, 173 381 L173 218 Z"
            fill="url(#corduroyRibs)"
          />
          <path
            d="M220 218 C228 232, 231 272, 235 332 C238 360, 235 376, 223 385 C209 391, 197 389, 187 381 L187 218 Z"
            fill="url(#shirtBaseGrad)"
          />
          <path
            d="M220 218 C228 232, 231 272, 235 332 C238 360, 235 376, 223 385 C209 391, 197 389, 187 381 L187 218 Z"
            fill="url(#corduroyRibs)"
          />
          <path
            d="M187 218 L197 218 L197 381 L187 381 Z"
            fill="#BA98E3"
            fillOpacity="0.65"
            stroke="#8861B6"
            strokeWidth="0.6"
          />
          {[242, 279, 316, 353].map((by) => (
            <g key={by}>
              <circle cx="192" cy={by + 1} r="2.8" fill="#5D3D88" fillOpacity="0.35" />
              <circle cx="192" cy={by} r="2.7" fill="#FAF6FE" stroke="#C5B0DE" strokeWidth="0.6" />
            </g>
          ))}
          <g>
            <path d="M138 254 L166 254 L166 287 Q152 292 138 287 Z" fill="#A67FD4" stroke="#7B55AA" strokeWidth="0.8" />
            <path d="M137 253 L167 253 L167 262 Q152 267 137 262 Z" fill="#C6A7EA" stroke="#7E58AD" strokeWidth="0.8" />
            <circle cx="152" cy="259" r="2.1" fill="#FAF6FE" stroke="#BE9FDB" strokeWidth="0.5" />
          </g>
          <g>
            <path d="M201 254 L229 254 L229 287 Q215 292 201 287 Z" fill="#A67FD4" stroke="#7B55AA" strokeWidth="0.8" />
            <path d="M200 253 L230 253 L230 262 Q215 267 200 262 Z" fill="#C6A7EA" stroke="#7E58AD" strokeWidth="0.8" />
            <circle cx="215" cy="259" r="2.1" fill="#FAF6FE" stroke="#BE9FDB" strokeWidth="0.5" />
          </g>
        </g>

        {/* ==================== NECK ==================== */}
        <g id="neck">
          <path
            d="M164 176 L196 176 L198 214 C188 221, 172 221, 162 214 Z"
            fill="url(#neckShadowGrad)"
          />
        </g>

        {/* ==================== HEAD & SOFT FACE-FRAMING HIJAB ==================== */}
        <g ref={refs.head} id="head" style={{ transformOrigin: '180px 186px' }}>
          {/* Softer, closer-hugging hijab silhouette (no stiff hood flare) */}
          <g ref={refs.hijab} id="hijab" filter="url(#softShadow)">
            <path
              d="M180 18 C126 18, 108 66, 111 118 C113 154, 130 186, 180 190 C230 186, 247 154, 249 118 C252 66, 234 18, 180 18 Z"
              fill="url(#hijabCrownGrad)"
            />
            {/* Gentle inner wrap contour hugging cheeks closely */}
            <path
              d="M180 44 C138 44, 121 80, 123 122 C125 156, 145 182, 180 184 C215 182, 235 156, 237 122 C239 80, 222 44, 180 44 Z"
              fill="url(#hijabInnerShadow)"
            />
            <path
              d="M135 72 C147 50, 213 50, 225 72 C204 62, 156 62, 135 72 Z"
              fill="url(#hijabInnerCap)"
            />
          </g>

          {/* Subtle parallax container for facial features inside hijab */}
          <g ref={refs.faceGroup} id="face-features">
            {/* Face Skin */}
            <g id="face-skin">
              <path
                d="M131 88 C135 61, 225 61, 229 88 C235 120, 229 151, 212 168 C200 179, 189 183, 180 183 C171 183, 160 179, 148 168 C131 151, 125 120, 131 88 Z"
                fill="url(#skinFaceGrad)"
              />
              <path
                d="M135 76 Q180 62 225 76 Q180 68 135 76 Z"
                fill="#D48B76"
                fillOpacity="0.32"
              />
              <ellipse cx="177" cy="82" rx="26" ry="11" fill="#FFF3EC" fillOpacity="0.2" filter="url(#plushFoldBlur)" />
              <ellipse cx="140" cy="141" rx="17" ry="12" fill="url(#cheekBlush)" filter="url(#blushBlur)" />
              <ellipse cx="220" cy="141" rx="17" ry="12" fill="url(#cheekBlush)" filter="url(#blushBlur)" />
              <ellipse cx="180" cy="175" rx="11" ry="4" fill="#FFEDE3" fillOpacity="0.2" filter="url(#plushFoldBlur)" />
            </g>

            {/* Eyebrows */}
            <g ref={refs.eyebrows} id="eyebrows">
              <path
                d="M135 95 Q151 88 166 94.5"
                fill="none"
                stroke="#5C3019"
                strokeWidth="4.4"
                strokeLinecap="round"
              />
              <path
                d="M194 94.5 Q209 88 225 95"
                fill="none"
                stroke="#5C3019"
                strokeWidth="4.4"
                strokeLinecap="round"
              />
            </g>

            {/* Left Eye */}
            <g id="left-eye" transform={`translate(0, ${eyeOffsetY})`}>
              <g clipPath="url(#leftEyeClip)">
                <ellipse id="left-sclera" cx="151" cy="117" rx="18.2" ry="16.4" fill="url(#scleraGrad)" />
                <path d="M131 107 Q151 99 171 107 L171 98 L131 98 Z" fill="#C4B0C0" fillOpacity="0.4" />
                <g ref={refs.leftIrisGroup} id="left-iris-group">
                  <circle id="left-iris" cx="151" cy="117.5" r="11.8" fill="url(#irisGrad)" />
                  <circle id="left-pupil" cx="151" cy="117.5" r="6.3" fill="#140804" />
                </g>
                <g ref={refs.leftHighlightGroup} id="left-highlight-group">
                  <circle id="left-highlight" cx="146.5" cy="112.2" r="3.4" fill="#FFFFFF" fillOpacity="0.97" />
                  <circle cx="155.5" cy="121.8" r="1.55" fill="#FFFFFF" fillOpacity="0.82" />
                </g>
                <rect
                  ref={refs.leftEyelid}
                  id="left-eyelid"
                  x="131"
                  y={98 + eyelidOffsetY}
                  width="40"
                  height="40"
                  fill="#F6C1AC"
                  style={{ transformOrigin: `151px ${100 + eyelidOffsetY}px`, transform: 'scaleY(0)' }}
                />
              </g>
              <path
                d="M132.5 116.5 C135 101.5, 166 100.5, 169.5 115.5"
                fill="none"
                stroke="#24110A"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path d="M133 113 L128.5 109.2 M134.8 109.2 L131 105.8" stroke="#24110A" strokeWidth="1.9" strokeLinecap="round" />
              <path d="M135 126 Q151 134.5 167.5 125.5" fill="none" stroke="#C98A78" strokeWidth="1.1" strokeOpacity="0.65" />
            </g>

            {/* Right Eye */}
            <g id="right-eye" transform={`translate(0, ${eyeOffsetY})`}>
              <g clipPath="url(#rightEyeClip)">
                <ellipse id="right-sclera" cx="209" cy="117" rx="18.2" ry="16.4" fill="url(#scleraGrad)" />
                <path d="M189 107 Q209 99 229 107 L229 98 L189 98 Z" fill="#C4B0C0" fillOpacity="0.4" />
                <g ref={refs.rightIrisGroup} id="right-iris-group">
                  <circle id="right-iris" cx="209" cy="117.5" r="11.8" fill="url(#irisGrad)" />
                  <circle id="right-pupil" cx="209" cy="117.5" r="6.3" fill="#140804" />
                </g>
                <g ref={refs.rightHighlightGroup} id="right-highlight-group">
                  <circle id="right-highlight" cx="204.5" cy="112.2" r="3.4" fill="#FFFFFF" fillOpacity="0.97" />
                  <circle cx="213.5" cy="121.8" r="1.55" fill="#FFFFFF" fillOpacity="0.82" />
                </g>
                <rect
                  ref={refs.rightEyelid}
                  id="right-eyelid"
                  x="189"
                  y={98 + eyelidOffsetY}
                  width="40"
                  height="40"
                  fill="#F6C1AC"
                  style={{ transformOrigin: `209px ${100 + eyelidOffsetY}px`, transform: 'scaleY(0)' }}
                />
              </g>
              <path
                d="M190.5 115.5 C194 100.5, 225 101.5, 227.5 116.5"
                fill="none"
                stroke="#24110A"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path d="M227 113 L231.5 109.2 M225.2 109.2 L229 105.8" stroke="#24110A" strokeWidth="1.9" strokeLinecap="round" />
              <path d="M192.5 125.5 Q209 134.5 225 126" fill="none" stroke="#C98A78" strokeWidth="1.1" strokeOpacity="0.65" />
            </g>

            {/* Nose */}
            <g id="nose">
              <path d="M175 130 C175 135, 174 138, 173 140" fill="none" stroke="#E59C86" strokeWidth="1.3" strokeOpacity="0.4" strokeLinecap="round" />
              <ellipse cx="180" cy="139.2" rx="6.4" ry="4.0" fill="#FFEBE0" fillOpacity="0.72" />
              <path d="M172.5 140.5 Q180 146 187.5 140.5" fill="none" stroke="#D98B76" strokeWidth="1.7" strokeLinecap="round" />
              <circle cx="175.4" cy="141.6" r="1.2" fill="#C47462" fillOpacity="0.45" />
              <circle cx="184.6" cy="141.6" r="1.2" fill="#C47462" fillOpacity="0.45" />
            </g>

            {/* Dynamic Viseme Mouth (driven via refs in Stage f) */}
            <g ref={refs.mouthGroup} id="mouth" transform={`translate(0, ${mouthOffsetY})`}>
              {/* Inner cavity (visible when speaking / open visemes) */}
              <path
                ref={refs.mouthCavity}
                d="M167 156.5 Q180 156.5 193 156.5 Q180 156.5 167 156.5 Z"
                fill="#471620"
                opacity="0"
              />
              {/* Upper teeth hint */}
              <path
                ref={refs.mouthTeeth}
                d="M170 156.5 Q180 156.5 190 156.5 L188 158 Q180 158 172 158 Z"
                fill="#FFF8F6"
                opacity="0"
              />
              {/* Tongue hint */}
              <ellipse
                ref={refs.mouthTongue}
                cx="180"
                cy="161"
                rx="6.5"
                ry="2.6"
                fill="#DA6E78"
                opacity="0"
              />
              {/* Upper lip */}
              <path
                ref={refs.mouthUpperLip}
                d="M165 156.5 Q173 152.5 180 155 Q187 152.5 195 156.5 Q180 159.4 165 156.5 Z"
                fill="#DF8584"
              />
              {/* Lower lip */}
              <path
                ref={refs.mouthLowerLip}
                d="M167 157.2 Q180 164.8 193 157.2 Q180 160.2 167 157.2 Z"
                fill="#F0A2A0"
              />
              {/* Smile crease */}
              <path
                ref={refs.mouthCrease}
                d="M164.5 156.5 Q180 161.4 195.5 156.5"
                fill="none"
                stroke="#9C4D52"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Soft Face-Framing Hijab Folds & Lighter Chest Drape */}
          <g ref={refs.hijabFront} id="hijab-front">
            {/* Gentle cheek-hugging side wrap (slimmer, softer curve) */}
            <path
              d="M180 18 C130 20, 112 66, 116 126 C119 152, 131 174, 148 184 C134 158, 127 128, 128 92 C131 56, 152 33, 180 31 C208 33, 229 56, 232 92 C233 128, 226 158, 212 184 C229 174, 241 152, 244 126 C248 66, 230 20, 180 18 Z"
              fill="url(#hijabCrownGrad)"
            />
            {/* Soft gentle fold lines */}
            <path
              d="M137 40 C119 64, 117 104, 124 142"
              fill="none"
              stroke="#E7D6FA"
              strokeWidth="2.4"
              strokeOpacity="0.42"
              filter="url(#plushFoldBlur)"
            />
            <path
              d="M223 40 C241 64, 243 104, 236 142"
              fill="none"
              stroke="#6C469D"
              strokeWidth="2.6"
              strokeOpacity="0.34"
              filter="url(#plushFoldBlur)"
            />

            {/* Decorative floral pin */}
            <g transform="translate(237, 92)">
              <circle cx="0" cy="-2.6" r="1.9" fill="#FAF8FE" stroke="#9B86B8" strokeWidth="0.45" />
              <circle cx="2.6" cy="0" r="1.9" fill="#FAF8FE" stroke="#9B86B8" strokeWidth="0.45" />
              <circle cx="0" cy="2.6" r="1.9" fill="#FAF8FE" stroke="#9B86B8" strokeWidth="0.45" />
              <circle cx="-2.6" cy="0" r="1.9" fill="#FAF8FE" stroke="#9B86B8" strokeWidth="0.45" />
              <circle cx="0" cy="0" r="1.4" fill="#D4AF37" />
            </g>

            {/* Lighter, sleeker chest scarf drape matching reference */}
            <g id="hijab-neck-drape">
              <path
                d="M134 176 C126 194, 125 212, 134 221 C154 234, 206 234, 226 221 C235 212, 234 194, 226 176 C206 192, 154 192, 134 176 Z"
                fill="url(#hijabDrapeGrad)"
              />
              <path
                d="M137 187 Q180 205 223 187"
                fill="none"
                stroke="#613D91"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeOpacity="0.34"
                filter="url(#plushFoldBlur)"
              />
              <path
                d="M134 202 Q180 222 226 202"
                fill="none"
                stroke="#613D91"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeOpacity="0.32"
                filter="url(#plushFoldBlur)"
              />
              <path
                d="M135 215 Q180 232 225 215"
                fill="none"
                stroke="#E4D2FA"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeOpacity="0.45"
                filter="url(#plushFoldBlur)"
              />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
});

export default SvgCharacter;
