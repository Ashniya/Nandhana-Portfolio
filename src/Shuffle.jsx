import React, { useRef, useEffect, useState, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

const Shuffle = ({
  text,
  className = '',
  style = {},
  shuffleDirection = 'right',
  duration = 0.35,
  ease = 'power3.out',
  threshold = 0.1,
  shuffleTimes = 1,
  stagger = 0.03,
  triggerOnce = true
}) => {
  const ref = useRef(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const splitRef = useRef(null);
  const wrappersRef = useRef([]);
  const tlRef = useRef(null);

  useEffect(() => {
    if ('fonts' in document) {
      if (document.fonts.status === 'loaded') setFontsLoaded(true);
      else document.fonts.ready.then(() => setFontsLoaded(true));
    } else setFontsLoaded(true);
  }, []);

  useGSAP(
    () => {
      if (!ref.current || !text || !fontsLoaded) return;

      const el = ref.current;
      const start = `top ${(1 - threshold) * 100}%`;

      const teardown = () => {
        if (tlRef.current) {
          tlRef.current.kill();
          tlRef.current = null;
        }
        if (wrappersRef.current.length) {
          wrappersRef.current.forEach(wrap => {
            const inner = wrap.firstElementChild;
            const orig = inner?.querySelector('[data-orig="1"]');
            if (orig && wrap.parentNode) wrap.parentNode.replaceChild(orig, wrap);
          });
          wrappersRef.current = [];
        }
        try {
          splitRef.current?.revert();
        } catch {}
        splitRef.current = null;
      };

      const build = () => {
        teardown();
        splitRef.current = new GSAPSplitText(el, {
          type: 'chars',
          charsClass: 'shuffle-char'
        });

        const chars = splitRef.current.chars || [];
        wrappersRef.current = [];
        const rolls = Math.max(1, Math.floor(shuffleTimes));

        chars.forEach(ch => {
          const parent = ch.parentElement;
          if (!parent) return;
          const w = ch.getBoundingClientRect().width;
          if (!w) return;

          const wrap = document.createElement('span');
          wrap.className = 'inline-block overflow-hidden';
          wrap.style.width = w + 'px';
          wrap.style.verticalAlign = 'bottom';

          const inner = document.createElement('span');
          inner.className = 'inline-block will-change-transform whitespace-nowrap';

          parent.insertBefore(wrap, ch);
          wrap.appendChild(inner);

          const firstOrig = ch.cloneNode(true);
          firstOrig.className = 'inline-block';
          firstOrig.style.width = w + 'px';

          ch.setAttribute('data-orig', '1');
          ch.className = 'inline-block';
          ch.style.width = w + 'px';

          inner.appendChild(firstOrig);
          for (let k = 0; k < rolls; k++) {
            const c = ch.cloneNode(true);
            c.className = 'inline-block';
            c.style.width = w + 'px';
            inner.appendChild(c);
          }
          inner.appendChild(ch);

          const steps = rolls + 1;
          const startX = shuffleDirection === 'right' ? -steps * w : 0;
          const finalX = shuffleDirection === 'right' ? 0 : -steps * w;

          gsap.set(inner, { x: startX, force3D: true });
          inner.setAttribute('data-start-x', String(startX));
          inner.setAttribute('data-final-x', String(finalX));

          wrappersRef.current.push(wrap);
        });
      };

      const play = () => {
        const strips = wrappersRef.current.map(w => w.firstElementChild);
        if (!strips.length) return;

        const tl = gsap.timeline({
          onComplete: () => {
            setReady(true);
          }
        });

        tl.to(strips, {
          x: (i, t) => parseFloat(t.getAttribute('data-final-x') || '0'),
          duration,
          ease,
          stagger,
          force3D: true
        });

        tlRef.current = tl;
      };

      const create = () => {
        build();
        play();
      };

      const st = ScrollTrigger.create({
        trigger: el,
        start,
        once: triggerOnce,
        onEnter: create
      });

      return () => {
        st.kill();
        teardown();
        setReady(false);
      };
    },
    { dependencies: [text, fontsLoaded], scope: ref }
  );

  return (
    <span ref={ref} className={`${ready ? 'visible' : 'invisible'} ${className}`} style={style}>
      {text}
    </span>
  );
};

export default Shuffle;