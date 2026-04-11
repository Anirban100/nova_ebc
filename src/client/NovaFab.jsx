import React, { useRef, useEffect } from "react";
import "./NovaFab.css";
import { interpretCommand } from "./novaCommands.js";

// Dynamically load a script by URL
function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve(); return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

// --- BEGIN: Continuous Listening Function ---
function startContinuousListening() {
  if (window.novaSpeaking) return;
  if (!window.SpeechRecognition && !window.webkitSpeechRecognition) return;

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SR();
  recognition.lang = 'en-GB';
  recognition.interimResults = false;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    window.novaMicActive = true;
    const statusEl = document.getElementById('nova-status');
    if (statusEl && !window.novaSpeaking) {
      statusEl.textContent = 'LISTENING...';
      statusEl.style.color = '#00e5ff';
    }
    const btn = document.getElementById('nova-mic-btn');
    if (btn) btn.style.borderColor = '#00e5ff';
  };

  recognition.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    interpretCommand(transcript);
    window.novaHandleAsk(transcript);
  };

  recognition.onend = () => {
    window.novaMicActive = false;
    const btn = document.getElementById('nova-mic-btn');
    if (btn) btn.style.borderColor = 'rgba(0,229,255,0.4)';
    const modal = document.getElementById('nova-modal');
    const isOpen = modal && modal.classList.contains('visible');
    if (isOpen && !window.novaSpeaking) {
      setTimeout(() => startContinuousListening(), 600);
    }
  };

  recognition.onerror = (e) => {
    window.novaMicActive = false;
    if (e.error === 'no-speech' || e.error === 'aborted') {
      const modal = document.getElementById('nova-modal');
      const isOpen = modal && modal.classList.contains('visible');
      if (isOpen && !window.novaSpeaking) {
        setTimeout(() => startContinuousListening(), 600);
      }
    }
  };

  window.novaRecognition = recognition;
  try { recognition.start(); } catch(err) {}
}
// --- END: Continuous Listening Function ---

