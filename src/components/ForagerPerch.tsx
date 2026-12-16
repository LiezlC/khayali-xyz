import './forager-perch.css'

export default function ForagerPerch() {
  return (
    <a className="forager-perch" href="/applets/art-mindfulness/farming-sim/dreamscape-forager/index.html?quiet=1">
      <svg viewBox="0 0 116 76" aria-hidden="true">
        <path d="M2 60Q31 53 68 61T114 59M22 57Q15 48 6 49M81 62Q95 57 97 50" stroke="#cf9b67" strokeWidth="1.6" fill="none"/>
        <path fill="#8ec8a8" d="M21 56Q19 42 6 44Q8 54 21 56M90 58Q91 46 104 46Q102 55 90 58"/>
        <g className="forager-hop">
          <path d="M43 48l1 9h-5m15-10 1 11h-5" fill="none" stroke="#ffc27e" strokeWidth="1.6"/>
          <path fill="#1a1629" stroke="#ffcf91" strokeWidth="1.3" d="M12 49l16-10Q37 33 43 23C51 8 70 15 70 30L78 33 69 36C65 55 44 57 31 45L14 54 22 47Z"/>
          <path fill="#68bcbb" d="M26 43Q41 27 54 34Q45 48 26 43"/>
          <path fill="#e3a76b" d="M41 48Q57 44 59 35Q63 38 68 35Q62 54 41 48M70 30L79 33 69 35Z"/>
          <circle cx="61" cy="25" r="2.3" fill="#fff9dd"/>
        </g>
        <circle className="forager-dew" cx="95" cy="23" r="4.5" fill="#dffff5"/>
      </svg>
      <span>Still the mind <span aria-hidden="true">↗</span><small>Dreamscape Forager</small></span>
    </a>
  )
}
