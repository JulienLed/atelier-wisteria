"use client";

import { useEffect, useRef } from "react";

const BRANCH_IDS = [
  "wist-b1",
  "wist-b2",
  "wist-b3",
  "wist-b4",
  "wist-b5",
  "wist-b6",
  "wist-b7",
] as const;

const BRANCH_THRESHOLDS = [0.13, 0.25, 0.37, 0.48, 0.59, 0.7, 0.82];

/** Decorative scroll-linked wisteria vine running down the left edge of the page. */
export default function WisteriaVine() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const wistMain = root.querySelector<SVGPathElement>("#wist-main");
    if (!wistMain) return;

    const branches = BRANCH_IDS.map((id) => root.querySelector<SVGPathElement>(`#${id}`)).filter(
      (el): el is SVGPathElement => el !== null
    );
    const clusters = root.querySelectorAll<SVGGElement>(".wist-cluster");
    const leaves = root.querySelectorAll<SVGGElement>(".wist-leaf");

    const mainLen = wistMain.getTotalLength();
    wistMain.style.strokeDasharray = String(mainLen);
    wistMain.style.strokeDashoffset = String(mainLen);

    const branchLengths = branches.map((branch) => {
      const length = branch.getTotalLength();
      branch.style.strokeDasharray = String(length);
      branch.style.strokeDashoffset = String(length);
      return length;
    });

    const tick = () => {
      const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
      const p = Math.min(1, window.scrollY / maxScroll);

      wistMain.style.strokeDashoffset = String(mainLen * (1 - p));

      branches.forEach((branch, i) => {
        const lp = Math.max(0, Math.min(1, (p - BRANCH_THRESHOLDS[i]) / 0.06));
        branch.style.strokeDashoffset = String(branchLengths[i] * (1 - lp));
      });

      clusters.forEach((cluster) => {
        const threshold = parseFloat(cluster.dataset.threshold ?? "0");
        cluster.style.opacity = String(Math.max(0, Math.min(1, (p - threshold) / 0.05)));
      });

      leaves.forEach((leaf) => {
        const threshold = parseFloat(leaf.dataset.threshold ?? "0");
        leaf.style.opacity = String(Math.max(0, Math.min(1, (p - threshold) / 0.04)));
      });
    };

    window.addEventListener("scroll", tick, { passive: true });
    tick();
    return () => window.removeEventListener("scroll", tick);
  }, []);

  return (
    <div
      ref={rootRef}
      id="wisteria-dec"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: 72,
        height: "100vh",
        pointerEvents: "none",
        zIndex: 8,
        overflow: "visible",
      }}
    >
      <svg viewBox="0 0 72 900" width="72" height="100%" fill="none" style={{ display: "block", overflow: "visible" }}>
        <path
          id="wist-main"
          d="M 30 0 C 26 75 38 155 27 255 C 17 355 37 440 25 545 C 14 648 34 728 22 825 C 16 875 26 905 23 940"
          stroke="#C0AACB"
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />

        <path id="wist-b1" d="M 29 138 C 40 131 55 128 67 124" stroke="#C4B2D0" strokeWidth="0.9" strokeLinecap="round" fill="none" />
        <path id="wist-b2" d="M 27 245 C 36 239 48 237 58 234" stroke="#C4B2D0" strokeWidth="0.85" strokeLinecap="round" fill="none" />
        <path id="wist-b3" d="M 26 358 C 37 351 52 348 63 344" stroke="#C4B2D0" strokeWidth="0.9" strokeLinecap="round" fill="none" />
        <path id="wist-b4" d="M 26 448 C 33 443 43 441 51 438" stroke="#C4B2D0" strokeWidth="0.8" strokeLinecap="round" fill="none" />
        <path id="wist-b5" d="M 25 562 C 35 555 49 553 60 549" stroke="#C4B2D0" strokeWidth="0.85" strokeLinecap="round" fill="none" />
        <path id="wist-b6" d="M 23 662 C 31 657 42 655 50 652" stroke="#C4B2D0" strokeWidth="0.8" strokeLinecap="round" fill="none" />
        <path id="wist-b7" d="M 22 768 C 32 761 46 759 57 755" stroke="#C4B2D0" strokeWidth="0.85" strokeLinecap="round" fill="none" />

        <g className="wist-leaf" data-threshold="0.04" style={{ opacity: 0, transition: "opacity 0.7s ease" }}>
          <path d="M 28 68 C 35 58 47 56 51 63" stroke="#88B882" strokeWidth="0.7" fill="none" />
          <ellipse cx="38" cy="57" rx="1.8" ry="4.8" fill="#9EB593" opacity="0.46" transform="rotate(-32 38 57)" />
          <ellipse cx="48" cy="60" rx="1.5" ry="4" fill="#9EB593" opacity="0.40" transform="rotate(-12 48 60)" />
        </g>
        <g className="wist-leaf" data-threshold="0.07" style={{ opacity: 0, transition: "opacity 0.7s ease" }}>
          <path d="M 28 102 C 36 92 49 90 53 97" stroke="#88B882" strokeWidth="0.7" fill="none" />
          <ellipse cx="39" cy="91" rx="2" ry="5.2" fill="#9EB593" opacity="0.44" transform="rotate(-30 39 91)" />
          <ellipse cx="50" cy="94" rx="1.6" ry="4.2" fill="#9EB593" opacity="0.38" transform="rotate(-10 50 94)" />
        </g>
        <g className="wist-leaf" data-threshold="0.13" style={{ opacity: 0, transition: "opacity 0.7s ease" }}>
          <path d="M 28 196 C 36 185 51 182 57 190" stroke="#88B882" strokeWidth="0.7" fill="none" />
          <ellipse cx="37" cy="184" rx="2.2" ry="5.8" fill="#9EB593" opacity="0.48" transform="rotate(-34 37 184)" />
          <ellipse cx="46" cy="183" rx="2" ry="5.2" fill="#9EB593" opacity="0.44" transform="rotate(-18 46 183)" />
          <ellipse cx="54" cy="187" rx="1.7" ry="4.5" fill="#9EB593" opacity="0.38" transform="rotate(-4 54 187)" />
        </g>
        <g className="wist-leaf" data-threshold="0.22" style={{ opacity: 0, transition: "opacity 0.7s ease" }}>
          <path d="M 27 304 C 34 294 47 292 52 299" stroke="#88B882" strokeWidth="0.7" fill="none" />
          <ellipse cx="37" cy="293" rx="1.9" ry="5" fill="#9EB593" opacity="0.43" transform="rotate(-30 37 293)" />
          <ellipse cx="49" cy="296" rx="1.6" ry="4.2" fill="#9EB593" opacity="0.37" transform="rotate(-8 49 296)" />
        </g>
        <g className="wist-leaf" data-threshold="0.30" style={{ opacity: 0, transition: "opacity 0.7s ease" }}>
          <path d="M 26 407 C 34 396 48 393 54 401" stroke="#88B882" strokeWidth="0.7" fill="none" />
          <ellipse cx="36" cy="395" rx="2.2" ry="5.8" fill="#9EB593" opacity="0.46" transform="rotate(-36 36 395)" />
          <ellipse cx="45" cy="394" rx="2" ry="5.2" fill="#9EB593" opacity="0.42" transform="rotate(-20 45 394)" />
          <ellipse cx="52" cy="398" rx="1.7" ry="4.3" fill="#9EB593" opacity="0.36" transform="rotate(-5 52 398)" />
        </g>
        <g className="wist-leaf" data-threshold="0.40" style={{ opacity: 0, transition: "opacity 0.7s ease" }}>
          <path d="M 25 512 C 32 502 44 500 49 508" stroke="#88B882" strokeWidth="0.7" fill="none" />
          <ellipse cx="35" cy="501" rx="1.9" ry="5" fill="#9EB593" opacity="0.43" transform="rotate(-30 35 501)" />
          <ellipse cx="46" cy="504" rx="1.5" ry="4" fill="#9EB593" opacity="0.37" transform="rotate(-10 46 504)" />
        </g>
        <g className="wist-leaf" data-threshold="0.49" style={{ opacity: 0, transition: "opacity 0.7s ease" }}>
          <path d="M 24 618 C 31 607 44 605 49 613" stroke="#88B882" strokeWidth="0.7" fill="none" />
          <ellipse cx="34" cy="606" rx="2.1" ry="5.5" fill="#9EB593" opacity="0.45" transform="rotate(-33 34 606)" />
          <ellipse cx="43" cy="605" rx="1.9" ry="5" fill="#9EB593" opacity="0.40" transform="rotate(-16 43 605)" />
          <ellipse cx="47" cy="610" rx="1.5" ry="4" fill="#9EB593" opacity="0.34" transform="rotate(-2 47 610)" />
        </g>
        <g className="wist-leaf" data-threshold="0.58" style={{ opacity: 0, transition: "opacity 0.7s ease" }}>
          <path d="M 23 717 C 30 707 42 705 47 712" stroke="#88B882" strokeWidth="0.7" fill="none" />
          <ellipse cx="33" cy="706" rx="2.2" ry="5.8" fill="#9EB593" opacity="0.46" transform="rotate(-36 33 706)" />
          <ellipse cx="42" cy="705" rx="2" ry="5.2" fill="#9EB593" opacity="0.42" transform="rotate(-18 42 705)" />
          <ellipse cx="45" cy="710" rx="1.6" ry="4.2" fill="#9EB593" opacity="0.35" transform="rotate(-3 45 710)" />
        </g>
        <g className="wist-leaf" data-threshold="0.68" style={{ opacity: 0, transition: "opacity 0.7s ease" }}>
          <path d="M 22 812 C 28 802 40 800 45 807" stroke="#88B882" strokeWidth="0.6" fill="none" />
          <ellipse cx="32" cy="801" rx="1.9" ry="5" fill="#9EB593" opacity="0.40" transform="rotate(-30 32 801)" />
          <ellipse cx="42" cy="804" rx="1.5" ry="4" fill="#9EB593" opacity="0.34" transform="rotate(-8 42 804)" />
        </g>
        <g className="wist-leaf" data-threshold="0.80" style={{ opacity: 0, transition: "opacity 0.7s ease" }}>
          <path d="M 22 868 C 27 859 38 857 43 864" stroke="#88B882" strokeWidth="0.6" fill="none" />
          <ellipse cx="30" cy="858" rx="1.6" ry="4.5" fill="#9EB593" opacity="0.34" transform="rotate(-32 30 858)" />
          <ellipse cx="40" cy="861" rx="1.3" ry="3.8" fill="#9EB593" opacity="0.28" transform="rotate(-10 40 861)" />
        </g>

        <g id="wist-c1" className="wist-cluster" data-threshold="0.14" style={{ opacity: 0, transition: "opacity 0.9s ease" }}>
          <ellipse cx="61" cy="127" rx="2.1" ry="5.8" fill="#CCBBDA" opacity="0.88" transform="rotate(-8 61 127)" />
          <ellipse cx="66" cy="125" rx="2.5" ry="6.5" fill="#BCA8CE" opacity="0.92" />
          <ellipse cx="71" cy="127" rx="2.1" ry="5.8" fill="#D4C4DF" opacity="0.85" transform="rotate(8 71 127)" />
          <ellipse cx="58" cy="136" rx="1.9" ry="5.2" fill="#D4C4DF" opacity="0.78" />
          <ellipse cx="64" cy="135" rx="2.3" ry="6" fill="#CCBBDA" opacity="0.82" />
          <ellipse cx="70" cy="135" rx="2.3" ry="6" fill="#BCA8CE" opacity="0.82" />
          <ellipse cx="76" cy="136" rx="1.9" ry="5.2" fill="#D4C4DF" opacity="0.75" />
          <ellipse cx="60" cy="145" rx="1.9" ry="5" fill="#CCBBDA" opacity="0.70" />
          <ellipse cx="66" cy="144" rx="2.2" ry="5.8" fill="#D4C4DF" opacity="0.72" />
          <ellipse cx="72" cy="145" rx="1.9" ry="5" fill="#BCA8CE" opacity="0.68" />
          <ellipse cx="62" cy="154" rx="1.7" ry="4.5" fill="#D4C4DF" opacity="0.58" />
          <ellipse cx="68" cy="153" rx="2" ry="5.2" fill="#CCBBDA" opacity="0.60" />
          <ellipse cx="64" cy="163" rx="1.5" ry="4" fill="#BCA8CE" opacity="0.44" />
          <ellipse cx="65" cy="171" rx="1.2" ry="3.4" fill="#D4C4DF" opacity="0.26" />
        </g>
        <g id="wist-c2" className="wist-cluster" data-threshold="0.26" style={{ opacity: 0, transition: "opacity 0.9s ease" }}>
          <ellipse cx="52" cy="237" rx="2" ry="5.4" fill="#CCBBDA" opacity="0.86" transform="rotate(-7 52 237)" />
          <ellipse cx="57" cy="235" rx="2.4" ry="6.2" fill="#BCA8CE" opacity="0.90" />
          <ellipse cx="62" cy="237" rx="2" ry="5.4" fill="#D4C4DF" opacity="0.84" transform="rotate(7 62 237)" />
          <ellipse cx="50" cy="246" rx="1.8" ry="5" fill="#D4C4DF" opacity="0.76" />
          <ellipse cx="56" cy="245" rx="2.2" ry="5.8" fill="#CCBBDA" opacity="0.79" />
          <ellipse cx="62" cy="245" rx="2.2" ry="5.8" fill="#BCA8CE" opacity="0.79" />
          <ellipse cx="53" cy="254" rx="1.8" ry="4.8" fill="#CCBBDA" opacity="0.64" />
          <ellipse cx="59" cy="253" rx="2.1" ry="5.5" fill="#D4C4DF" opacity="0.66" />
          <ellipse cx="56" cy="263" rx="1.5" ry="4.2" fill="#BCA8CE" opacity="0.48" />
          <ellipse cx="56" cy="271" rx="1.2" ry="3.6" fill="#D4C4DF" opacity="0.30" />
        </g>
        <g id="wist-c3" className="wist-cluster" data-threshold="0.38" style={{ opacity: 0, transition: "opacity 0.9s ease" }}>
          <ellipse cx="57" cy="347" rx="2.1" ry="5.8" fill="#CCBBDA" opacity="0.88" transform="rotate(-8 57 347)" />
          <ellipse cx="62" cy="345" rx="2.5" ry="6.5" fill="#BCA8CE" opacity="0.92" />
          <ellipse cx="67" cy="347" rx="2.1" ry="5.8" fill="#D4C4DF" opacity="0.85" transform="rotate(8 67 347)" />
          <ellipse cx="55" cy="356" rx="1.9" ry="5.2" fill="#D4C4DF" opacity="0.78" />
          <ellipse cx="61" cy="355" rx="2.3" ry="6" fill="#CCBBDA" opacity="0.82" />
          <ellipse cx="67" cy="355" rx="2.3" ry="6" fill="#BCA8CE" opacity="0.82" />
          <ellipse cx="73" cy="356" rx="1.9" ry="5.2" fill="#D4C4DF" opacity="0.74" />
          <ellipse cx="57" cy="365" rx="1.9" ry="5" fill="#CCBBDA" opacity="0.70" />
          <ellipse cx="63" cy="364" rx="2.2" ry="5.8" fill="#D4C4DF" opacity="0.72" />
          <ellipse cx="69" cy="365" rx="1.9" ry="5" fill="#BCA8CE" opacity="0.68" />
          <ellipse cx="59" cy="374" rx="1.7" ry="4.5" fill="#D4C4DF" opacity="0.56" />
          <ellipse cx="65" cy="373" rx="2" ry="5.2" fill="#CCBBDA" opacity="0.58" />
          <ellipse cx="62" cy="382" rx="1.4" ry="4" fill="#BCA8CE" opacity="0.40" />
          <ellipse cx="62" cy="390" rx="1.1" ry="3.2" fill="#D4C4DF" opacity="0.22" />
        </g>
        <g id="wist-c4" className="wist-cluster" data-threshold="0.49" style={{ opacity: 0, transition: "opacity 0.9s ease" }}>
          <ellipse cx="45" cy="441" rx="1.9" ry="5.2" fill="#CCBBDA" opacity="0.84" transform="rotate(-7 45 441)" />
          <ellipse cx="50" cy="439" rx="2.2" ry="5.8" fill="#BCA8CE" opacity="0.88" />
          <ellipse cx="55" cy="441" rx="1.9" ry="5.2" fill="#D4C4DF" opacity="0.82" transform="rotate(7 55 441)" />
          <ellipse cx="43" cy="450" rx="1.7" ry="4.5" fill="#D4C4DF" opacity="0.72" />
          <ellipse cx="49" cy="449" rx="2" ry="5.4" fill="#CCBBDA" opacity="0.75" />
          <ellipse cx="55" cy="450" rx="1.7" ry="4.5" fill="#BCA8CE" opacity="0.72" />
          <ellipse cx="46" cy="458" rx="1.5" ry="4" fill="#D4C4DF" opacity="0.58" />
          <ellipse cx="51" cy="457" rx="1.8" ry="4.8" fill="#CCBBDA" opacity="0.58" />
          <ellipse cx="49" cy="466" rx="1.3" ry="3.6" fill="#BCA8CE" opacity="0.40" />
          <ellipse cx="49" cy="474" rx="1" ry="3" fill="#D4C4DF" opacity="0.22" />
        </g>
        <g id="wist-c5" className="wist-cluster" data-threshold="0.60" style={{ opacity: 0, transition: "opacity 0.9s ease" }}>
          <ellipse cx="54" cy="552" rx="2.1" ry="5.6" fill="#CCBBDA" opacity="0.87" transform="rotate(-7 54 552)" />
          <ellipse cx="59" cy="550" rx="2.4" ry="6.3" fill="#BCA8CE" opacity="0.91" />
          <ellipse cx="64" cy="552" rx="2.1" ry="5.6" fill="#D4C4DF" opacity="0.85" transform="rotate(7 64 552)" />
          <ellipse cx="52" cy="561" rx="1.9" ry="5.1" fill="#D4C4DF" opacity="0.77" />
          <ellipse cx="58" cy="560" rx="2.2" ry="5.9" fill="#CCBBDA" opacity="0.80" />
          <ellipse cx="64" cy="560" rx="2.2" ry="5.9" fill="#BCA8CE" opacity="0.80" />
          <ellipse cx="70" cy="561" rx="1.9" ry="5.1" fill="#D4C4DF" opacity="0.73" />
          <ellipse cx="55" cy="569" rx="1.8" ry="4.8" fill="#CCBBDA" opacity="0.63" />
          <ellipse cx="61" cy="568" rx="2.1" ry="5.5" fill="#D4C4DF" opacity="0.65" />
          <ellipse cx="58" cy="578" rx="1.5" ry="4" fill="#BCA8CE" opacity="0.46" />
          <ellipse cx="58" cy="586" rx="1.1" ry="3.2" fill="#D4C4DF" opacity="0.28" />
        </g>
        <g id="wist-c6" className="wist-cluster" data-threshold="0.71" style={{ opacity: 0, transition: "opacity 0.9s ease" }}>
          <ellipse cx="44" cy="655" rx="1.9" ry="5.2" fill="#CCBBDA" opacity="0.84" transform="rotate(-6 44 655)" />
          <ellipse cx="49" cy="653" rx="2.2" ry="5.8" fill="#BCA8CE" opacity="0.88" />
          <ellipse cx="54" cy="655" rx="1.9" ry="5.2" fill="#D4C4DF" opacity="0.82" transform="rotate(6 54 655)" />
          <ellipse cx="42" cy="664" rx="1.7" ry="4.5" fill="#D4C4DF" opacity="0.72" />
          <ellipse cx="48" cy="663" rx="2" ry="5.4" fill="#CCBBDA" opacity="0.75" />
          <ellipse cx="54" cy="664" rx="1.7" ry="4.5" fill="#BCA8CE" opacity="0.72" />
          <ellipse cx="45" cy="672" rx="1.5" ry="4" fill="#D4C4DF" opacity="0.58" />
          <ellipse cx="50" cy="671" rx="1.8" ry="4.8" fill="#CCBBDA" opacity="0.58" />
          <ellipse cx="48" cy="680" rx="1.2" ry="3.4" fill="#BCA8CE" opacity="0.38" />
          <ellipse cx="48" cy="688" rx="1" ry="2.8" fill="#D4C4DF" opacity="0.20" />
        </g>
        <g id="wist-c7" className="wist-cluster" data-threshold="0.83" style={{ opacity: 0, transition: "opacity 0.9s ease" }}>
          <ellipse cx="51" cy="758" rx="2.1" ry="5.8" fill="#CCBBDA" opacity="0.88" transform="rotate(-8 51 758)" />
          <ellipse cx="56" cy="756" rx="2.5" ry="6.5" fill="#BCA8CE" opacity="0.92" />
          <ellipse cx="61" cy="758" rx="2.1" ry="5.8" fill="#D4C4DF" opacity="0.85" transform="rotate(8 61 758)" />
          <ellipse cx="49" cy="767" rx="1.9" ry="5.2" fill="#D4C4DF" opacity="0.78" />
          <ellipse cx="55" cy="766" rx="2.3" ry="6" fill="#CCBBDA" opacity="0.82" />
          <ellipse cx="61" cy="766" rx="2.3" ry="6" fill="#BCA8CE" opacity="0.82" />
          <ellipse cx="67" cy="767" rx="1.9" ry="5.2" fill="#D4C4DF" opacity="0.74" />
          <ellipse cx="51" cy="776" rx="1.9" ry="5" fill="#CCBBDA" opacity="0.68" />
          <ellipse cx="57" cy="775" rx="2.2" ry="5.8" fill="#D4C4DF" opacity="0.70" />
          <ellipse cx="63" cy="776" rx="1.9" ry="5" fill="#BCA8CE" opacity="0.68" />
          <ellipse cx="53" cy="785" rx="1.7" ry="4.5" fill="#D4C4DF" opacity="0.54" />
          <ellipse cx="58" cy="784" rx="2" ry="5.2" fill="#CCBBDA" opacity="0.56" />
          <ellipse cx="56" cy="793" rx="1.4" ry="4" fill="#BCA8CE" opacity="0.38" />
          <ellipse cx="56" cy="801" rx="1.1" ry="3" fill="#D4C4DF" opacity="0.20" />
        </g>
      </svg>
    </div>
  );
}