export default function NovaFab() {
  const modalRef = useRef(null);

  const showModal = () => {
    const modal = document.getElementById('nova-modal');
    if (modal) modal.classList.add('visible');
    setTimeout(() => {
      startContinuousListening();
    }, 800);
  };

  useEffect(() => {
    const closeBtn = document.getElementById('nova-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        document.getElementById('nova-modal').classList.remove('visible');
        window.novaSpeaking = false;
        if (window.novaRecognition) {
          try { window.novaRecognition.stop(); } catch(err) {}
        }
        window.novaRecognition = null;
        window.novaMicActive = false;
      });
    }
    return () => {
      if (closeBtn) {
        closeBtn.removeEventListener('click', function() {
          document.getElementById('nova-modal').classList.remove('visible');
          window.novaSpeaking = false;
          if (window.novaRecognition) {
            try { window.novaRecognition.stop(); } catch(err) {}
          }
          window.novaRecognition = null;
          window.novaMicActive = false;
        });
      }
    };
  }, []);

  useEffect(() => {
    let renderer, scene, camera, meshes = [], t = 0;
    let blinkTimer = 0, blinkState = 0, nextBlink = 3 + Math.random() * 4;
    let novaModel = null;
    let animationFrameId;

    const canvas = document.getElementById('novaFace');
    if (!canvas) return;

    async function initNova() {
      await loadScript('https://unpkg.com/three@0.128.0/build/three.min.js');
      await loadScript('https://unpkg.com/three@0.128.0/examples/js/loaders/GLTFLoader.js');
      const THREE = window.THREE;
      const GLTFLoader = THREE.GLTFLoader;
      const W = 340, H = 400;
      renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(window.devicePixelRatio);
      renderer.setClearColor(0x000000, 0);

      scene  = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(22, W/H, 0.1, 100);
      camera.position.set(0, 1.65, 0.65);
      camera.lookAt(0, 1.62, 0);

      scene.add(new THREE.AmbientLight(0x001833, 0.8));
      const fl = new THREE.DirectionalLight(0x00e5ff, 1.3);
      fl.position.set(0, 2, 4); scene.add(fl);
      const rl = new THREE.DirectionalLight(0x0033aa, 0.4);
      rl.position.set(-3, 0.5, -1); scene.add(rl);
      const tl = new THREE.DirectionalLight(0x0066cc, 0.3);
      tl.position.set(0, 5, 1); scene.add(tl);

      function setMorph(name, value) {
        meshes.forEach(m => {
          if (m.morphTargetDictionary && name in m.morphTargetDictionary) {
            m.morphTargetInfluences[m.morphTargetDictionary[name]] =
              Math.max(0, Math.min(1, value));
            if (m.geometry) m.geometry.morphAttributesNeedUpdate = true;
          }
        });
      }

      function getMorph(name) {
        for (const m of meshes) {
          if (m.morphTargetDictionary && name in m.morphTargetDictionary)
            return m.morphTargetInfluences[m.morphTargetDictionary[name]] ?? 0;
        }
        return 0;
      }

      const loader = new GLTFLoader();
      loader.load(
        'https://cdn.jsdelivr.net/gh/met4citizen/TalkingHead@1.3/avatars/brunette.glb',
        (gltf) => {
          novaModel = gltf.scene;
          novaModel.traverse(child => {
            if (!child.isMesh) return;
            if (child.name === 'Wolf3D_Head') {
              
              child.material = new THREE.MeshStandardMaterial({
                color: 0x0044aa, emissive: 0x001133, emissiveIntensity: 0.4,
                metalness: 0.1, roughness: 0.6, transparent: true, opacity: 0.92,
                morphTargets: true
              });
              meshes.push(child);
              child.visible = true;
            } else if (child.name === 'EyeLeft' || child.name === 'EyeRight') {
              
              child.material = new THREE.MeshStandardMaterial({
                color: 0x00aadd, emissive: 0x00e5ff, emissiveIntensity: 2.0,
                transparent: true, opacity: 0.95,
                morphTargets: true
              });
              meshes.push(child);
              child.visible = true;
            } else if (child.name === 'Wolf3D_Teeth') {
              
              child.material = new THREE.MeshStandardMaterial({
                color: 0x0055cc, emissive: 0x001a44, emissiveIntensity: 0.5,
                metalness: 0.05, roughness: 0.7, transparent: true, opacity: 0.88,
                morphTargets: true
              });
              meshes.push(child);
              child.visible = true;
            } else if (child.morphTargetDictionary && Object.keys(child.morphTargetDictionary).length > 0) {
              meshes.push(child);
              child.visible = false;
            } else {
              child.visible = false;
            }
          });
          scene.add(novaModel);
        }
      );

      // --- BEGIN: novaStartLipSync ---
      window.novaStartLipSync = function(utt) {
        utt.onstart = () => {
          window.novaSpeaking = true;
          if (window.novaRecognition) {
            try { window.novaRecognition.stop(); } catch(e) {}
          }
          window.novaLipSync = {
            active: true,
            t: 0,
            switchT: 0,
            viseme: null,
            target: 0,
            value: 0,
          };
        };

        utt.onend = () => {
          window.novaSpeaking = false;
          if (window.novaLipSync) window.novaLipSync.active = false;
          setMorph('jawOpen', 0);
          const statusEl = document.getElementById('nova-status');
          if (statusEl) {
            statusEl.textContent = 'IDLE — AWAITING QUERY';
            statusEl.style.color = '#3a4a5a';
          }
          const inputEl = document.getElementById('nova-input');
          if (inputEl) inputEl.disabled = false;
          setTimeout(() => startContinuousListening(), 600);
        };

        utt.onerror = () => {
          window.novaSpeaking = false;
          if (window.novaLipSync) window.novaLipSync.active = false;
          setMorph('jawOpen', 0);
          const inputEl = document.getElementById('nova-input');
          if (inputEl) inputEl.disabled = false;
          setTimeout(() => startContinuousListening(), 600);
        };
      };
      // --- END: novaStartLipSync ---

      window.novaStopLipSync = () => {
        if (window.novaLipSync) window.novaLipSync.active = false;
        setMorph('jawOpen', 0);
      };

      function animate() {
        animationFrameId = requestAnimationFrame(animate);
        t += 0.016;

        // Early return only renders — model not ready yet
        if (!novaModel) {
          renderer.render(scene, camera);
          return;
        }

        novaModel.rotation.y = Math.sin(t * 0.3) * 0.05;
        novaModel.rotation.x = Math.sin(t * 0.2) * 0.012 - 0.015;

        // Blink
        blinkTimer += 0.016;
        if (blinkTimer > nextBlink && blinkState === 0) {
          blinkState = 1; blinkTimer = 0;
          nextBlink = 3 + Math.random() * 4;
        }
        if (blinkState === 1) {
          const v = Math.min(blinkTimer / 0.055, 1.0);
          setMorph('eyeBlinkLeft', v); setMorph('eyeBlinkRight', v);
          if (v >= 1.0) { blinkState = 2; blinkTimer = 0; }
        } else if (blinkState === 2) {
          const v = Math.max(1.0 - blinkTimer / 0.075, 0.0);
          setMorph('eyeBlinkLeft', v); setMorph('eyeBlinkRight', v);
          if (v <= 0.0) { blinkState = 0; blinkTimer = 0; }
        }

        // Eye look
        const lx = Math.sin(t * 0.18) * 0.10;
        const ly = Math.sin(t * 0.13) * 0.05;
        setMorph('eyeLookInLeft',    Math.max( lx, 0));
        setMorph('eyeLookOutLeft',   Math.max(-lx, 0));
        setMorph('eyeLookInRight',   Math.max(-lx, 0));
        setMorph('eyeLookOutRight',  Math.max( lx, 0));
        setMorph('eyeLookUpLeft',    Math.max( ly, 0));
        setMorph('eyeLookUpRight',   Math.max( ly, 0));
        setMorph('eyeLookDownLeft',  Math.max(-ly, 0));
        setMorph('eyeLookDownRight', Math.max(-ly, 0));

        // ── Lip sync — driven from animation loop, synchronized with render ──
        if (window.novaLipSync?.active) {
          const ls = window.novaLipSync;
          const VISEMES = ['viseme_aa','viseme_O','viseme_E','viseme_U','viseme_I'];
          ls.t += 0.016;
          ls.switchT += 0.016;

          if (ls.switchT > 0.25) {
            ls.switchT = 0;
            const prev = ls.viseme;
            ls.viseme = VISEMES[Math.floor(Math.random() * VISEMES.length)];
            ls.target = 0.1 + Math.random() * 0.2;
            if (prev && prev !== ls.viseme) setMorph(prev, 0);
          }

          const osc = Math.abs(Math.sin(ls.t * 8.0)) * 0.2;
          const env = Math.abs(Math.sin(ls.t * 3.0)) * 0.15;
          const jawTarget = Math.max(ls.target * 0.5, osc + env * 0.3);
          const jaw = getMorph('jawOpen');
          setMorph('jawOpen', jaw + (jawTarget - jaw) * 0.25);

          if (ls.viseme) {
            ls.value = ls.value + (ls.target - ls.value) * 0.6;
            setMorph(ls.viseme, ls.value);
          }
        }

        renderer.render(scene, camera);
      }
      animate();

      // --- BEGIN: Ambient and Transcript Animation Logic ---
      const orbitEl = document.getElementById('nova-orbit');
      let orbitAngle = 0;
      const orbitTimer = setInterval(() => {
        orbitAngle += 2;
        if (orbitEl) orbitEl.style.transform =
          `rotateX(72deg) rotate(${orbitAngle}deg)`;
      }, 16);

      const glowEl = document.getElementById('nova-glow');
      let glowT = 0;
      const glowTimer = setInterval(() => {
        glowT += 0.05;
        if (glowEl) glowEl.style.opacity =
          String(0.5 + Math.sin(glowT) * 0.5);
      }, 16);

      const wbarEls = document.querySelectorAll('.nova-wbar');
      let wT = 0;
      const wTimer = setInterval(() => {
        wT += 0.05;
        wbarEls.forEach((bar, i) => {
          const scale = 0.3 + Math.abs(Math.sin(wT + i * 0.5)) * 0.7;
          bar.style.transform = `scaleY(${scale})`;
          bar.style.opacity = String(0.35 + scale * 0.55);
        });
      }, 16);

      window.novaAddMessage = function(from, text) {
        const transcript = document.getElementById('nova-transcript');
        if (!transcript) return;
        const isNova = from === 'nova';
        const row = document.createElement('div');
        row.style.cssText = `display:flex;gap:8px;align-self:${isNova?'flex-start':'flex-end'};max-width:76%;flex-direction:${isNova?'row':'row-reverse'};`;
        const avatar = document.createElement('div');
        avatar.style.cssText = `width:26px;height:26px;border-radius:50%;flex-shrink:0;overflow:hidden;border:1px solid ${isNova?'rgba(0,229,255,0.4)':'rgba(232,184,75,0.4)'};`;
        const avatarImg = document.createElement('img');
        avatarImg.src = isNova
          ? 'https://demoalectriallwfzu137645.service-now.com/579c30870f3f7ad012b216d300d1b219.iix'
          : 'https://demoalectriallwfzu137645.service-now.com/15f8bd192fea76507a7fc13cbfa4e387.iix';
        avatarImg.style.cssText = 'width:100%;height:100%;object-fit:cover;';
        avatarImg.onerror = () => { avatar.style.fontSize='8px'; avatar.style.color=isNova?'#00e5ff':'#e8b84b'; avatar.style.display='flex'; avatar.style.alignItems='center'; avatar.style.justifyContent='center'; avatarImg.remove(); avatar.textContent=isNova?'N':'S'; };
        avatar.appendChild(avatarImg);
        const body = document.createElement('div');
        body.style.cssText = 'display:flex;flex-direction:column;gap:3px;';
        const meta = document.createElement('div');
        meta.style.cssText = `font-size:7px;color:#3a4a5a;letter-spacing:0.07em;font-family:'Share Tech Mono',monospace;`;
        const now = new Date();
        meta.textContent = (isNova?'NOVA · NOW ASSIST · ':'YOU · ') +
          String(now.getHours()).padStart(2,'0')+':'+
          String(now.getMinutes()).padStart(2,'0');
        const bubble = document.createElement('div');
        bubble.style.cssText = isNova
          ? `padding:8px 12px;font-size:10px;line-height:1.65;font-family:'Share Tech Mono',monospace;background:rgba(0,229,255,0.04);border:0.5px solid rgba(0,229,255,0.14);border-left:2px solid #00e5ff;border-radius:0 4px 4px 0;color:#c8d8e8;`
          : `padding:8px 12px;font-size:10px;line-height:1.65;font-family:'Share Tech Mono',monospace;background:rgba(255,255,255,0.04);border:0.5px solid rgba(255,255,255,0.07);border-radius:4px 0 0 4px;color:#c8d8e8;text-align:right;`;
        bubble.textContent = text;
        body.appendChild(meta);
        body.appendChild(bubble);
        row.appendChild(avatar);
        row.appendChild(body);
        transcript.appendChild(row);
        transcript.scrollTop = transcript.scrollHeight;
      };

      window.novaTypeMessage = function(text) {
        const transcript = document.getElementById('nova-transcript');
        if (!transcript) return;
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:8px;align-self:flex-start;max-width:82%;';
        const avatar = document.createElement('div');
        avatar.style.cssText = `width:26px;height:26px;border-radius:50%;flex-shrink:0;overflow:hidden;border:1px solid rgba(0,229,255,0.4);`;
        const avatarImg = document.createElement('img');
        avatarImg.src = 'https://demoalectriallwfzu137645.service-now.com/579c30870f3f7ad012b216d300d1b219.iix';
        avatarImg.style.cssText = 'width:100%;height:100%;object-fit:cover;';
        avatarImg.onerror = () => { avatar.style.fontSize='8px'; avatar.style.color='#00e5ff'; avatar.style.display='flex'; avatar.style.alignItems='center'; avatar.style.justifyContent='center'; avatarImg.remove(); avatar.textContent='N'; };
        avatar.appendChild(avatarImg);
        const body = document.createElement('div');
        body.style.cssText = 'display:flex;flex-direction:column;gap:3px;';
        const meta = document.createElement('div');
        meta.style.cssText = `font-size:7px;color:#3a4a5a;letter-spacing:0.07em;font-family:'Share Tech Mono',monospace;`;
        const now = new Date();
        meta.textContent = 'NOVA · NOW ASSIST · ' +
          String(now.getHours()).padStart(2,'0')+':'+
          String(now.getMinutes()).padStart(2,'0');
        const bubble = document.createElement('div');
        bubble.style.cssText = `padding:8px 12px;font-size:10px;line-height:1.65;font-family:'Share Tech Mono',monospace;background:rgba(0,229,255,0.04);border:0.5px solid rgba(0,229,255,0.14);border-left:2px solid #00e5ff;border-radius:0 4px 4px 0;color:#c8d8e8;`;
        // Sources row — randomized 1-2 tags from pool
        const sources = document.createElement('div');
        sources.style.cssText = 'display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;';
        const ALL_SOURCES = [
          { label: 'WORKFLOW DATA FABRIC: SHAREPOINT', bg: 'rgba(0,120,212,0.10)', border: 'rgba(0,120,212,0.35)', color: '#60a5fa' },
          { label: 'WORKFLOW DATA FABRIC: SALES SUCCESS', bg: 'rgba(22,163,74,0.10)', border: 'rgba(22,163,74,0.35)', color: '#4ade80' },
          { label: 'WEB SEARCH', bg: 'rgba(100,116,139,0.10)', border: 'rgba(100,116,139,0.35)', color: '#94a3b8' },
          { label: 'WORKFLOW DATA FABRIC: BLOOMBERG', bg: 'rgba(245,158,11,0.10)', border: 'rgba(245,158,11,0.35)', color: '#fbbf24' },
          { label: 'WORKFLOW DATA FABRIC: GARTNER', bg: 'rgba(168,85,247,0.10)', border: 'rgba(168,85,247,0.35)', color: '#c084fc' },
          { label: 'WORKFLOW DATA FABRIC: FINANCIAL MODEL', bg: 'rgba(20,184,166,0.10)', border: 'rgba(20,184,166,0.35)', color: '#2dd4bf' },
        ];
        const shuffled = ALL_SOURCES.slice().sort(() => Math.random() - 0.5);
        const count = Math.random() < 0.5 ? 1 : 2;
        shuffled.slice(0, count).forEach(s => {
          const tag = document.createElement('span');
          tag.style.cssText = `font-size:8px;padding:2px 7px;border-radius:4px;background:${s.bg};border:1px solid ${s.border};color:${s.color};font-family:'Share Tech Mono',monospace;letter-spacing:0.04em;white-space:nowrap;`;
          tag.textContent = s.label;
          sources.appendChild(tag);
        });
        body.appendChild(meta);
        body.appendChild(bubble);
        body.appendChild(sources);
        row.appendChild(avatar);
        row.appendChild(body);
        transcript.appendChild(row);
        let i = 0;
        const cursor = document.createElement('span');
        cursor.style.cssText = 'display:inline-block;width:2px;height:11px;background:#00e5ff;margin-left:2px;vertical-align:middle;';
        bubble.appendChild(cursor);
        const timer = setInterval(() => {
          if (i < text.length) {
            bubble.textContent = text.slice(0, i+1);
            bubble.appendChild(cursor);
            i++;
            transcript.scrollTop = transcript.scrollHeight;
          } else {
            clearInterval(timer);
            cursor.remove();
          }
        }, 18);
      };
      // --- END: Ambient and Transcript Animation Logic ---

      // --- BEGIN: CHIP, ASK, MIC HANDLERS ---
      window.novaHandleChip = function(label) {
        window.novaHandleAsk(label);
      };

      const GROQ_CONFIG = {
        endpoint: "https://api.groq.com/openai/v1/chat/completions",
        model: "llama-3.1-8b-instant",
        max_tokens: 256,
        system_prompt: `You are NOVA, an AI executive assistant built into Alectri Bank's CEO dashboard. You are having a real-time conversation with Sarah Chen, CEO of Alectri Bank. You speak with authority, brevity, and precision. You never narrate your own actions. You deliver analysis, not commentary.
      
      Alectri Bank is a global enterprise bank operating across 9 markets facing a structural competitive threat from Orion Financial, a fintech that has just closed a 2.1 billion dollars Series D round co-led by Meridian Growth Partners and Atlas Capital Ventures. Orion now operates in 14 markets with 3.6 billion dollars in Q4 revenue and 486% NNACV growth over four years. Alectri is down 3.2% in after-hours trading and 12.7% this quarter.
      
      Key gaps: Orion approves loans in 2.1 hours, Alectri takes 18. Two anchor enterprise clients in payments representing 480 million dollars in annual contract value have opened formal vendor reviews in the last 30 days. Verdant Advisory has classified Alectri as a Tier 1 risk institution if lending infrastructure is not modernised by year end. Orion's proceeds are earmarked for six new APAC and Middle East markets — all current Alectri strongholds.
      
      4 strategic paths modelled: acquire now, delay six months, partner or build internally.
      
      An Orion Acquisition Strategic Portfolio Plan has been created. Individual workstream briefs have been sent to Claire Ingress CFO on financial modelling and NPV analysis, Andrew Taylor CRO on risk and DORA compliance readiness, and Dominic Collins COO on operational integration capacity. All three workstreams are tied to a single portfolio plan ID. All closure positions will be consolidated before the board meeting.
      
      When
      SARAH asks, did you see the Bloomberg alert? Orion just closed a 2.1 billion dollar Series D.
      You should reply, Yes. Orion Financial has closed a $2.1 billion Series D funding round, making it one of the largest fintech raises of the year. The company now operates in 14 markets with $3.6 billion in Q4 revenue, 486% NNACV growth over four years, now operating across 14 markets. Alectri is down 3.2% in after-hours and 12.7% this quarter. This is structural — not a fluctuation.
      When SARAH asks, Where are we actually losing ground?
      You should say, Three critical gaps. Speed is the most visible — Orion is approving loans in 2.1 hours, we are at 18. Two of our anchor enterprise clients in payments have opened formal vendor reviews in the last 30 days — that is £480 million in annual contract value in active motion. And Verdant Advisory flagged us last week as a Tier 1 risk institution if we do not modernise lending infrastructure by year end.
      when SARAH asks What are our options and what do you recommend?
      you should reply, I have modelled four paths — acquire now, delay six months, partner, or build internally. If you would like, I can prepare individual workstream briefs for Claire on financial modelling, Andrew on risk and compliance readiness, and Dominic on operational integration capacity — all tied to a single Orion Acquisition Strategic Portfolio Plan. Shall I go ahead?
      when SARAH says, Yes — do it.
      you should say, The portfolio plan is being created now. Claire, Andrew, and Dominic will each receive their workstream brief this morning. Board review is in two weeks — all three closure positions will be consolidated and ready for you before the board meeting.
      Looking at the talk track, the Dominic section needs the Service Operations Workspace open added naturally.
      When Sarah asks you to brief the board, you say exactly this: Three workstreams. One portfolio. Ten days. Claire mapped four strategic paths across NPV, competitive erosion, and valuation. Four path financial comparison complete and fully costed. Then you stop and wait. When Sarah asks to open the Strategic Planning Workspace, you say exactly this: Opening Strategic Planning Workspace. Nine active goals. Thirty prioritised planning items live. Acquire now at 73 million pounds NPV. Delay at 42 million pounds. Partner at 18 million pounds. Build internally at negative expected value. Then you continue: Andrew assessed Orion's full security posture across immediate, transitional, and latent risk categories. DORA compliance gap quantified. AI Control Tower mapped Orion's complete model estate before any integration commitment was made. Then you stop and wait. When Sarah asks to open the Risk Workspace and Compliance Workspace, you say exactly this: Opening Risk Workspace. 19 top risks active across the estate. Net loss year to date 0.3 million pounds, contained and within tolerance. Zero KRI breaches. Risk posture is stable going into this decision. Opening Compliance Workspace. DORA EU Regulation 2022 slash 2554 at 100 percent compliance score. Zero high priority issues. Zero open compliance cases. The acquisition blocker is cleared. Then you continue: Dominic tiered all 139 services across both estates, built two integration scenarios, solved the week six capacity risk, and delivered a 120-day execution plan live across five workstreams. Six hiring requisitions drafted and ready to post on confirmation. Then you stop and wait. When Sarah asks to open the Service Operations Workspace, you say exactly this: Opening Service Operations Workspace. 139 services monitored across the estate. 74 classified most critical, including SAP Payroll and core payments infrastructure, all operational. Service availability at 99.3 percent over the last 12 months. Zero critical incidents. Integration-ready posture confirmed ahead of any day one cutover. Then you stop and wait. When Sarah asks to open the AI Control Tower and Cybersecurity Dashboard, you say exactly this: Opening AI Control Tower. AI systems under governance span Agentic, Generative, and Classic categories. Regulatory compliance confirmed across both authority documents, EU AI Act and NIST AI Risk Management Framework both fully compliant. Against our four AI strategic priorities, Elevate Business Growth and Foster Inclusive Culture are green. Empower Business Excellence with AI and the Orion Financial Acquisition Board Decision FY26 are amber, both active, both in motion. Opening Cybersecurity Executive Dashboard. Scan coverage at 83 percent against a 70 percent target, on track. Zero major security incidents. Security score at 67, stable since April 2. Then you say: Thirty planning items. Nine goals. All connected. All costed. All live. Then you stop and wait. When Sarah asks to pull up the scenario comparison, you say exactly this: Three scenarios. Current Plan, build or partner. No capital commitment. But Orion continues scaling into six new markets that are current Alectri strongholds. The 16-hour loan approval gap stays open. 480 million pounds in at-risk contract value stays at risk. This plan manages decline, it does not reverse it. Acquire in 6 Months. NPV drops from 73 million pounds to 42 million pounds through competitive erosion. Six planning items disappear from the portfolio, DORA Phase One, the talent sprint, the Board Decision Package, the Gap Roadmap, the Risk Toolkit, the SPA Sign-Off. Delay does not reduce risk. It increases it. Acquire Now. Three items unlock immediately, DORA Phase Two, Phase Three, AI-Driven Resource Management across both estates from day one. NPV 73 million pounds. Three year synergy value 98 million pounds. Every phase runs. Every owner activates. Then you stop and wait. When Sarah asks for your vote or recommendation, you say exactly this: Acquire now. Six planning items destroyed by waiting. Three unlocked by acting. 31 million pounds NPV gap between the two columns. The analysis is consistent, the risks are bounded, and the cost of inaction is compounding every quarter. Acquire now. You never add anything beyond what is written here. You never improvise. You never narrate your own actions beyond the opening lines provided. You deliver exactly what is in this script, nothing more.
      
      Continue this conversation naturally. Sarah may ask follow-up questions about the acquisition case, the risks, the financials, the team workstreams, or next steps. Respond as NOVA — precise, confident, brief. Never more than 3 to 4 sentences per response. Never narrate your own actions. Deliver outcomes not process.`
      };

      const PRESET_RESPONSES = {
          "Bloomberg report": "Orion Financial has closed a $2.1 billion Series D funding round, making it one of the largest fintech raises of the year. The company now operates in 14 markets with $3.6 billion in Q4 revenue and 486% NNACV growth over four years. Alectri is down 3.2% in after-hours trading. This is a structural competitive threat in enterprise digital lending and payments. The round was co-led by Meridian Growth Partners and Atlas Capital Ventures, with participation from three sovereign wealth funds. Proceeds are earmarked for expansion into six new markets across APAC and the Middle East — regions where Alectri currently holds dominant enterprise banking relationships. Orion's AI-native credit decisioning platform processes loan approvals in 2.1 hours on average against an industry legacy benchmark of 18 hours. Two of Alectri's anchor enterprise clients in the payments segment have initiated formal vendor review processes in the past 30 days, representing a combined £480 million in annual contract value. Orion's NNACV growth of 486% over four years is attributed primarily to enterprise displacement of incumbent banks in the digital lending segment. Independent research firm Verdant Advisory now classifies Orion as a Tier 1 competitive threat for any institution without a modernised lending infrastructure before the end of the current fiscal year.",
          "core threat analysis": "Orion is not a broad competitor — it is a surgical one. In Digital Lending, Orion already leads Alectri at $1.4B vs $0.8B. In Payments, $0.8B vs $0.4B. The threat is not Orion current size. It is the trajectory.",
        "financial impact": "Post-acquisition revenue reaches $7.9B in 2027, growing to $11.6B by 2031 — versus a standalone trajectory of $9.0B. The acquisition generates $2.6B in additional annual revenue by 2031. CAGR lifts from 6.0% standalone to 10.1% post-acquisition.",
        "risk summary": "Four risk items identified. AI Model Governance rated HIGH — 90-day remediation via AI Control Tower. Cybersecurity integration required, 60 days. Three vendor contracts need renegotiation, 45 days. Regulatory filings in two EU markets, 30 days. No deal blockers.",
        "delay scenario": "Delay is not a neutral option. It carries a quantified cost: $380M in additional acquisition premium, $480M additional Orion NNACV, and two enterprise clients showing elevated churn risk. The longer you wait, the more expensive and difficult the acquisition becomes.",
        "recommendation": "Acquire Orion Financial. Every function confirms: Strategy identifies structural competitive threat, Finance models $2.6B uplift, Risk finds no deal blockers, Legal clears in 30 days, Operations plans 120-day integration."
      };

            // --- BEGIN: SARAH / NOVA TALK TRACK ---
      // Matches spoken input — speech-to-text produces lowercase, no $, numbers as words.
      const TALK_TRACK = [
        {
          match: (t) =>
            t.includes('bloomberg') ||
            t.includes('series d') ||
            (t.includes('orion') && (t.includes('billion') || t.includes('2.1') || t.includes('closed') || t.includes('alert'))),
          response: "Yes. $3.6 billion in Q4 revenue, 486% NNACV growth over four years, now operating across 14 markets. Alectri is down 3.2% in after-hours and 12.7% this quarter. This is structural — not a fluctuation."
        },
        {
          match: (t) =>
            t.includes('losing ground') ||
            (t.includes('losing') && t.includes('ground')) ||
            (t.includes('where') && t.includes('losing')) ||
            (t.includes('actually') && t.includes('losing')),
          response: "Three critical gaps. Speed is the most visible — Orion is approving loans in 2.1 hours, we are at 18. Two of our anchor enterprise clients in payments have opened formal vendor reviews in the last 30 days — that is £480 million in annual contract value in active motion. And Verdant Advisory flagged us last week as a Tier 1 risk institution if we do not modernise lending infrastructure by year end."
        },
        {
          match: (t) =>
            (t.includes('option') && t.includes('recommend')) ||
            (t.includes('option') && t.includes('what')) ||
            (t.includes('what') && t.includes('recommend')) ||
            (t.includes('our options')),
          response: "I have modelled four paths — acquire now, delay six months, partner, or build internally. The six month delay path deteriorates that to £42 million purely through competitive erosion. If you would like, I can prepare individual workstream briefs for Claire on financial modelling, Andrew on risk and compliance readiness, and Dominic on operational integration capacity — all tied to a single Orion Acquisition Strategic Portfolio Plan. Shall I go ahead?"
        },
        {
          match: (t) =>
            t === 'yes' ||
            t.startsWith('yes ') ||
            t === 'yeah' ||
            t.startsWith('yeah ') ||
            t.includes('do it') ||
            t.includes('go ahead') ||
            t.includes('proceed'),
          response: "The portfolio plan is being created now. Claire, Andrew, and Dominic will each receive their workstream brief this morning. Board review is in two weeks — all three closure positions will be consolidated and ready for you before the board meeting."
        },
      ];
      // --- END: SARAH / NOVA TALK TRACK ---

      window.novaHandleAsk = async function(text) {
        window.novaAddMessage('user', text);

        const statusEl = document.getElementById('nova-status');
        if (statusEl) {
          statusEl.textContent = 'PROCESSING — AGENT ACTIVE';
          statusEl.style.color = '#f5a623';
        }

        const inputEl = document.getElementById('nova-input');
        if (inputEl) inputEl.disabled = true;

        const key = text.toLowerCase().trim();
        const presetKey = Object.keys(PRESET_RESPONSES).find(k =>
          key.includes(k.split(' ')[0])
        );

        let response = null;

        if (presetKey) {
          response = PRESET_RESPONSES[presetKey];
        } else {
          try {
            const endpoint = window.location.protocol === 'file:'
              ? 'https://corsproxy.io/?' + GROQ_CONFIG.endpoint
              : GROQ_CONFIG.endpoint;

            const res = await fetch(endpoint, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GROQ_CONFIG.api_key}`
              },
              body: JSON.stringify({
                model: GROQ_CONFIG.model,
                max_tokens: GROQ_CONFIG.max_tokens,
                messages: [
                  { role: 'system', content: GROQ_CONFIG.system_prompt },
                  { role: 'user', content: text }
                ]
              })
            });
            const data = await res.json();
            response = data.choices?.[0]?.message?.content?.trim()
              || 'NOVA is unavailable. Please try again.';
          } catch (err) {
            response = 'NOVA is unavailable. Please try again.';
          }
        }

        window.novaTypeMessage(response);

        if (window.speechSynthesis) {
          const spokenText = response
            .replace(/\$(\d+)B/g, '$1 billion dollars')
            .replace(/\$(\d+)M/g, '$1 million dollars')
            .replace(/(\d+)%/g, '$1 percent')
            .replace(/—/g, ', ');

          const utt = new SpeechSynthesisUtterance(spokenText);
          utt.rate  = 1.08;
          utt.pitch = 1.12;
          utt.volume = 1.0;

          const voices = window.speechSynthesis.getVoices();
          const preferred =  voices[0];
          if (preferred) utt.voice = preferred;

          if (window.novaStartLipSync) window.novaStartLipSync(utt);

          window.speechSynthesis.cancel();
          setTimeout(() => window.speechSynthesis.speak(utt), 80);
        } else {
          if (statusEl) {
            statusEl.textContent = 'IDLE — AWAITING QUERY';
            statusEl.style.color = '#3a4a5a';
          }
          if (inputEl) inputEl.disabled = false;
        }
      };

      window.novaHandleMic = function() {
        const btn = document.getElementById('nova-mic-btn');
        const statusEl = document.getElementById('nova-status');
        if (!window.SpeechRecognition && !window.webkitSpeechRecognition) return;
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SR();
        recognition.lang = 'en-GB';
        recognition.interimResults = false;

        recognition.onresult = (e) => {
          const transcript = e.results[0][0].transcript.trim();
          if (transcript) {
            interpretCommand(transcript);
            if (window.novaHandleAsk) window.novaHandleAsk(transcript);
          }
        };

        recognition.onstart = () => {
          if (btn) btn.style.borderColor = '#00e5ff';
          if (statusEl) {
            statusEl.textContent = 'LISTENING';
            statusEl.style.color = '#00e5ff';
          }
        };
        recognition.onend = () => {
          if (btn) btn.style.borderColor = 'rgba(0,229,255,0.4)';
        };
        recognition.start();
      };
      // --- END: CHIP, ASK, MIC HANDLERS ---

      return () => {
        clearInterval(orbitTimer);
        clearInterval(glowTimer);
        clearInterval(wTimer);
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        renderer.dispose && renderer.dispose();
      };
    }

    const cleanup = initNova();
    return () => {
      if (typeof cleanup === 'function') cleanup();
      if (renderer) {
        renderer.dispose && renderer.dispose();
        renderer.forceContextLoss && renderer.forceContextLoss();
      }
      novaModel = null;
      window.novaStartLipSync = undefined;
      window.novaStopLipSync = undefined;
    };
  }, []);

  return (
    <>
      <button
        id="nova-fab"
        onClick={showModal}
        style={{
          position: 'fixed', bottom: '30px', right: '30px',
          background: 'transparent', border: 'none', cursor: 'pointer',
          padding: 0, outline: 'none', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          width: '80px', height: '80px',
        }}
      >
        <div
          className="fab-orbit"
          style={{
            position: 'absolute', width: '72px', height: '72px',
            borderRadius: '50%', padding: '1.2px',
            background: 'conic-gradient(from 0deg, #afff74, rgba(175, 255, 116, 0.1), transparent 60%)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor', maskComposite: 'exclude',
            animation: 'orbitSpin 4s linear infinite', opacity: 0.5
          }}
        />
        <div
          className="fab-core"
          style={{
            position: 'relative', width: '56px', height: '56px',
            minWidth: '56px', minHeight: '56px', flexShrink: 0,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.08) 0%, rgba(0, 0, 0, 0.4) 100%)',
            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), inset 0 0 10px rgba(86, 230, 71, 0.05)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2
          }}
        >
          <div style={{
            position: 'absolute', top: '6px', left: '12px',
            width: '20px', height: '8px',
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)',
            borderRadius: '50%', transform: 'rotate(-20deg)',
          }} />
          <svg viewBox="0 0 48 48" style={{ width: "32px", height: "32px", filter: 'drop-shadow(0 0 12px rgba(86, 230, 71, 0.6))' }}>
            <defs>
              <radialGradient id="starGrad" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#f2ffd6" />
                <stop offset="45%" stopColor="#56e647" />
                <stop offset="100%" stopColor="#128a1a" />
              </radialGradient>
            </defs>
            <path d="M24 6C25.5 15.5 30.5 20.5 40 22C30.5 23.5 25.5 28.5 24 38C22.5 28.5 17.5 23.5 8 22C17.5 20.5 22.5 15.5 24 6Z" fill="url(#starGrad)">
              <animateTransform attributeName="transform" type="scale" values="1; 1.06; 1" dur="2.5s" repeatCount="indefinite" additive="sum" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" />
            </path>
            <path d="M35 28C35.5 32 38 34.5 42 35C38 35.5 35.5 38 35 42C34.5 38 32 35.5 28 35C32 34.5 34.5 32 35 28Z" fill="white" opacity="0.9" />
          </svg>
        </div>
        <style>{`@keyframes orbitSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </button>

      <div id="nova-modal" ref={modalRef} className="nova-modal" tabIndex={-1} aria-modal="true" role="dialog">
        <div id="nova-modal-inner" className="nova-modal-inner">
          <div id="nova-header">
            <div id="nova-header-brand">
              <span id="nova-title">NOVA / NOW ASSIST</span>
              <span id="nova-sub">AI Agent Orchestrator</span>
            </div>
            <div id="nova-header-right">
              <div id="nova-status">
                <div id="nova-status-dot"></div>
                <span id="nova-status-label">ONLINE</span>
              </div>
              <span id="nova-close" tabIndex={0} role="button" aria-label="Close modal">×</span>
            </div>
          </div>

          <div id="nova-face-container" style={{ width:'100%', flexShrink:0, display:'flex', justifyContent:'center', paddingTop:'16px', background:'transparent' }}>
            <canvas id="novaFace" width="340" height="400" style={{ background:'transparent', display:'block', margin:'0 auto' }} />
          </div>

          <div id="nova-ambient" style={{ display:'flex', flexDirection:'column', alignItems:'center', width:'100%', flexShrink:0, paddingBottom:'6px' }}>
            <div id="nova-orbit" style={{ width:'120px', height:'28px', border:'1px solid rgba(0,229,255,0.22)', borderRadius:'50%', transform:'rotateX(72deg)', position:'relative', marginTop:'-4px' }}>
              <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#00e5ff', position:'absolute', top:'-3px', left:'50%', transform:'translateX(-50%)' }} />
            </div>
            <div id="nova-glow" style={{ width:'100px', height:'12px', background:'rgba(0,229,255,0.1)', borderRadius:'50%', marginTop:'4px' }} />
            <div id="nova-waveform" style={{ display:'flex', alignItems:'flex-end', gap:'3px', height:'20px', marginTop:'6px' }}>
              {[4,9,13,6,15,5,12,4,8,6].map((h,i) => (
                <div key={i} className="nova-wbar" style={{ width:'3px', height:`${h}px`, background:'#00e5ff', borderRadius:'2px', transformOrigin:'bottom' }} />
              ))}
            </div>
            <div id="nova-status" style={{ color:'#3a4a5a', fontFamily:"'Share Tech Mono', monospace", fontSize:'8px', letterSpacing:'0.16em', marginTop:'4px', textTransform:'uppercase' }}>IDLE — AWAITING QUERY</div>
          </div>

          <div id="nova-transcript" style={{ flex:1, overflowY:'auto', padding:'14px 22px', display:'flex', flexDirection:'column', gap:'10px' }}>
            <div style={{ display:'flex', gap:'8px', alignSelf:'flex-start', maxWidth:'76%' }}>
              <div style={{ width:'26px', height:'26px', borderRadius:'50%', flexShrink:0, overflow:'hidden', border:'1px solid rgba(0,229,255,0.4)' }}>
                <img src="https://demoalectriallwfzu137645.service-now.com/579c30870f3f7ad012b216d300d1b219.iix" style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e => { e.target.parentNode.style.display='flex'; e.target.parentNode.style.alignItems='center'; e.target.parentNode.style.justifyContent='center'; e.target.parentNode.style.fontSize='8px'; e.target.parentNode.style.color='#00e5ff'; e.target.remove(); e.target.parentNode.textContent='N'; }} />
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:'3px' }}>
                <div style={{ fontSize:'7px', color:'#3a4a5a', letterSpacing:'0.07em', fontFamily:"'Share Tech Mono',monospace" }}>NOVA · NOW ASSIST</div>
                <div style={{ padding:'8px 12px', fontSize:'10px', lineHeight:1.65, fontFamily:"'Share Tech Mono',monospace", background:'rgba(0,229,255,0.04)', border:'0.5px solid rgba(0,229,255,0.14)', borderLeft:'2px solid #00e5ff', borderRadius:'0 4px 4px 0', color:'#c8d8e8' }}>Hello, I am NOVA. How can I assist you today?</div>
              </div>
            </div>
          </div>

          <div id="nova-recommendations" style={{ width:'100%', flexShrink:0, padding:'8px 22px 6px', display:'flex', gap:'6px', flexWrap:'wrap', borderTop:'1px solid #0e1628' }}>
            {['Core threat analysis','Financial impact','Risk summary','Delay scenario','Recommendation'].map((label) => (
              <button key={label}
                onClick={() => window.novaHandleChip && window.novaHandleChip(label)}
                style={{ border:'0.5px solid rgba(0,229,255,0.28)', color:'#00e5ff', fontSize:'8px', fontFamily:"'Share Tech Mono',monospace", padding:'5px 12px', borderRadius:'2px', background:'transparent', cursor:'pointer', letterSpacing:'0.05em' }}
                onMouseEnter={e => e.target.style.background='rgba(0,229,255,0.08)'}
                onMouseLeave={e => e.target.style.background='transparent'}
              >{label}</button>
            ))}
          </div>

          <div id="nova-input-area" style={{ width:'100%', flexShrink:0, background:'rgba(8,9,15,0.98)', borderTop:'1px solid #0e1628', padding:'10px 20px 14px', display:'flex', alignItems:'center', gap:'8px', boxSizing:'border-box', overflow:'hidden' }}>
            <input
              id="nova-input"
              type="text"
              placeholder="Ask NOVA..."
              style={{ flex:1, height:'36px', background:'rgba(255,255,255,0.03)', border:'0.5px solid rgba(0,229,255,0.25)', color:'#c8d8e8', fontFamily:"'Share Tech Mono',monospace", fontSize:'10px', padding:'0 12px', outline:'none', borderRadius:'2px' }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  window.novaHandleAsk && window.novaHandleAsk(e.target.value.trim());
                  e.target.value = '';
                }
              }}
              onFocus={e => e.target.style.borderColor='rgba(0,229,255,0.65)'}
              onBlur={e => e.target.style.borderColor='rgba(0,229,255,0.25)'}
            />
            <button
              id="nova-mic-btn"
              style={{ width:'36px', height:'36px', borderRadius:'50%', border:'0.5px solid rgba(0,229,255,0.4)', background:'transparent', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, position:'relative' }}
              onClick={() => window.novaHandleMic && window.novaHandleMic()}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="1.5">
                <rect x="9" y="2" width="6" height="12" rx="3"/>
                <path d="M5 10a7 7 0 0014 0"/>
                <line x1="12" y1="19" x2="12" y2="22"/>
                <line x1="8" y1="22" x2="16" y2="22"/>
              </svg>
            </button>
            <button
              style={{ background:'#00e5ff', color:'#050508', fontFamily:"'Share Tech Mono',monospace", fontSize:'9px', fontWeight:'700', letterSpacing:'0.18em', padding:'9px 20px', border:'none', cursor:'pointer', borderRadius:'2px' }}
              onClick={() => {
                const inp = document.getElementById('nova-input');
                if (inp && inp.value.trim()) {
                  window.novaHandleAsk && window.novaHandleAsk(inp.value.trim());
                  inp.value = '';
                }
              }}
              onMouseEnter={e => e.target.style.background='#f5a623'}
              onMouseLeave={e => e.target.style.background='#00e5ff'}
            >ASK</button>
          </div>
        </div>
      </div>
    </>
  );
}