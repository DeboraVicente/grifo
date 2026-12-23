/** Mascote do Grifo: o pássaro do logo em versão ilustrada. Com `dormindo`, fecha os olhos. */
export default function GrifoMascote({ dormindo = false, className }: { dormindo?: boolean; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 380" aria-hidden="true">
      {/* cauda */}
      <path d="M78 262 C44 282 22 312 14 346 C34 342 44 336 52 326 C52 338 50 346 46 356 C72 348 92 326 108 298 Z" fill="#B57F1E" />
      {/* pernas e pés */}
      <g stroke="#F0785F" strokeWidth="11" strokeLinecap="round" fill="none">
        <path d="M134 318 V358 M134 358 H160 M134 358 L118 364" />
        <path d="M176 314 V358 M176 358 H202 M176 358 L160 364" />
      </g>
      {/* corpo */}
      <path d="M62 250 C58 184 112 146 170 160 C226 174 244 226 224 272 C204 318 154 338 112 324 C80 312 64 286 62 250 Z" fill="#FFF3DA" />
      <path d="M224 272 C204 318 154 338 112 324 C94 317 81 305 73 290 C116 312 184 300 230 232 C231 246 229 260 224 272 Z" fill="#EBD5AC" />
      {/* pescoço em S, como no logo */}
      <path d="M176 196 C222 164 150 134 170 78" stroke="#FFF3DA" strokeWidth="46" strokeLinecap="round" fill="none" />
      <path d="M160 186 C186 158 134 128 150 84" stroke="#EBD5AC" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* gola de penas */}
      <g fill="#F0785F">
        {[[134, 186], [152, 200], [174, 207], [196, 203], [214, 190]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="17" />)}
        <path d="M126 178 C150 160 204 160 222 184 L200 204 H150 Z" />
      </g>
      {/* asa */}
      <path d="M70 238 C80 204 122 200 152 222 C172 238 172 264 156 280 C150 272 146 270 140 268 C140 284 132 294 120 300 C116 290 112 286 104 284 C102 296 94 304 84 306 C68 286 64 262 70 238 Z" fill="#E9B23C" />
      <path d="M94 238 C108 230 126 234 138 246 M92 260 C102 254 114 256 122 264" stroke="#B57F1E" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* topete */}
      <path d="M150 38 C138 20 140 10 146 2 C152 12 158 18 164 24 C164 14 170 6 178 2 C180 16 182 26 180 38 Z" fill="#E9B23C" />
      {/* cabeça */}
      <ellipse cx="174" cy="66" rx="44" ry="37" fill="#FFF3DA" />
      <path d="M205 46 C240 36 272 54 268 92 C267 102 262 109 256 112 C255 96 243 88 209 88 C200 74 199 58 205 46 Z" fill="#F0785F" />
      <path d="M209 88 C243 88 255 96 256 112 C250 102 236 99 215 99 C210 96 208 92 209 88 Z" fill="#C9503A" />
      <circle cx="226" cy="60" r="3.5" fill="#7E2A20" />
      {dormindo ? (
        <path d="M168 66 Q180 77 192 66" stroke="#35112E" strokeWidth="6" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <circle cx="181" cy="61" r="13" fill="#35112E" />
          <circle cx="185.5" cy="56" r="4.5" fill="#FFF" />
          <path d="M164 40 Q178 32 192 39" stroke="#35112E" strokeWidth="6" strokeLinecap="round" fill="none" />
        </>
      )}
      <circle cx="160" cy="80" r="9" fill="#F0785F" opacity=".45" />
    </svg>
  )
}
