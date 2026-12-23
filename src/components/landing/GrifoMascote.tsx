/**
 * Mascote do Grifo: cabeça, asas e garras de águia, corpo e cauda de leão.
 * Com `dormindo`, fecha os olhos.
 */
export default function GrifoMascote({ dormindo = false, className }: { dormindo?: boolean; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 320 380" aria-hidden="true">
      {/* asa de trás */}
      <path d="M150 226 C118 190 104 130 118 62 C138 78 150 94 158 112 C162 96 168 84 178 74 C196 120 196 180 184 226 Z" fill="#A9711B" />
      {/* cauda de leão com tufo */}
      <path d="M78 338 C30 344 12 306 34 278 C48 260 44 244 34 232" stroke="#D0932A" strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M42 242 C20 240 8 222 14 196 C22 202 26 204 30 204 C30 194 34 186 42 180 C58 204 60 228 42 242 Z" fill="#7E2A4A" />
      {/* perna dianteira de trás */}
      <path d="M206 252 H238 L234 338 H210 Z" fill="#D0932A" />
      <path d="M210 318 H236 L238 344 L262 356 C262 364 252 366 244 362 L236 366 C226 370 218 368 212 362 Z" fill="#C9503A" />
      {/* corpo de leão */}
      <path d="M62 316 C58 262 96 232 138 214 C168 200 226 196 236 232 C244 268 222 316 196 340 C176 362 72 372 62 316 Z" fill="#F0B93A" />
      <path d="M86 350 C116 364 176 360 196 340 C210 327 222 308 230 288 C204 312 172 322 150 322 Z" fill="#D0932A" />
      {/* coxa e pata traseira */}
      <path d="M72 318 C72 276 106 258 134 270 C164 284 164 324 148 346 H170 C184 346 188 366 172 368 H98 C82 366 72 346 72 318 Z" fill="#F7CB5C" />
      <path d="M148 346 C156 332 160 316 156 300" stroke="#D0932A" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M156 358 V367 M169 358 V367" stroke="#A9711B" strokeWidth="4" strokeLinecap="round" />
      {/* perna dianteira com garra de águia */}
      <path d="M176 240 H214 L208 336 H182 Z" fill="#F0B93A" />
      <path d="M178 306 L186 316 L194 306 L202 316 L211 306 L209 342 L238 356 C240 366 228 370 218 364 L210 368 C202 374 194 372 190 366 C180 370 172 366 174 356 L183 342 Z" fill="#F0785F" />
      <path d="M200 352 L210 367 M190 352 V366" stroke="#C9503A" strokeWidth="4" strokeLinecap="round" />
      {/* peito de penas */}
      <path d="M150 158 C146 196 152 220 160 240 L172 232 L180 256 L194 240 L206 262 L218 240 L232 250 C246 222 246 190 238 156 Z" fill="#FFF3DA" />
      <path d="M176 200 L186 212 L196 200 M204 212 L214 224 L224 212" stroke="#EBD5AC" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* asa da frente */}
      <path d="M170 252 C150 276 116 278 94 262 C102 258 108 254 112 248 C86 250 64 236 54 212 C64 212 74 210 80 206 C54 198 36 176 32 148 C44 154 54 156 64 154 C40 136 28 108 32 74 C84 96 138 138 164 184 C178 208 182 234 170 252 Z" fill="#C9821F" />
      <path d="M170 250 C156 262 138 258 128 244 C134 242 138 238 140 234 C122 232 108 220 102 202 C110 204 116 202 120 200 C104 190 94 174 92 154 C124 164 150 180 164 200 C176 218 180 238 170 250 Z" fill="#F7CB5C" />
      {/* orelhas */}
      <path d="M212 60 C212 36 222 18 240 6 C250 28 250 48 242 70 Z" fill="#D0932A" />
      <path d="M150 74 C142 46 146 22 160 2 C184 18 198 38 200 62 Z" fill="#F0B93A" />
      <path d="M162 58 C158 42 160 30 164 22 C176 34 182 46 184 58 Z" fill="#F0785F" />
      {/* cabeça de águia */}
      <path d="M196 46 C240 44 264 74 260 114 C256 156 226 176 192 174 C178 174 166 170 158 164 L142 172 C142 162 142 156 144 150 L124 150 C128 140 132 134 138 128 L118 118 C126 110 134 106 142 104 C146 70 166 48 196 46 Z" fill="#FFF3DA" />
      <path d="M142 172 C142 162 142 156 144 150 L124 150 C128 140 132 134 138 128 C150 150 176 164 216 170 C184 178 168 170 158 164 Z" fill="#EBD5AC" />
      {/* bico em gancho */}
      <path d="M238 84 C274 74 304 90 314 122 C318 140 315 156 305 172 C299 148 280 136 240 134 C228 118 228 98 238 84 Z" fill="#F0785F" />
      <path d="M240 134 C270 135 286 141 296 154 C280 160 260 158 246 150 C240 146 238 140 240 134 Z" fill="#C9503A" />
      <path d="M264 100 q8 -1 12 6" stroke="#7E2A20" strokeWidth="5" strokeLinecap="round" fill="none" />
      {dormindo ? (
        <path d="M188 112 Q203 126 218 112" stroke="#35112E" strokeWidth="7" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <circle cx="205" cy="107" r="15" fill="#35112E" />
          <circle cx="210" cy="101" r="5" fill="#FFF" />
          <path d="M182 82 Q204 76 226 92" stroke="#35112E" strokeWidth="8" strokeLinecap="round" fill="none" />
        </>
      )}
      <circle cx="184" cy="134" r="10" fill="#F0785F" opacity=".4" />
    </svg>
  )
}
