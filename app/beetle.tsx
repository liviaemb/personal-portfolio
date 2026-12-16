export function Beetle() {
  return (
    <svg viewBox="0 0 520 500" aria-hidden="true" className="w-full fill-ink">
      <circle cx="193" cy="263" r="186" className="fill-lavender" />
      <path d="M290 48H490V248Z" className="fill-lime" />
      <path
        d="M435 365h24v27h27v24h-27v27h-24v-27h-27v-24h27Z"
        className="fill-wine"
      />
      <g transform="rotate(30 260 250)">
        {/* Jointed legs and antennae */}
        <g fill="none" className="stroke-ink" strokeWidth="19">
          <path d="M208 183H110L75 110M315 180H394L421 108M162 240L84 213L36 263M355 252L439 218L490 268M166 321L100 364V431M357 322L419 374V449" />
          <path d="M237 104L204 46H162M279 104L316 39H369" strokeWidth="10" />
        </g>
        <circle cx="161" cy="46" r="16" />
        <circle cx="369" cy="39" r="16" />
        <path d="M199 140a61 61 0 0 1 122 0Z" />
        <circle cx="231" cy="112" r="10" className="fill-cream" />
        <circle cx="289" cy="112" r="10" className="fill-lime" />
        <path
          d="M145 205Q165 137 211 137H309Q355 137 375 205Z"
          className="fill-wine"
        />
        <path d="M219 137H301L260 178Z" className="fill-lime" />
        {/* Split shell */}
        <path d="M141 211H256V458C128 443 90 318 141 211Z" />
        <path d="M264 211H379C430 318 392 443 264 458Z" className="fill-wine" />
        <path
          d="M264 211H379C395 246 400 279 397 312H264Z"
          className="fill-lime"
        />
        <path d="M264 312V211A101 101 0 0 1 365 312Z" />
        <circle cx="188" cy="282" r="48" className="fill-lime" />
        <path d="M188 234A48 48 0 0 0 188 330Z" className="fill-cream" />
        <circle cx="209" cy="382" r="23" className="fill-lavender" />
        <path d="M264 328H344L264 408Z" className="fill-lavender" />
        <path d="M264 328H302L264 366Z" className="fill-cream" />
      </g>
    </svg>
  );
}
