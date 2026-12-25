const IMGS = { IMG_HERO: "hero.jpg", IMG_MACRO: "macro.jpg", IMG_QUARTZ: "quartz.jpg" };
const WORKS = [
      { id:'d1', cat:'calligraphy', badge:'خط عربي زمردي', title:'فرحين بما آتاهم الله من فضله', size:'150 × 85 سم', price:4600, s:'s7', img:'hero.jpg', desc:'حروف بارزة بطلاء جليز زمردي لامع فوق طبقة جبس أبيض محفور يدوياً مع برواز أخضر داكن.' },
      { id:'d2', cat:'mineral', badge:'رمل وكوارتز', title:'موجة الرمل والكوارتز الطبيعي', size:'110 × 90 سم', price:3750, s:'s5', img:'quartz.jpg', desc:'تشكيل عضوي بأحجار الكوارتز البيضاء والرمل الطبيعي ودرجات التوب الدافية.' },
      { id:'d3', cat:'calligraphy', badge:'تفصيل ماكرو', title:'نحت الحمد لله — طبقة جليز', size:'120 × 70 سم', price:3400, s:'s6', img:'macro.jpg', desc:'ملمس بارز بعمق نحتي ولمعان زمردي يعكس إضاءة الغرفة بلمسة راقية.' },
      { id:'d4', cat:'oneline', badge:'خط واحد / جاليري', title:'طقم خط واحد وتشكيل ناعم', size:'160 × 90 سم (طقم)', price:3950, s:'s6', img:'quartz.jpg', desc:'تكوينات هادئة بألوان الباستيل والكتان مناسبة لغرف المعيشة وغرف النوم العصرية.' }
    ];

    const I18N = {
      ar: { nGal:'المجموعات', nScan:'تفاصيل الملمس', nAtel:'صمّم عبارتك', nTime:'رحلة القطعة', nDm:'اطلب عبر DM', bagLbl:'طلباتي', hStat:'متاح لطلبات التنفيذ المخصص · Where Art Speaks!', hTitle:'حيث يتكلم الفن بملمس بارز وخط عربي زمردي.', hSub:'في <strong>Deloura Arts</strong>، ننفّذ قطع حائط يدوية بالطلب — من الخط العربي البارز المطلي بالزمردي اللامع، إلى لوحات الرمل والكوارتز الطبيعي، ورسومات الخط الواحد الهادئة.', mCaseT:'القطعة الأيقونية · خط زمردي بارز', mCaseS:'«فرحين بما آتاهم الله من فضله» · ملمس جبس وجليز', hDay:'ضوء النهار الطبيعي على الملمس الأبيض', hSpot:'إضاءة جاليري مسائية', hBtn1:'اكتب عبارتك وشوفها على حيطتك', hBtn2:'قارن ملمس الجليز الماكرو بالحيطة', hBtn3:'جهّز رسالة إنستجرام DM في 3 خطوات', gKick:'مجموعات ديلورا', gTitle:'أربع مدارس فنية تُصنع باليد لمكانك', gDesc:'تصفح المجموعات المستوحاة من أعمال @deloura.arts الفعلية، وأضف أي قطعة مباشرة لقائمة طلباتك.', fAll:'الكل', fCal:'خط عربي بارز', fMin:'رمل وكوارتز طبيعي', fOne:'خط واحد وأطقم جاليري', sKick:'سر الفخامة في التفاصيل', sTitle:'اسحب الماسح بين لمعان الجليز الماكرو واللوحة المعلّقة', sDesc:'بروز الحروف بالجليز الزمردي اللامع فوق طبقة الجبس المط بيخلق تباين حسي يغيّر شكل الحيطه بالكامل.', st1:'تفصيل الجليز الزمردي الماكرو', st2:'مقارنة الماسح المباشرة', st3:'اللوحة مؤطرة فوق الأريكة', aKick:'استوديو ديلورا التفاعلي', aTitle:'اكتب عبارتك أو آيتك وعاينها حية على لون حيطتك', aDesc:'اختار نوع العمل، اكتب العبارة اللي تحب تنفّذها، حدد لون الحروف ولون حيطتك والمقاس — وشوف القطعة بتتشكل قدامك فوراً.', lCol:'1. اختر خط العمل الفني', c1:'خط عربي بارز', c2:'رمل وكوارتز طبيعي', c3:'رسم خط واحد ناعم', c4:'طقم جاليري 3 قطع', lPhr:'2. اكتب الآية أو العبارة (تظهر حية على اللوحة)', lInk:'3. لون الحروف البارزة / اللمسة', lWall:'4. لون حيطتك', estLbl:'التقدير التفاعلي للقطعة', btnAdd:'أضف لطلباتي', btnDmOrder:'نسخ الطلب وفتح DM', au1k:'لبيتك الجديد والهدايا الراقية', au1t:'هدية زواج أو بيت جديد تفضل عايشة سنين', au1d:'تغليف هدايا فاخر بلمسة الساتان مع إمكانية كتابة آية مباركة أو إهداء خاص يتناسب مع ديكور البيت.', au1b:'صمّم قطعتك الآن', au2k:'لمكاتب الديكور والوحدات السكنية', au2t:'أطقم جاليري متناغمة لكل غرف المشروع', au2d:'ننفّذ مجموعات مترابطة من الخط العربي، الكوارتز، والخط الواحد حسب لوحة ألوان المصمم الداخلي.', au2b:'ابدأ تنسيق مشروعك', dKick:'DM to get yours', dTitle:'جهّز رسالة طلبك لـ Deloura Arts في 10 ثواني', dSub:'اختر 3 تفاصيل سريعة، انسخ الرسالة المجهزة، وافتح رسائل @deloura.arts مباشرة لإتمام طلبك.' },
      en: { nGal:'Collections', nScan:'Texture Detail', nAtel:'Live Atelier', nTime:'Process', nDm:'Order via DM', bagLbl:'Bag', hStat:'Open for Custom Wall Pieces · Where Art Speaks!', hTitle:'Where Art Speaks in Raised Emerald Relief & Natural Stone.', hSub:'At <strong>Deloura Arts</strong>, every piece is hand-sculpted to order—from glossy emerald Arabic calligraphy on white plaster to raw quartz sand waves and delicate one-line art.', mCaseT:'Signature Piece · Emerald Relief Calligraphy', mCaseS:'Hand-carved plaster with glossy emerald glaze', hDay:'Soft natural daylight on white plaster', hSpot:'Evening gallery spotlight', hBtn1:'Type Your Phrase & Preview Live', hBtn2:'Inspect Macro Glaze vs. Wall', hBtn3:'Build Your Instagram DM in 3 Taps', gKick:'Deloura Collections', gTitle:'Four Handcrafted Signatures Made for Your Space', gDesc:'Explore pieces inspired by @deloura.arts and add any custom commission directly to your bag.', fAll:'All', fCal:'Raised Calligraphy', fMin:'Sand & Quartz', fOne:'One-Line & Gallery Sets', sKick:'Craft in Close-Up', sTitle:'Slide Between Macro Emerald Glaze & Framed Living Room', sDesc:'Raised glossy emerald relief over matte carved plaster creates tactile shadow depth that shifts with room light.', st1:'Macro Emerald Glaze', st2:'Split Comparison', st3:'Framed Above Sofa', aKick:'Deloura Interactive Atelier', aTitle:'Type Your Arabic Verse & Preview It Live on Your Wall', aDesc:'Pick a signature style, type your custom phrase, choose glaze & wall colors, and get an instant estimate.', lCol:'1. Choose Artwork Style', c1:'Raised Calligraphy', c2:'Sand & Natural Quartz', c3:'Minimal One-Line Art', c4:'3-Piece Gallery Set', lPhr:'2. Custom Verse or Phrase (Live Preview)', lInk:'3. Glaze / Relief Accent', lWall:'4. Your Wall Color', estLbl:'Interactive Piece Estimate', btnAdd:'Add to Bag', btnDmOrder:'Copy Spec & Open DM', au1k:'For New Homes & Thoughtful Gifts', au1t:'A wedding or housewarming heirloom that endures', au1d:'Gift-ready presentation with custom blessed verses calibrated to your recipient’s palette.', au1b:'Design Your Piece', au2k:'For Interior Designers & Residences', au2t:'Cohesive gallery sets across every room', au2d:'We craft matching calligraphy, quartz, and one-line pieces aligned with your interior moodboard.', au2b:'Coordinate a Project', dKick:'DM to get yours', dTitle:'Prepare Your @deloura.arts Order DM in 10 Seconds', dSub:'Tap 3 quick details, copy your tailored message, and jump straight into Instagram DM.' }
    };

    const state = {
      lang:'ar', filter:'all', bag:[], soundOn:false, audioCtx:null, nodes:[],
      atel:{ col:'calligraphy', phrase:'فرحين بما آتاهم الله من فضله', ink:'#0F5249', inkName:'زمردي ديلورا', wall:'#EAE4DA', wallName:'ألباستر دافي', w:140, h:80, light:'day', frameColor:'#0F5249', frameName:'أخضر زمردي رفيع', frameBw:8, giftWrap:false, wallPhoto:null },
      dm:{ type:'لوحة خط عربي بارز زمردي', occ:'لبيتي الجديد', sz:'حوالي 140×80 سم' }
    };
    const $ = id => document.getElementById(id);
    const fmt = n => n.toLocaleString('en-US') + ' ج.م';

    function toast(m) { const t=$('toast'); t.textContent=m; t.classList.add('show'); clearTimeout(window.__dt); window.__dt=setTimeout(()=>t.classList.remove('show'),3200); }

    function toggleSound() {
      const b = $('soundBtn');
      if (!state.soundOn) {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          const ctx = state.audioCtx || new AC(); state.audioCtx = ctx;
          if (ctx.state === 'suspended') ctx.resume();
          const g = ctx.createGain(); g.gain.value = 0.03; g.connect(ctx.destination);
          state.nodes = [164.81, 246.94, 329.63].map(f => { const o = ctx.createOscillator(); o.type='sine'; o.frequency.value=f; o.connect(g); o.start(); return o; });
          state.nodes.push(g); state.soundOn = true; b.classList.add('on'); if($('soundLbl')) $('soundLbl').textContent = 'إيقاف الصوت';
        } catch(_) { toast('الصوت غير مدعوم في هذا المتصفح.'); }
      } else {
        state.nodes.forEach(n => { try { if (n.stop) n.stop(); if (n.disconnect) n.disconnect(); } catch(_){} });
        state.nodes = []; state.soundOn = false; b.classList.remove('on'); if($('soundLbl')) $('soundLbl').textContent = 'صوت الأتيليه الهادي';
      }
    }

    function renderGallery() {
      const items = state.filter === 'all' ? WORKS : WORKS.filter(x => x.cat === state.filter);
      $('galleryGrid').innerHTML = items.map(x => `
        <article class="mat-card ${x.s}">
          <div class="mat-img"><img src="${x.img}" alt="${x.title}" loading="lazy" /><span class="mat-badge">${x.badge}</span></div>
          <div class="mat-body">
            <div style="display:flex; justify-content:space-between; align-items:baseline; gap:10px;">
              <h3 style="font-size:24px;">${x.title}</h3>
              <strong class="tabular" style="color:var(--emerald-glaze); font-size:17px;">${fmt(x.price)}</strong>
            </div>
            <div class="tabular" style="font-size:12.5px; color:var(--ink-muted);">${x.size} · تنفيذ يدوي بالطلب</div>
            <p style="margin:2px 0 10px; font-size:14px; color:var(--ink-muted); flex:1;">${x.desc}</p>
            <button type="button" class="btn-forest" data-add="${x.id}">أضف لطلباتي</button>
          </div>
        </article>
      `).join('');
    }

    function setScan(v) { $('scanTop').style.clipPath=`inset(0 0 0 ${v}%)`; $('scanBeam').style.left=v+'%'; $('scanKnob').style.left=v+'%'; $('scanRange').value=v; }

    function renderLiveArt() {
      const a = state.atel;
      if (a.col === 'quartz') {
        return `<svg viewBox="0 0 320 180" width="100%" height="100%"><rect width="320" height="180" fill="#ECE4D8"/><path d="M0 110 Q100 50 180 105 T320 70 L320 180 L0 180 Z" fill="#C9A97E" opacity="0.72"/><path d="M0 140 Q120 95 210 140 T320 115 L320 180 L0 180 Z" fill="#8C847A" opacity="0.88"/><circle cx="110" cy="94" r="5" fill="#fff"/><circle cx="122" cy="88" r="4" fill="#F6F3EE"/><circle cx="136" cy="96" r="6" fill="#fff"/><circle cx="195" cy="112" r="5" fill="#fff"/><circle cx="212" cy="106" r="4" fill="#F6F3EE"/></svg>`;
      }
      if (a.col === 'oneline') {
        return `<svg viewBox="0 0 320 180" width="100%" height="100%"><rect width="320" height="180" fill="#F5F2EC"/><rect x="38" y="34" width="95" height="115" fill="#9DAE9E" opacity="0.35"/><path d="M115 155 C120 115, 165 112, 175 82 C182 60, 152 38, 138 56 C126 72, 168 88, 196 74 C218 62, 212 118, 182 146" stroke="${a.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
      }
      if (a.col === 'set') {
        return `<div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; width:100%; height:100%;"><div style="background:#EAE4DA; border:1px solid ${a.ink}; display:flex; align-items:center; justify-content:center;"><div style="width:45%; height:60%; border:2px solid ${a.ink};"></div></div><div style="background:#F5F2EC; border:1px solid ${a.ink}; display:flex; align-items:center; justify-content:center; color:${a.ink}; font-family:'Aref Ruqaa',serif; font-size:20px;">سلام</div><div style="background:#EAE4DA; border:1px solid ${a.ink}; display:flex; align-items:center; justify-content:center;"><div style="width:48%; height:48%; border-radius:50%; background:${a.ink}; opacity:0.8;"></div></div></div>`;
      }
      const safePhrase = (a.phrase || 'الحمد لله').replace(/[<>]/g, '');
      const fSize = safePhrase.length > 22 ? 26 : (safePhrase.length > 12 ? 32 : 42);
      return `<svg viewBox="0 0 340 180" width="100%" height="100%"><rect width="340" height="180" fill="#F4F1EA"/><path d="M18 44 Q90 24 170 48 T322 38 M20 144 Q110 124 205 148 T322 136" stroke="#E0D9CE" stroke-width="7" fill="none" stroke-linecap="round"/><text x="170" y="102" text-anchor="middle" font-family="Aref Ruqaa, serif" font-weight="700" font-size="${fSize}" fill="${a.ink}" style="filter:drop-shadow(1px 2px 1px rgba(0,0,0,0.22));">${safePhrase}</text></svg>`;
    }

    function computePrice() {
      const a = state.atel;
      const area = (a.w * a.h) / 10000;
      const mult = a.col === 'set' ? 1.18 : (a.col === 'calligraphy' ? 1.12 : 1.0);
      return Math.round((1450 + area * 2350 * mult) / 50) * 50 + (a.giftWrap ? 250 : 0);
    }

    function updateAtelier() {
      const a = state.atel;
      if (a.wallPhoto) {
        $('roomStage').style.background = `url(${a.wallPhoto}) center/cover no-repeat`;
      } else {
        $('roomStage').style.background = a.wall;
      }
      $('wallName').textContent = a.wallName;
      $('inkName').textContent = a.inkName;
      $('wVal').textContent = a.w + ' سم';
      $('hVal').textContent = a.h + ' سم';
      $('phraseGroup').style.display = a.col === 'calligraphy' ? 'block' : 'none';
      const fr = $('liveFrame');
      fr.style.width = Math.min(Math.round(a.w * 1.95), 420) + 'px';
      fr.style.height = Math.min(Math.round(a.h * 1.95), 255) + 'px';
      fr.style.borderWidth = a.frameBw + 'px';
      fr.style.borderColor = a.frameBw === 0 ? 'transparent' : a.frameColor;
      $('frameName').textContent = a.frameName;
      $('roomLight').style.background = a.light === 'spot'
        ? 'radial-gradient(circle at 50% 18%, rgba(255,236,198,0.34), rgba(8,26,23,0.58) 72%)'
        : 'linear-gradient(120deg, rgba(255,250,240,0.3) 0%, rgba(13,38,34,0.08) 100%)';
      fr.style.boxShadow = a.light === 'spot' ? '0 26px 46px rgba(5,16,14,0.55)' : '14px 20px 32px rgba(13,38,34,0.22)';
      $('stageBadge').textContent = `${a.w} × ${a.h} سم · ${a.inkName}`;
      $('liveCanvas').innerHTML = renderLiveArt();
      $('priceOut').textContent = fmt(computePrice());
    }

    function updateDm() {
      const d = state.dm;
      $('dmPreview').textContent = `أهلاً Deloura Arts، حابب أطلب (${d.type}) مناسبة (${d.occ}) بمقاس (${d.sz}). ممكن نبدأ تنسيق الألوان وتأكيد الميعاد؟`;
    }

    function addBag(item) { state.bag.push(item); $('bagCount').textContent = state.bag.length; renderBag(); toast(`تمت إضافة "${item.title}" لطلباتك.`); }
    function renderBag() {
      const b = $('bagBody'), f = $('bagFoot');
      if (!state.bag.length) { b.innerHTML = `<p style="text-align:center; color:var(--ink-muted); padding-block:36px;">سلة طلباتك فارغة.</p>`; f.innerHTML = ''; return; }
      const sum = state.bag.reduce((t, i) => t + i.price, 0);
      b.innerHTML = state.bag.map((i, idx) => `<div style="border-bottom:1px solid var(--line-dark); padding-block:12px; display:flex; justify-content:space-between; gap:10px;"><div><strong>${i.title}</strong><div style="font-size:12px; color:var(--ink-muted);">${i.meta}</div><div class="tabular" style="color:var(--emerald-glaze); font-weight:700;">${fmt(i.price)}</div></div><button type="button" class="btn-mat-outline" data-del="${idx}" style="padding:4px 10px; height:fit-content;">حذف</button></div>`).join('');
      const summary = 'أهلاً Deloura Arts، طلبي المخصص:\n' + state.bag.map(i => `- ${i.title} (${i.meta}): ${fmt(i.price)}`).join('\n') + `\nالإجمالي: ${fmt(sum)}`;
      f.innerHTML = `<div style="display:flex; justify-content:space-between; margin-bottom:10px;"><strong>الإجمالي</strong><strong class="tabular" style="color:var(--emerald-glaze);">${fmt(sum)}</strong></div><button type="button" class="btn-forest" id="bagCopyDm" style="width:100%;">إرسال الطلب على واتساب 01066167380</button>`;
      $('bagCopyDm').addEventListener('click', () => {
        copyTextSafe(summary);
        window.open('https://wa.me/201066167380?text=' + encodeURIComponent(summary), '_blank', 'noopener');
        toast('تم فتح واتساب Deloura Arts بتفاصيل طلبك كاملة.');
      });
    }

    function setLang(L) {
      state.lang = L; document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
      $('langBtn').textContent = L === 'ar' ? 'EN' : 'عربي';
      document.querySelectorAll('[data-i18n]').forEach(el => { if (I18N[L][el.dataset.i18n]) el.innerHTML = I18N[L][el.dataset.i18n]; });
    }

    document.addEventListener('click', e => {
      const fb = e.target.closest('.f-btn');
      if (fb) { document.querySelectorAll('.f-btn').forEach(x=>x.classList.remove('active')); fb.classList.add('active'); state.filter = fb.dataset.f; renderGallery(); }
      const ad = e.target.closest('[data-add]');
      if (ad) { const x = WORKS.find(i => i.id === ad.dataset.add); if (x) addBag({ title: x.title, meta: x.size, price: x.price }); }
      const st = e.target.closest('.scan-tab');
      if (st) { document.querySelectorAll('.scan-tab').forEach(x=>x.classList.remove('active')); st.classList.add('active'); setScan(Number(st.dataset.v)); }
      const cc = e.target.closest('#colChips .ch-btn');
      if (cc) { document.querySelectorAll('#colChips .ch-btn').forEach(x=>x.classList.remove('active')); cc.classList.add('active'); state.atel.col = cc.dataset.col; updateAtelier(); }
      const pr = e.target.closest('.preset-btn');
      if (pr) { $('phraseInput').value = pr.dataset.p; state.atel.phrase = pr.dataset.p; updateAtelier(); }
      const ik = e.target.closest('#inkSwatches .sw-btn');
      if (ik) { document.querySelectorAll('#inkSwatches .sw-btn').forEach(x=>x.classList.remove('active')); ik.classList.add('active'); state.atel.ink = ik.dataset.c; state.atel.inkName = ik.dataset.n; updateAtelier(); }
      const wl = e.target.closest('#wallSwatches .sw-btn');
      if (wl) { document.querySelectorAll('#wallSwatches .sw-btn').forEach(x=>x.classList.remove('active')); wl.classList.add('active'); state.atel.wall = wl.dataset.w; state.atel.wallName = wl.dataset.n; updateAtelier(); }
      const lt = e.target.closest('#lightChips .ch-btn');
      if (lt) { document.querySelectorAll('#lightChips .ch-btn').forEach(x=>x.classList.remove('active')); lt.classList.add('active'); state.atel.light = lt.dataset.l; updateAtelier(); }
      const dp = e.target.closest('.dm-pill');
      if (dp) { dp.parentElement.querySelectorAll('.dm-pill').forEach(x=>x.classList.remove('active')); dp.classList.add('active'); state.dm[dp.parentElement.dataset.k] = dp.dataset.v; updateDm(); }
      const dl = e.target.closest('[data-del]');
      if (dl) { state.bag.splice(Number(dl.dataset.del), 1); $('bagCount').textContent = state.bag.length; renderBag(); }
    });

    $('soundBtn').addEventListener('click', toggleSound);
    $('langBtn').addEventListener('click', () => setLang(state.lang === 'ar' ? 'en' : 'ar'));
    $('heroSpotBtn').addEventListener('click', () => {
      const ev = $('heroPlate').classList.toggle('evening');
      $('heroLightTxt').textContent = ev ? 'إضاءة جاليري مسائية مركّزة' : 'ضوء النهار الطبيعي على الملمس الأبيض';
      $('heroSpotBtn').textContent = ev ? 'ضوء النهار' : 'إضاءة جاليري مسائية';
    });
    $('scanRange').addEventListener('input', e => setScan(Number(e.target.value)));
    $('phraseInput').addEventListener('input', e => { state.atel.phrase = e.target.value; updateAtelier(); });
    $('wRange').addEventListener('input', e => { state.atel.w = Number(e.target.value); updateAtelier(); });
    $('hRange').addEventListener('input', e => { state.atel.h = Number(e.target.value); updateAtelier(); });

    $('addCustomBtn').addEventListener('click', () => {
      const a = state.atel;
      addBag({ title: a.col === 'calligraphy' ? `لوحة: ${a.phrase}` : `قطعة ديلورا (${a.col})`, meta: `${a.w}×${a.h} سم · ${a.inkName}`, price: computePrice() });
    });
    $('copyOrderDm').addEventListener('click', () => {
      const a = state.atel;
      const txt = `أهلاً Deloura Arts، صممت قطعة في استوديو ديلورا:\n- النوع: ${a.col}\n- العبارة: ${a.phrase}\n- اللون: ${a.inkName}\n- البرواز: ${a.frameName}\n- المقاس: ${a.w}×${a.h} سم${a.giftWrap ? '\n- مع تغليف إهداء ساتان وكارت بخط اليد' : ''}\n- التقدير: ${fmt(computePrice())}`;
      copyTextSafe(txt);
      window.open('https://wa.me/201066167380?text=' + encodeURIComponent(txt), '_blank', 'noopener');
      toast('تم فتح واتساب Deloura Arts بمواصفات لوحتك.');
    });
    $('copyAndOpenDm').addEventListener('click', () => {
      copyTextSafe($('dmPreview').textContent);
      window.open('https://www.instagram.com/deloura.arts/', '_blank', 'noopener');
      toast('تم نسخ الرسالة وفتح حساب @deloura.arts.');
    });
    $('copyOnlyDm').addEventListener('click', () => {
      copyTextSafe($('dmPreview').textContent);
      toast('تم نسخ رسالة الطلب بنجاح.');
    });

    $('openBagBtn').addEventListener('click', () => { renderBag(); $('backdrop').classList.add('open'); $('bagDrawer').classList.add('open'); });
    const closeB = () => { $('backdrop').classList.remove('open'); $('bagDrawer').classList.remove('open'); };
    $('closeBagBtn').addEventListener('click', closeB);
    $('backdrop').addEventListener('click', closeB);
    $('fabBtn').addEventListener('click', () => $('fabMenu').classList.toggle('open'));
    $('mobBtn').addEventListener('click', () => $('navLinks').classList.toggle('open'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeB(); $('fabMenu').classList.remove('open'); } });
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      $('scrollFill').style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    }, { passive: true });

    
    // Robust clipboard helper with execCommand fallback
    function copyTextSafe(str) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(str).catch(() => fallbackCopy(str));
      } else { fallbackCopy(str); }
    }
    function fallbackCopy(str) {
      const ta = document.createElement('textarea'); ta.value = str; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch(_){} document.body.removeChild(ta);
    }

    // 3D Specular Glaze Tilt on Hero Plate
    const heroPlate = $('heroPlate'), heroSheen = $('heroSheen');
    if (heroPlate && heroSheen) {
      heroPlate.addEventListener('mousemove', e => {
        const r = heroPlate.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const rx = (0.5 - y) * 7;
        const ry = (x - 0.5) * 8;
        heroPlate.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        heroSheen.style.setProperty('--mx', Math.round(x * 100) + '%');
        heroSheen.style.setProperty('--my', Math.round(y * 100) + '%');
      });
      heroPlate.addEventListener('mouseleave', () => { heroPlate.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'; });
    }

    // Frame finish selector
    document.addEventListener('click', e => {
      const fc = e.target.closest('#frameChips .ch-btn');
      if (fc) {
        document.querySelectorAll('#frameChips .ch-btn').forEach(x => x.classList.remove('active'));
        fc.classList.add('active');
        state.atel.frameColor = fc.dataset.fr;
        state.atel.frameName = fc.dataset.fn;
        state.atel.frameBw = Number(fc.dataset.bw);
        updateAtelier();
      }
      const rv = e.target.closest('[data-preset-rev]');
      if (rv) {
        const [col, phrase, ink, inkName, wall, wallName, w, h] = rv.dataset.presetRev.split('|');
        state.atel.col = col; state.atel.phrase = phrase; state.atel.ink = ink; state.atel.inkName = inkName;
        state.atel.wall = wall; state.atel.wallName = wallName; state.atel.w = Number(w); state.atel.h = Number(h);
        $('phraseInput').value = phrase; $('wRange').value = w; $('hRange').value = h;
        document.querySelectorAll('#colChips .ch-btn').forEach(x => x.classList.toggle('active', x.dataset.col === col));
        updateAtelier();
        document.getElementById('atelier').scrollIntoView({ behavior: 'smooth' });
        toast('تم تحميل تنسيق العميل في الاستوديو المباشر.');
      }
    });

    // Gift wrap toggle
    $('giftWrapChk').addEventListener('change', e => { state.atel.giftWrap = e.target.checked; updateAtelier(); });

    // Local wall photo preview (100% client-side FileReader)
    $('wallPhotoInput').addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        state.atel.wallPhoto = ev.target.result;
        $('clearWallPhoto').style.display = 'inline-flex';
        updateAtelier();
        toast('تم تحميل صورة حيطتك — حرّك المقاسات والبرواز بحرية!');
      };
      reader.readAsDataURL(file);
    });
    $('clearWallPhoto').addEventListener('click', () => {
      state.atel.wallPhoto = null;
      $('wallPhotoInput').value = '';
      $('clearWallPhoto').style.display = 'none';
      updateAtelier();
    });

    // Satin Drape Unveiling slider
    function setUnveil(pct) {
      $('satinCurtain').style.transform = `translateX(${pct}%) skewX(${Math.round(pct * 0.08)}deg)`;
      $('unveilRange').value = pct;
    }
    $('unveilRange').addEventListener('input', e => setUnveil(Number(e.target.value)));
    $('unveilAutoBtn').addEventListener('click', () => { setUnveil(100); toast('تم كشف قطعة Deloura Arts بالكامل.'); });
    $('unveilResetBtn').addEventListener('click', () => setUnveil(18));
    setUnveil(18);


    
    // WhatsApp direct send from 3-step concierge
    if ($('sendWaDm')) {
      $('sendWaDm').addEventListener('click', () => {
        const msg = $('dmPreview').textContent;
        copyTextSafe(msg);
        window.open('https://wa.me/201066167380?text=' + encodeURIComponent(msg), '_blank', 'noopener');
        toast('تم فتح واتساب Deloura Arts برسالتك المجهزة.');
      });
    }

    // 1. Sculpted Opening Silk Curtain Dismiss
    window.addEventListener('load', () => {
      setTimeout(() => { const c = $('introCurtain'); if (c) c.classList.add('done'); }, 650);
    });
    setTimeout(() => { const c = $('introCurtain'); if (c) c.classList.add('done'); }, 1400);

    // 2. Ambient Floating Gold-Leaf & Mineral Quartz Dust Canvas
    (function initDust() {
      const cvs = $('dustCanvas');
      if (!cvs || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const ctx = cvs.getContext('2d');
      let W = 0, H = 0, mx = -999, my = -999;
      const pts = Array.from({ length: 44 }, () => ({
        x: Math.random(), y: Math.random(),
        r: 0.9 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.00022,
        vy: -0.00012 - Math.random() * 0.00028,
        a: 0.25 + Math.random() * 0.55,
        gold: Math.random() > 0.38
      }));
      function resize() {
        const rect = cvs.parentElement.getBoundingClientRect();
        W = cvs.width = rect.width || window.innerWidth;
        H = cvs.height = rect.height || 640;
      }
      resize();
      window.addEventListener('resize', resize, { passive: true });
      cvs.parentElement.addEventListener('mousemove', e => {
        const r = cvs.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
      }, { passive: true });
      cvs.parentElement.addEventListener('mouseleave', () => { mx = -999; my = -999; });
      function tick() {
        ctx.clearRect(0, 0, W, H);
        for (const p of pts) {
          p.x += p.vx; p.y += p.vy;
          if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
          if (p.x < -0.05) p.x = 1.05; if (p.x > 1.05) p.x = -0.05;
          let px = p.x * W, py = p.y * H;
          const dx = px - mx, dy = py - my, dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) { px += (dx / dist) * 14; py += (dy / dist) * 14; }
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.gold ? `rgba(214,183,136,${p.a})` : `rgba(246,243,238,${p.a * 0.7})`;
          ctx.fill();
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    })();

    // 3. Museum Spotlight Cursor Halo on Dark Chapters
    const halo = $('cursorHalo');
    if (halo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.addEventListener('mousemove', e => {
        halo.style.left = e.clientX + 'px';
        halo.style.top = e.clientY + 'px';
        const darkSec = e.target.closest('.hero, .chap-blueprint, .chap-unveil, .chap-deep, footer');
        document.body.classList.toggle('dark-hover', Boolean(darkSec));
      }, { passive: true });
    }

    // 4. Magnetic Subtle Pull on Primary Buttons
    document.querySelectorAll('.btn-champagne, .btn-wa, .fab-btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.14;
        const y = (e.clientY - r.top - r.height / 2) * 0.18;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });

    // 5. Scroll-Choreographed Staggered Reveals + SVG Flourish Draw
    function initReveals() {
      const targets = document.querySelectorAll('section h2, .aud-box, .tl-item, .rev-card, .dm-card, .unveil-stage, .flourish-wrap');
      targets.forEach((el, idx) => {
        if (!el.classList.contains('flourish-wrap')) {
          el.classList.add('reveal-el');
          el.style.transitionDelay = ((idx % 4) * 70) + 'ms';
        }
      });
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
          entries.forEach(en => {
            if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); }
          });
        }, { threshold: 0.12 });
        targets.forEach(el => io.observe(el));
      } else {
        targets.forEach(el => el.classList.add('in-view'));
      }
    }
    initReveals();

    // 6. Subtle 3D Tilt on Gallery Cards
    document.addEventListener('mousemove', e => {
      const card = e.target.closest('.mat-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      const rx = ((0.5 - (e.clientY - r.top) / r.height) * 5).toFixed(2);
      const ry = (((e.clientX - r.left) / r.width - 0.5) * 6).toFixed(2);
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    }, { passive: true });
    document.addEventListener('mouseout', e => {
      const card = e.target.closest('.mat-card');
      if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
    });


    
    /* ============================================================
       BEAST MODE ENGINES (ALL 10 FEATURES — REAL & INTERACTIVE)
       ============================================================ */

    // --- #1 & #3: REAL-TIME HEIGHTMAP PLASTER SCULPTING + FLUID EMERALD GLAZE ---
    (function initSculptLab() {
      const cvs = $('sculptCanvas');
      if (!cvs) return;
      const ctx = cvs.getContext('2d');
      const W = 240, H = 140;
      const heightMap = new Float32Array(W * H);
      const glazeMap = new Float32Array(W * H);
      const imgData = ctx.createImageData(W, H);
      const off = document.createElement('canvas'); off.width = W; off.height = H;
      const octx = off.getContext('2d');
      let mode = 'plaster', brush = 26, lightDeg = 45, drawing = false, lastX = -1, lastY = -1;

      function seedPlaster() {
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            const idx = y * W + x;
            const wave = Math.sin(x * 0.06 + Math.cos(y * 0.05) * 1.6) * 0.45 + Math.cos(y * 0.08 - x * 0.03) * 0.3;
            heightMap[idx] = wave * 2.2;
            glazeMap[idx] = (Math.abs(y - H * 0.5 + Math.sin(x * 0.05) * 18) < 7) ? 0.65 : 0;
          }
        }
        renderSculpt();
      }

      function renderSculpt() {
        const rad = lightDeg * Math.PI / 180;
        const lx = Math.cos(rad), ly = Math.sin(rad), lz = 0.72;
        const d = imgData.data;
        for (let y = 1; y < H - 1; y++) {
          for (let x = 1; x < W - 1; x++) {
            const i = y * W + x;
            const dx = (heightMap[i + 1] - heightMap[i - 1]) * 1.4;
            const dy = (heightMap[i + W] - heightMap[i - W]) * 1.4;
            const len = Math.sqrt(dx * dx + dy * dy + 1);
            const nx = -dx / len, ny = -dy / len, nz = 1 / len;
            const diff = Math.max(0.28, nx * lx + ny * ly + nz * lz);
            const gl = Math.min(1, glazeMap[i]);
            // Specular highlight for glossy emerald glaze
            const hx = lx, hy = ly, hz = lz + 1;
            const hlen = Math.hypot(hx, hy, hz);
            const spec = gl > 0.05 ? Math.pow(Math.max(0, (nx * hx + ny * hy + nz * hz) / hlen), 22) * gl * 185 : 0;
            // Base warm alabaster plaster (#ECE7DE) blended with glossy emerald glaze (#0E564B)
            const rBase = 236 * (1 - gl) + 14 * gl;
            const gBase = 231 * (1 - gl) + 86 * gl;
            const bBase = 222 * (1 - gl) + 75 * gl;
            const p = i * 4;
            d[p] = Math.min(255, rBase * diff + spec * 0.92);
            d[p + 1] = Math.min(255, gBase * diff + spec);
            d[p + 2] = Math.min(255, bBase * diff + spec * 0.95);
            d[p + 3] = 255;
          }
        }
        octx.putImageData(imgData, 0, 0);
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(off, 0, 0, cvs.width, cvs.height);
      }

      function paint(clientX, clientY) {
        const r = cvs.getBoundingClientRect();
        const cx = ((clientX - r.left) / r.width) * W;
        const cy = ((clientY - r.top) / r.height) * H;
        const rad = Math.max(3, brush * 0.28);
        const x0 = Math.max(1, Math.floor(cx - rad)), x1 = Math.min(W - 2, Math.ceil(cx + rad));
        const y0 = Math.max(1, Math.floor(cy - rad)), y1 = Math.min(H - 2, Math.ceil(cy + rad));
        for (let y = y0; y <= y1; y++) {
          for (let x = x0; x <= x1; x++) {
            const dist = Math.hypot(x - cx, y - cy);
            if (dist < rad) {
              const f = Math.cos((dist / rad) * Math.PI * 0.5);
              const i = y * W + x;
              if (mode === 'plaster') heightMap[i] = Math.min(14, heightMap[i] + f * 1.4);
              else if (mode === 'carve') heightMap[i] = Math.max(-10, heightMap[i] - f * 1.4);
              else { glazeMap[i] = Math.min(1, glazeMap[i] + f * 0.45); heightMap[i] = Math.min(15, heightMap[i] + f * 0.7); }
            }
          }
        }
        renderSculpt();
      }

      cvs.addEventListener('pointerdown', e => { drawing = true; cvs.setPointerCapture(e.pointerId); paint(e.clientX, e.clientY); });
      cvs.addEventListener('pointermove', e => { if (drawing) paint(e.clientX, e.clientY); });
      cvs.addEventListener('pointerup', () => { drawing = false; });
      cvs.addEventListener('pointercancel', () => { drawing = false; });

      document.querySelectorAll('[data-smode]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-smode]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          mode = btn.dataset.smode;
          $('sculptModeLbl').textContent = mode === 'glaze' ? 'وضع سكب الجليز الزمردي السائل' : (mode === 'carve' ? 'وضع الحفر الغائر في الجبس' : 'وضع نحت الجبس الحي');
        });
      });
      $('brushRange').addEventListener('input', e => { brush = Number(e.target.value); $('brushVal').textContent = brush + ' px'; });
      $('sLightRange').addEventListener('input', e => { lightDeg = Number(e.target.value); $('sLightVal').textContent = lightDeg + '°'; $('sculptDepthLbl').textContent = 'إضاءة: ' + lightDeg + '°'; renderSculpt(); });
      $('sculptClearBtn').addEventListener('click', () => { heightMap.fill(0); glazeMap.fill(0); renderSculpt(); toast('تم تجهيز لوحة جبس ناعمة جديدة.'); });
      $('sculptOrderBtn').addEventListener('click', () => {
        const msg = 'أهلاً Deloura Arts، نحتّ ملمس جبس وجليز زمردي مخصص في مختبر النحت الحي على الموقع وحابب أنفذه بنفس الروح. ممكن نبدأ التفاصيل؟';
        copyTextSafe(msg);
        window.open('https://wa.me/201066167380?text=' + encodeURIComponent(msg), '_blank', 'noopener');
        toast('تم إرسال طلب ملمسك المنحوت لواتساب Deloura Arts.');
      });
      seedPlaster();
    })();

    // --- #2: VERLET CLOTH PHYSICS ENGINE FOR OLIVE SATIN UNVEILING ---
    (function initClothPhysics() {
      const cvs = $('clothCanvas');
      if (!cvs) return;
      const ctx = cvs.getContext('2d');
      const COLS = 18, ROWS = 11;
      let W = 600, H = 375, pts = [], dragging = null, pullOffset = 0;

      function buildMesh() {
        const rect = cvs.parentElement.getBoundingClientRect();
        W = cvs.width = Math.max(320, Math.round(rect.width || 600));
        H = cvs.height = Math.max(200, Math.round(rect.height || 375));
        pts = [];
        const sx = W / (COLS - 1), sy = H / (ROWS - 1);
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const x = c * sx, y = r * sy;
            pts.push({ x, y, ox: x, oy: y, pinned: r === 0, baseX: x, baseY: y });
          }
        }
      }
      buildMesh();
      window.addEventListener('resize', buildMesh, { passive: true });

      function step() {
        const sx = W / (COLS - 1), sy = H / (ROWS - 1);
        const t = performance.now() * 0.0018;
        for (const p of pts) {
          if (p.pinned) continue;
          const vx = (p.x - p.ox) * 0.965;
          const vy = (p.y - p.oy) * 0.965;
          p.ox = p.x; p.oy = p.y;
          p.x += vx + Math.sin(t + p.y * 0.02) * 0.08;
          p.y += vy + 0.36;
        }
        for (let it = 0; it < 4; it++) {
          for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
              const p1 = pts[r * COLS + c];
              if (c < COLS - 1) {
                const p2 = pts[r * COLS + c + 1];
                const dx = p2.x - p1.x, dy = p2.y - p1.y, dist = Math.hypot(dx, dy) || 1;
                const diff = (sx - dist) / dist * 0.5;
                if (!p1.pinned) { p1.x -= dx * diff; p1.y -= dy * diff; }
                if (!p2.pinned) { p2.x += dx * diff; p2.y += dy * diff; }
              }
              if (r < ROWS - 1) {
                const p2 = pts[(r + 1) * COLS + c];
                const dx = p2.x - p1.x, dy = p2.y - p1.y, dist = Math.hypot(dx, dy) || 1;
                const diff = (sy - dist) / dist * 0.5;
                if (!p1.pinned) { p1.x -= dx * diff; p1.y -= dy * diff; }
                if (!p2.pinned) { p2.x += dx * diff; p2.y += dy * diff; }
              }
            }
          }
        }
        ctx.clearRect(0, 0, W, H);
        for (let r = 0; r < ROWS - 1; r++) {
          for (let c = 0; c < COLS - 1; c++) {
            const a = pts[r * COLS + c], b = pts[r * COLS + c + 1], d = pts[(r + 1) * COLS + c], e = pts[(r + 1) * COLS + c + 1];
            const shade = Math.max(0.65, Math.min(1.28, 1 + (b.y - a.y) * 0.015 + (d.x - a.x) * 0.012));
            const R = Math.round(62 * shade), G = Math.round(70 * shade), B = Math.round(52 * shade);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(e.x, e.y); ctx.lineTo(d.x, d.y);
            ctx.closePath();
            ctx.fillStyle = `rgb(${R},${G},${B})`;
            ctx.fill();
          }
        }
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);

      function getPos(e) {
        const r = cvs.getBoundingClientRect();
        return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
      }
      cvs.addEventListener('pointerdown', e => {
        const pos = getPos(e);
        let best = null, minD = 90;
        for (const p of pts) { const d = Math.hypot(p.x - pos.x, p.y - pos.y); if (d < minD) { minD = d; best = p; } }
        if (best) { dragging = best; cvs.setPointerCapture(e.pointerId); }
      });
      cvs.addEventListener('pointermove', e => {
        if (!dragging) return;
        const pos = getPos(e);
        dragging.x = pos.x; dragging.y = pos.y; dragging.ox = pos.x; dragging.oy = pos.y;
      });
      cvs.addEventListener('pointerup', () => { dragging = null; });

      // Sync existing slider & buttons with Verlet cloth pins!
      function slideCloth(pct) {
        pullOffset = pct;
        for (let c = 0; c < COLS; c++) {
          const topP = pts[c];
          if (!topP) continue;
          const targetX = topP.baseX + (pct / 100) * W * 1.04;
          topP.x = targetX; topP.ox = targetX;
          topP.pinned = pct < 98;
        }
      }
      $('unveilRange').addEventListener('input', e => slideCloth(Number(e.target.value)));
      $('unveilAutoBtn').addEventListener('click', () => {
        pts.forEach(p => { p.pinned = false; p.ox -= 12; });
        $('unveilRange').value = 100;
        toast('انسدلت ستارة الساتان الزيتوني بفيزياء حقيقية!');
      });
      $('unveilResetBtn').addEventListener('click', () => { buildMesh(); $('unveilRange').value = 0; });
    })();

    // --- #4: GYROSCOPE TILT-TO-GLAZE SPECULAR PHYSICS ---
    (function initGyroGlaze() {
      const btn = $('gyroBtn');
      if (!btn) return;
      let active = false;
      function onOrient(ev) {
        if (!active) return;
        const g = Math.max(-35, Math.min(35, ev.gamma || 0));
        const b = Math.max(-35, Math.min(35, (ev.beta || 45) - 45));
        const plate = $('heroPlate'), sheen = $('heroSheen');
        if (plate && sheen) {
          plate.style.transform = `perspective(900px) rotateX(${(-b * 0.2).toFixed(1)}deg) rotateY(${(g * 0.24).toFixed(1)}deg)`;
          sheen.style.opacity = '1';
          sheen.style.setProperty('--mx', Math.round(50 + g * 1.2) + '%');
          sheen.style.setProperty('--my', Math.round(50 + b * 1.2) + '%');
        }
      }
      btn.addEventListener('click', () => {
        active = !active;
        btn.classList.toggle('on', active);
        if (active && typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
          DeviceOrientationEvent.requestPermission().then(res => {
            if (res === 'granted') window.addEventListener('deviceorientation', onOrient);
          }).catch(() => {});
        } else if (active) {
          window.addEventListener('deviceorientation', onOrient);
        }
        toast(active ? 'لمعة الجيروسكوب مفعّلة — ميّل موبايلك أو حرّك الماوس فوق اللوحة.' : 'تم إيقاف الجيروسكوب.');
      });
    })();

    // --- #5: 24-HOUR SUN-PATH CINEMA ROOM ---
    (function initSunPath() {
      const rng = $('sunHourRange'), stage = $('sunStage'), beam = $('sunBeam'), fr = $('sunFrame'), clk = $('sunClock'), lbl = $('sunPhaseLbl');
      if (!rng || !stage) return;
      function updateSun(h) {
        const hh = Math.floor(h), mm = (h % 1) ? '30' : '00';
        clk.textContent = String(hh).padStart(2, '0') + ':' + mm;
        rng.value = h;
        let bg, bGrad, sh, phase;
        if (h < 9) {
          phase = 'ضوء الفجر البارد الناعم'; bg = 'linear-gradient(160deg, #DDE6EA 0%, #C6D3D8 100%)';
          bGrad = 'linear-gradient(115deg, rgba(220,240,255,0.45) 0%, transparent 62%)'; sh = '24px 18px 34px rgba(15,35,45,0.22)';
        } else if (h < 15.5) {
          phase = 'شمس الظهر الحادة وظلال النحت'; bg = 'linear-gradient(160deg, #F3EEE4 0%, #E5DDD0 100%)';
          const sx = Math.round((13 - h) * 8);
          bGrad = `radial-gradient(circle at ${50 + sx * 2}% 8%, rgba(255,252,240,0.65), transparent 68%)`; sh = `${sx}px 24px 36px rgba(12,35,30,0.28)`;
        } else if (h < 19) {
          phase = 'الساعة الذهبية (غروب دافي)'; bg = 'linear-gradient(145deg, #D9B48F 0%, #9E7254 100%)';
          bGrad = 'linear-gradient(245deg, rgba(255,196,120,0.52) 0%, transparent 66%)'; sh = '-28px 22px 42px rgba(45,20,8,0.42)';
        } else {
          phase = 'سبوت لايت جاليري ليلي درامي'; bg = 'linear-gradient(180deg, #0D221D 0%, #071310 100%)';
          bGrad = 'radial-gradient(circle at 50% 10%, rgba(255,232,184,0.34), rgba(5,14,12,0.72) 70%)'; sh = '0px 30px 58px rgba(0,0,0,0.75)';
        }
        stage.style.background = bg; beam.style.background = bGrad; fr.style.boxShadow = sh; lbl.textContent = phase;
      }
      rng.addEventListener('input', e => updateSun(Number(e.target.value)));
      document.querySelectorAll('[data-sh]').forEach(b => b.addEventListener('click', () => {
        document.querySelectorAll('[data-sh]').forEach(x => x.classList.remove('active'));
        b.classList.add('active'); updateSun(Number(b.dataset.sh));
      }));
      updateSun(13);
    })();

    // --- #6: VOICE-TO-RELIEF ACOUSTIC SCULPTURE ---
    (function initVoiceRelief() {
      const cvs = $('voiceCanvas');
      if (!cvs) return;
      const ctx = cvs.getContext('2d');
      let bars = Array.from({ length: 48 }, (_, i) => 0.2 + Math.abs(Math.sin(i * 0.34)) * 0.65);

      function drawVoice() {
        const W = cvs.width, H = cvs.height;
        ctx.fillStyle = '#F3EFE7'; ctx.fillRect(0, 0, W, H);
        // Subtle plaster texture lines
        ctx.strokeStyle = 'rgba(180,170,156,0.28)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(20, 44); ctx.quadraticCurveTo(W * 0.5, 22, W - 20, 48); ctx.stroke();
        const padX = 56, bw = (W - padX * 2) / bars.length;
        bars.forEach((v, i) => {
          const bh = Math.max(12, v * (H * 0.58));
          const x = padX + i * bw, y = (H - bh) / 2 - 14;
          ctx.fillStyle = 'rgba(12,35,30,0.22)';
          ctx.fillRect(x + 3, y + 4, bw * 0.56, bh);
          const gr = ctx.createLinearGradient(x, y, x, y + bh);
          gr.addColorStop(0, '#1B7466'); gr.addColorStop(0.5, '#0F5249'); gr.addColorStop(1, '#0A3832');
          ctx.fillStyle = gr;
          ctx.fillRect(x, y, bw * 0.56, bh);
          ctx.fillStyle = 'rgba(255,250,240,0.45)';
          ctx.fillRect(x + 1, y + 2, 2, bh * 0.35);
        });
        const label = ($('voiceLabelInput').value || 'بصمة صوتك').trim();
        ctx.fillStyle = '#18362F'; ctx.font = '700 22px "Aref Ruqaa", serif'; ctx.textAlign = 'center';
        ctx.fillText(label, W / 2, H - 24);
      }

      $('voiceLabelInput').addEventListener('input', drawVoice);
      $('voiceDemoBtn').addEventListener('click', () => {
        bars = Array.from({ length: 48 }, (_, i) => 0.14 + Math.random() * 0.78 * Math.sin((i / 48) * Math.PI));
        drawVoice();
        $('voiceStatus').textContent = 'تم توليد تكوين نحتي جديد لبصمة الصوت.';
      });
      $('voiceRecBtn').addEventListener('click', async () => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          $('voiceDemoBtn').click(); toast('المايك غير متاح هنا — تم توليد موجة إهداء حيّة بديلة.'); return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const ac = new (window.AudioContext || window.webkitAudioContext)();
          const srcNode = ac.createMediaStreamSource(stream);
          const an = ac.createAnalyser(); an.fftSize = 128; srcNode.connect(an);
          const data = new Uint8Array(an.frequencyBinCount);
          $('voiceStatus').textContent = '● جاري التسجيل لمدة 3 ثواني... تكلّم الآن';
          const iv = setInterval(() => {
            an.getByteFrequencyData(data);
            bars = Array.from({ length: 48 }, (_, i) => Math.max(0.12, (data[i % data.length] || 20) / 255));
            drawVoice();
          }, 90);
          setTimeout(() => {
            clearInterval(iv); stream.getTracks().forEach(t => t.stop()); ac.close().catch(()=>{});
            $('voiceStatus').textContent = '✓ تم تحويل بصمة صوتك للوحة نحتية جاهزة للتنفيذ!';
            toast('تم التقاط بصمة صوتك بنجاح.');
          }, 3000);
        } catch(_) {
          $('voiceDemoBtn').click();
          toast('تم توليد موجة إهداء حيّة لعدم تفعيل الميكروفون.');
        }
      });
      $('voiceAddBtn').addEventListener('click', () => {
        addBag({ title: 'لوحة بصمة الصوت: ' + ($('voiceLabelInput').value || 'إهداء خاص'), meta: '120×60 سم · نحت جبس + جليز زمردي', price: 3900 });
      });
      drawVoice();
    })();

    // --- #7: REFRACTIVE CRYSTAL GLASS LOUPE IN #scanner ---
    (function initGlassLoupe() {
      const box = document.querySelector('.scan-box'), loupe = $('glassLoupe'), readout = $('loupeReadout');
      if (!box || !loupe) return;
      box.addEventListener('mousemove', e => {
        const r = box.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        const pctX = (x / r.width) * 100, pctY = (y / r.height) * 100;
        const imgSrc = (pctX < Number($('scanRange').value)) ? (IMGS.IMG_MACRO || '') : (IMGS.IMG_HERO || '');
        loupe.style.display = 'block';
        loupe.style.left = x + 'px'; loupe.style.top = y + 'px';
        loupe.style.backgroundImage = `url(${imgSrc})`;
        loupe.style.backgroundSize = `${r.width * 2.8}px ${r.height * 2.8}px`;
        loupe.style.backgroundPosition = `${-x * 2.8 + 74}px ${-y * 2.8 + 74}px`;
        const mm = (4.2 + Math.abs(Math.sin(pctX * 0.14 + pctY * 0.1)) * 3.1).toFixed(1);
        const gloss = Math.round(82 + Math.abs(Math.cos(pctX * 0.08)) * 15);
        readout.textContent = `بروز: ${mm} مم · جليز ${gloss}%`;
      });
      box.addEventListener('mouseleave', () => { loupe.style.display = 'none'; });
    })();

    // --- #8: WALK-IN 3D LIVING ROOM GALLERY (THREE.JS r128) ---
    (function initThreeGallery() {
      const mount = $('threeStage');
      if (!mount || typeof THREE === 'undefined') return;
      const W = mount.clientWidth || 720, H = mount.clientHeight || 420;
      const scene = new THREE.Scene(); scene.background = new THREE.Color(0x162924);
      const camera = new THREE.PerspectiveCamera(44, W / H, 0.1, 100);
      let theta = 0, phi = 0.08, dist = 5.4, night = false;

      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(W, H); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      mount.insertBefore(renderer.domElement, mount.firstChild);

      const amb = new THREE.AmbientLight(0xfff4e4, 0.78); scene.add(amb);
      const spot = new THREE.DirectionalLight(0xffe7c2, 1.05); spot.position.set(2.5, 4.5, 4.2); scene.add(spot);

      // Room Wall & Floor
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(11, 6), new THREE.MeshStandardMaterial({ color: 0xe9e3d8, roughness: 0.92 }));
      wall.position.set(0, 1.2, -1.6); scene.add(wall);
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(11, 8), new THREE.MeshStandardMaterial({ color: 0x8f7458, roughness: 0.78 }));
      floor.rotation.x = -Math.PI / 2; floor.position.set(0, -1.4, 2); scene.add(floor);

      // Olive Velvet Sofa
      const sofaMat = new THREE.MeshStandardMaterial({ color: 0x4d5642, roughness: 0.88 });
      const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.72, 1.1), sofaMat); sofaBase.position.set(0, -1.04, -0.75); scene.add(sofaBase);
      const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.78, 0.28), sofaMat); sofaBack.position.set(0, -0.5, -1.18); scene.add(sofaBack);

      // 3D Extruded Deloura Artwork Frame
      const loader = new THREE.TextureLoader();
      const texList = [IMGS.IMG_HERO, IMGS.IMG_QUARTZ, IMGS.IMG_MACRO].map(u => loader.load(u));
      const artMat = new THREE.MeshStandardMaterial({ map: texList[0], roughness: 0.35, metalness: 0.08 });
      const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f5249, roughness: 0.42, metalness: 0.18 });
      const artBox = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.65, 0.14), [frameMat, frameMat, frameMat, frameMat, artMat, frameMat]);
      artBox.position.set(0, 0.95, -1.52); scene.add(artBox);

      let down = false, px = 0, py = 0;
      mount.addEventListener('pointerdown', e => { down = true; px = e.clientX; py = e.clientY; });
      window.addEventListener('pointerup', () => { down = false; });
      window.addEventListener('pointermove', e => {
        if (!down) return;
        theta = Math.max(-0.95, Math.min(0.95, theta + (e.clientX - px) * 0.006));
        phi = Math.max(-0.22, Math.min(0.45, phi + (e.clientY - py) * 0.004));
        px = e.clientX; py = e.clientY;
      });

      document.querySelectorAll('[data-art3d]').forEach(b => b.addEventListener('click', () => {
        document.querySelectorAll('[data-art3d]').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        artMat.map = texList[Number(b.dataset.art3d)] || texList[0]; artMat.needsUpdate = true;
      }));
      $('light3dBtn').addEventListener('click', () => {
        night = !night;
        amb.intensity = night ? 0.24 : 0.78;
        spot.intensity = night ? 1.55 : 1.05;
        wall.material.color.setHex(night ? 0x303632 : 0xe9e3d8);
        $('light3dBtn').textContent = night ? '☀️ إضاءة نهارية' : '🌙 إضاءة مسائية';
      });

      window.addEventListener('resize', () => {
        const nw = mount.clientWidth || 720, nh = mount.clientHeight || 420;
        camera.aspect = nw / nh; camera.updateProjectionMatrix(); renderer.setSize(nw, nh);
      }, { passive: true });

      // Extra 3D Architectural Furniture: Oak Table + Brass Floor Lamp
      const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.09, 0.9), new THREE.MeshStandardMaterial({ color: 0xa47d56, roughness: 0.55 }));
      tableTop.position.set(0, -1.02, 0.72); scene.add(tableTop);
      const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 2.5, 14), new THREE.MeshStandardMaterial({ color: 0xc6a77d, metalness: 0.85, roughness: 0.25 }));
      lampPole.position.set(2.45, -0.15, -1.05); scene.add(lampPole);
      const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), new THREE.MeshStandardMaterial({ color: 0xfff3d4, emissive: 0xffd28a, emissiveIntensity: 0.9 }));
      lampBulb.position.set(2.45, 1.15, -1.05); scene.add(lampBulb);
      const lampLight = new THREE.PointLight(0xffcf88, 0.95, 7); lampLight.position.set(2.45, 1.15, -0.9); scene.add(lampLight);

      let autoOrbit = true, sweepLight = true;
      if ($('autoOrbit3dBtn')) $('autoOrbit3dBtn').addEventListener('click', () => {
        autoOrbit = !autoOrbit; $('autoOrbit3dBtn').classList.toggle('active', autoOrbit);
      });
      if ($('sweepLight3dBtn')) $('sweepLight3dBtn').addEventListener('click', () => {
        sweepLight = !sweepLight; $('sweepLight3dBtn').classList.toggle('active', sweepLight);
      });
      mount.addEventListener('pointerdown', () => { autoOrbit = false; if ($('autoOrbit3dBtn')) $('autoOrbit3dBtn').classList.remove('active'); });

      function animate3D() {
        const t = performance.now() * 0.00055;
        if (autoOrbit && !down) theta = Math.sin(t) * 0.52;
        if (sweepLight) { spot.position.x = Math.sin(t * 2.1) * 3.4; spot.position.y = 4.2 + Math.cos(t * 1.6) * 0.6; }
        camera.position.x = Math.sin(theta) * dist;
        camera.position.y = 0.55 + Math.sin(phi) * 2.2;
        camera.position.z = Math.cos(theta) * dist - 1.2;
        camera.lookAt(0, 0.5, -1.5);
        renderer.render(scene, camera);
        requestAnimationFrame(animate3D);
      }
      animate3D();
    })();

    // --- #9: NFC TAP-TO-VERIFY DIGITAL TWIN PASS ---
    (function initNfcTwin() {
      const inp = $('nfcOwnerInput'), out = $('nfcOwnerOut'), phone = $('nfcPhone'), st = $('nfcStatusTxt');
      if (!inp || !phone) return;
      inp.addEventListener('input', () => { out.textContent = inp.value || 'بيت العائلة'; });
      $('nfcTapBtn').addEventListener('click', () => {
        phone.classList.remove('pinged'); void phone.offsetWidth; phone.classList.add('pinged');
        st.textContent = '✓ تم التحقق الفوري من الشريحة — قطعة أصلية من Deloura Arts';
        toast('تمت قراءة شريحة NFC الرقمية للقطعة بنجاح!');
      });
    })();

    // --- #10: INSTANT 9:16 CINEMA REEL EXPORTER ---
    (function initReelExporter() {
      const btn = $('exportReelBtn');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const c = document.createElement('canvas'); c.width = 540; c.height = 960;
        const ctx = c.getContext('2d');
        const a = state.atel;
        let f = 0, total = 90;
        function drawFrame(t) {
          ctx.fillStyle = '#0C231E'; ctx.fillRect(0, 0, 540, 960);
          const g = ctx.createRadialGradient(270 + Math.sin(t * 6) * 80, 320, 20, 270, 420, 440);
          g.addColorStop(0, 'rgba(198,167,125,0.28)'); g.addColorStop(1, 'transparent');
          ctx.fillStyle = g; ctx.fillRect(0, 0, 540, 960);
          ctx.fillStyle = '#C6A77D'; ctx.font = '700 28px "Cormorant Garamond", serif'; ctx.textAlign = 'center';
          ctx.fillText('DELOURA ARTS', 270, 110);
          ctx.fillStyle = '#F5EFE4'; ctx.font = '14px sans-serif';
          ctx.fillText('Where Art Speaks · Custom Wall Piece', 270, 140);
          // Wall + Framed Piece with smooth zoom
          const sc = 0.94 + t * 0.08;
          ctx.save(); ctx.translate(270, 470); ctx.scale(sc, sc);
          ctx.fillStyle = a.wall || '#EAE4DA'; ctx.fillRect(-220, -210, 440, 420);
          ctx.fillStyle = '#F6F3EE'; ctx.strokeStyle = a.frameColor || '#0F5249'; ctx.lineWidth = 10;
          ctx.fillRect(-175, -105, 350, 210); ctx.strokeRect(-175, -105, 350, 210);
          ctx.fillStyle = a.ink || '#0F5249'; ctx.font = '700 28px "Aref Ruqaa", serif';
          ctx.fillText(a.phrase || 'الحمد لله', 0, 10);
          ctx.restore();
          ctx.fillStyle = '#F5EFE4'; ctx.font = '700 20px sans-serif';
          ctx.fillText(`${a.w} × ${a.h} سم · ${a.inkName}`, 270, 790);
          ctx.fillStyle = '#C6A77D'; ctx.font = '700 22px sans-serif';
          ctx.fillText('WhatsApp: 01066167380  |  @deloura.arts', 270, 840);
        }

        if (typeof MediaRecorder !== 'undefined' && c.captureStream) {
          try {
            const stream = c.captureStream(30);
            const rec = new MediaRecorder(stream, { mimeType: 'video/webm' });
            const chunks = [];
            rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
            rec.onstop = () => {
              const blob = new Blob(chunks, { type: 'video/webm' });
              const url = URL.createObjectURL(blob);
              const link = document.createElement('a'); link.href = url; link.download = 'deloura-arts-reel.webm'; link.click();
              toast('تم تصدير فيديو الريل 9:16 بنجاح!');
            };
            rec.start();
            toast('جاري تصوير الريل السينمائي (3 ثواني)...');
            const timer = setInterval(() => {
              drawFrame(f / total); f++;
              if (f >= total) { clearInterval(timer); rec.stop(); }
            }, 33);
            return;
          } catch(_) {}
        }
        drawFrame(0.5);
        const link = document.createElement('a'); link.href = c.toDataURL('image/png'); link.download = 'deloura-arts-story.png'; link.click();
        toast('تم تحميل كارت ستوري 9:16 الجاهز للمشاركة!');
      });
    })();


    
    // --- ULTIMATE #11: MULTI-PIECE GALLERY WALL COMPOSER ---
    (function initWallComposer() {
      const wall = $('compWall'), rng = $('compSofaRange'), val = $('compSofaVal'), msg = $('compRatioMsg'), bar = $('compSofaBar');
      if (!wall || !rng) return;
      let count = 1, sofaCm = 260;
      function renderComp() {
        val.textContent = sofaCm + ' سم';
        const sofaPx = Math.round((sofaCm / 340) * 380);
        bar.style.width = sofaPx + 'px';
        bar.textContent = `الكنبة الزيتوني (${sofaCm} سم)`;
        let pieces = [], totalCm = 150;
        if (count === 1) {
          totalCm = Math.round((sofaCm * 0.68) / 10) * 10;
          pieces = [{ w: Math.round(sofaPx * 0.68), h: 155, img: IMGS.IMG_HERO }];
        } else if (count === 3) {
          totalCm = Math.round((sofaCm * 0.72) / 10) * 10;
          const pw = Math.round((sofaPx * 0.72 - 24) / 3);
          pieces = [
            { w: pw, h: 145, img: IMGS.IMG_QUARTZ },
            { w: pw + 18, h: 165, img: IMGS.IMG_HERO },
            { w: pw, h: 145, img: IMGS.IMG_MACRO }
          ];
        } else {
          totalCm = Math.round((sofaCm * 0.76) / 10) * 10;
          const pw = Math.round((sofaPx * 0.76 - 36) / 4);
          pieces = [
            { w: pw, h: 120, img: IMGS.IMG_QUARTZ },
            { w: pw + 10, h: 155, img: IMGS.IMG_HERO },
            { w: pw, h: 135, img: IMGS.IMG_MACRO },
            { w: pw, h: 115, img: IMGS.IMG_QUARTZ }
          ];
        }
        wall.innerHTML = pieces.map(p => `<div class="comp-piece" style="width:${p.w}px; height:${p.h}px;"><img src="${p.img}" alt="قطعة جدارية" /></div>`).join('');
        const pct = Math.round((totalCm / sofaCm) * 100);
        msg.textContent = `✓ نسبة ذهبية مثالية — إجمالي عرض الجدارية ${totalCm} سم (${pct}% من عرض الكنبة)`;
      }
      document.querySelectorAll('#compPresetRow .b-tab').forEach(b => b.addEventListener('click', () => {
        document.querySelectorAll('#compPresetRow .b-tab').forEach(x => x.classList.remove('active'));
        b.classList.add('active'); count = Number(b.dataset.cp); renderComp();
      }));
      rng.addEventListener('input', e => { sofaCm = Number(e.target.value); renderComp(); });
      $('compWaBtn').addEventListener('click', () => {
        const label = count === 1 ? 'قطعة رئيسية واحدة' : (count === 3 ? 'طقم ثلاثي متناغم' : 'جدارية 5 قطع');
        const txt = `أهلاً Deloura Arts، نسّقت (${label}) فوق كنبة طولها ${sofaCm} سم في منسّق الجدارية على الموقع. ممكن نأكد المقاسات والسعر؟`;
        copyTextSafe(txt);
        window.open('https://wa.me/201066167380?text=' + encodeURIComponent(txt), '_blank', 'noopener');
        toast('تم إرسال تنسيق الجدارية لواتساب Deloura Arts.');
      });
      renderComp();
    })();

    // --- ULTIMATE #12: SMART DECOR COLOR EXTRACTOR ---
    (function initDecorMatcher() {
      const inp = $('decorImgInput'), cvs = $('decorPreviewCanvas'), swBox = $('extractedSwatches'), rec = $('decorRecTxt');
      if (!inp || !cvs) return;
      const ctx = cvs.getContext('2d');
      let bestWall = '#EAE4DA', bestInk = '#0F5249', bestInkName = 'زمردي ديلورا';

      function drawPlaceholder() {
        const im = new Image();
        im.onload = () => ctx.drawImage(im, 0, 0, cvs.width, cvs.height);
        im.src = IMGS.IMG_HERO;
      }
      drawPlaceholder();

      function rgbHex(r, g, b) {
        return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
      }

      inp.addEventListener('change', e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
          const im = new Image();
          im.onload = () => {
            ctx.drawImage(im, 0, 0, cvs.width, cvs.height);
            const data = ctx.getImageData(0, 0, cvs.width, cvs.height).data;
            // Sample 4 quadrants for dominant room palette
            const quads = [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];
            for (let y = 0; y < cvs.height; y += 6) {
              for (let x = 0; x < cvs.width; x += 6) {
                const i = (y * cvs.width + x) * 4;
                const q = (y > cvs.height / 2 ? 2 : 0) + (x > cvs.width / 2 ? 1 : 0);
                quads[q][0] += data[i]; quads[q][1] += data[i+1]; quads[q][2] += data[i+2]; quads[q][3]++;
              }
            }
            const hexes = quads.map(q => rgbHex(q[0]/q[3], q[1]/q[3], q[2]/q[3]));
            bestWall = hexes[0];
            // Pick complementary luxury glaze based on warmth
            const avgR = quads[1][0] / quads[1][3], avgB = quads[1][2] / quads[1][3];
            if (avgR > avgB + 22) { bestInk = '#0F5249'; bestInkName = 'زمردي ديلورا'; }
            else { bestInk = '#9A7856'; bestInkName = 'برونز رملي دافي'; }
            swBox.innerHTML = hexes.map((hx, idx) => `<span class="pal-dot"><span class="pal-circle" style="background:${hx};"></span>لون ${idx+1} (${hx})</span>`).join('');
            rec.textContent = `✦ الترشيح الذكي لغرفتك: جليز (${bestInkName}) مع خلفية جبس متناغمة مع لون حيطتك (${bestWall}).`;
            toast('تم استخراج ألوان ديكور غرفتك وترشيح أنسب جليز!');
          };
          im.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });

      $('applyExtractedBtn').addEventListener('click', () => {
        state.atel.wall = bestWall; state.atel.wallName = 'لون غرفتك المستخرج';
        state.atel.ink = bestInk; state.atel.inkName = bestInkName;
        updateAtelier();
        document.getElementById('atelier').scrollIntoView({ behavior: 'smooth' });
        toast('تم تطبيق ألوان غرفتك المستخرجة مباشرة في الاستوديو!');
      });
    })();

    // --- ACTIVE CHAPTER COMPASS HIGHLIGHT ---
    (function initCompass() {
      const links = Array.from(document.querySelectorAll('#chapterCompass .cc-link'));
      if (!links.length) return;
      const secs = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
      window.addEventListener('scroll', () => {
        let cur = secs[0];
        for (const s of secs) { if (window.scrollY + 240 >= s.offsetTop) cur = s; }
        links.forEach(a => a.classList.toggle('active', cur && a.getAttribute('href') === '#' + cur.id));
      }, { passive: true });
    })();


    
    // --- V5 THREE.JS 3D FLOATING SCULPTED EMERALD & GOLD HERO BACKDROP ---
    (function initHeroThree() {
      const cvs = $('heroThreeCanvas');
      if (!cvs || typeof THREE === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const parent = cvs.parentElement;
      const W = parent.clientWidth || window.innerWidth, H = parent.clientHeight || 680;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100);
      camera.position.z = 8.5;
      const renderer = new THREE.WebGLRenderer({ canvas: cvs, alpha: true, antialias: true });
      renderer.setSize(W, H); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const amb = new THREE.AmbientLight(0xf6efe4, 0.65); scene.add(amb);
      const key = new THREE.PointLight(0xd9b982, 2.2, 24); key.position.set(5, 4, 6); scene.add(key);
      const rim = new THREE.PointLight(0x1f8a75, 2.4, 24); rim.position.set(-5, -3, 5); scene.add(rim);

      const group = new THREE.Group(); scene.add(group);
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xc6a77d, metalness: 0.88, roughness: 0.22, wireframe: false });
      const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x126658, metalness: 0.45, roughness: 0.18 });
      const wireMat = new THREE.MeshBasicMaterial({ color: 0xc6a77d, wireframe: true, transparent: true, opacity: 0.18 });

      // Sculpted Orbital Gold Torus + Faceted Emerald Shards
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.032, 16, 96), goldMat);
      ring1.rotation.set(0.65, 0.4, 0.2); group.add(ring1);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.02, 12, 96), wireMat);
      ring2.rotation.set(-0.5, 0.8, 0.3); group.add(ring2);

      const shards = [];
      const shardGeo = new THREE.OctahedronGeometry(0.32, 0);
      for (let i = 0; i < 9; i++) {
        const m = new THREE.Mesh(shardGeo, i % 2 === 0 ? emeraldMat : goldMat);
        const ang = (i / 9) * Math.PI * 2;
        const rad = 3.2 + (i % 3) * 0.9;
        m.position.set(Math.cos(ang) * rad, Math.sin(ang) * 2.1, (i % 2 ? -1.2 : 0.8));
        m.scale.setScalar(0.55 + (i % 3) * 0.35);
        group.add(m);
        shards.push({ m, ang, rad, spd: 0.2 + (i % 4) * 0.08 });
      }

      let tx = 0, ty = 0;
      window.addEventListener('mousemove', e => {
        tx = (e.clientX / window.innerWidth - 0.5) * 0.7;
        ty = (e.clientY / window.innerHeight - 0.5) * 0.5;
      }, { passive: true });
      window.addEventListener('resize', () => {
        const nw = parent.clientWidth || window.innerWidth, nh = parent.clientHeight || 680;
        camera.aspect = nw / nh; camera.updateProjectionMatrix(); renderer.setSize(nw, nh);
      }, { passive: true });

      function tickHero() {
        const t = performance.now() * 0.0007;
        ring1.rotation.z = t * 0.35; ring2.rotation.x = -0.5 + Math.sin(t * 0.5) * 0.25;
        group.rotation.y += (tx - group.rotation.y) * 0.04;
        group.rotation.x += (ty - group.rotation.x) * 0.04;
        shards.forEach(s => {
          s.m.rotation.x += 0.008; s.m.rotation.y += 0.011;
          s.m.position.y += Math.sin(t * 2 + s.ang) * 0.003;
        });
        renderer.render(scene, camera);
        requestAnimationFrame(tickHero);
      }
      tickHero();
    })();

    // --- V5 CURSOR-TRACKING CHAMPAGNE BORDER GLOW ON ALL CARDS ---
    document.addEventListener('mousemove', e => {
      const card = e.target.closest('.mat-card, .rev-card, .beast-card-dark, .beast-card-light');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--gx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--gy', (e.clientY - r.top) + 'px');
    }, { passive: true });

    // --- V5 SCROLL PARALLAX ON GIANT WATERMARK ---
    window.addEventListener('scroll', () => {
      const wm = document.querySelector('.hero-wm');
      if (wm && window.scrollY < 900) {
        wm.style.transform = `translate3d(0, ${(window.scrollY * 0.14).toFixed(1)}px, 0) scale(${(1 + window.scrollY * 0.00018).toFixed(4)})`;
      }
    }, { passive: true });


    
    // --- V6 LIVE CURATED PALETTE MOOD SWITCHER ---
    document.querySelectorAll('#themePaletteBar .mood-dot').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#themePaletteBar .mood-dot').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const m = btn.dataset.mood;
        if (m === 'emerald') document.documentElement.removeAttribute('data-mood');
        else document.documentElement.setAttribute('data-mood', m);
        const names = { emerald: 'الباليت الزمردي الملكي', travertine: 'باليت حجر الترافرتين الدافي', ivory: 'باليت الجاليري العاجي' };
        toast('تم التبديل إلى: ' + (names[m] || m));
      });
    });

    // --- V6 MUSEUM FULL-SCREEN ARTWORK LIGHTBOX ---
    (function initMuseumModal() {
      const modal = $('museumModal');
      if (!modal) return;
      let currentWork = null;
      document.addEventListener('click', e => {
        const imgBox = e.target.closest('.mat-img');
        if (!imgBox) return;
        const card = imgBox.closest('.mat-card');
        const addBtn = card && card.querySelector('[data-add]');
        const w = addBtn ? WORKS.find(x => x.id === addBtn.dataset.add) : null;
        if (!w) return;
        currentWork = w;
        $('mModalImg').src = w.img;
        $('mModalBadge').textContent = w.badge;
        $('mModalTitle').textContent = w.title;
        $('mModalSize').textContent = w.size + ' · نحت يدوي بالطلب';
        $('mModalDesc').textContent = w.desc;
        $('mModalPrice').textContent = fmt(w.price);
        modal.classList.add('open');
      });
      const closeM = () => modal.classList.remove('open');
      $('closeMuseumBtn').addEventListener('click', closeM);
      modal.addEventListener('click', e => { if (e.target === modal) closeM(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') closeM(); });
      $('mModalWaBtn').addEventListener('click', () => {
        if (!currentWork) return;
        const msg = `أهلاً Deloura Arts، حابب أطلب قطعة مشابهة لـ (${currentWork.title}) بمقاس ${currentWork.size} (${fmt(currentWork.price)}).`;
        copyTextSafe(msg);
        window.open('https://wa.me/201066167380?text=' + encodeURIComponent(msg), '_blank', 'noopener');
        toast('تم فتح واتساب Deloura Arts بتفاصيل القطعة.');
      });
    })();


    
    // --- V7 PRO: 5-MOOD ENGINE WITH LIQUID IRIS RIPPLE + LOCALSTORAGE PERSISTENCE ---
    (function initMoodPro() {
      const ripple = $('moodRipple'), lbl = $('moodLbl');
      function applyMood(m, label, cx, cy) {
        if (ripple) {
          ripple.style.setProperty('--rx', (cx || 20) + '%');
          ripple.style.setProperty('--ry', (cy || 16) + '%');
          ripple.classList.add('flash');
          setTimeout(() => ripple.classList.remove('flash'), 420);
        }
        if (m === 'emerald') document.documentElement.removeAttribute('data-mood');
        else document.documentElement.setAttribute('data-mood', m);
        if (lbl && label) lbl.textContent = label;
        document.querySelectorAll('#themePaletteBar .mood-dot').forEach(b => b.classList.toggle('active', b.dataset.mood === m));
        try { localStorage.setItem('deloura_mood', m); } catch(_) {}
      }
      document.querySelectorAll('#themePaletteBar .mood-dot').forEach(btn => {
        btn.addEventListener('click', e => {
          const cx = Math.round((e.clientX / window.innerWidth) * 100);
          const cy = Math.round((e.clientY / window.innerHeight) * 100);
          applyMood(btn.dataset.mood, btn.dataset.label, cx, cy);
        });
      });
      try {
        const saved = localStorage.getItem('deloura_mood');
        if (saved) {
          const btn = document.querySelector(`#themePaletteBar .mood-dot[data-mood="${saved}"]`);
          if (btn) applyMood(saved, btn.dataset.label, 20, 15);
        }
      } catch(_) {}
    })();

    // --- V7 PRO: MUSEUM INSPECTOR SUITE (PAN/ZOOM, SPOTLIGHT, FRAMES, PREV/NEXT) ---
    (function initMuseumPro() {
      const wrap = $('mImgWrap'), img = $('mModalImg'), zoomBtn = $('mZoomBtn'), spotBtn = $('mSpotBtn');
      if (!wrap || !img) return;
      let zoomed = false, curIdx = 0;

      function loadWorkByIdx(idx) {
        curIdx = (idx + WORKS.length) % WORKS.length;
        const w = WORKS[curIdx];
        img.src = w.img;
        $('mModalBadge').textContent = `${w.badge} · (${curIdx + 1}/${WORKS.length})`;
        $('mModalTitle').textContent = w.title;
        $('mModalSize').textContent = w.size + ' · نحت يدوي بالطلب';
        $('mModalDesc').textContent = w.desc;
        $('mModalPrice').textContent = fmt(w.price);
        zoomed = false; wrap.classList.remove('zoomed'); img.style.transform = 'scale(1)';
        if (zoomBtn) { zoomBtn.classList.remove('active'); zoomBtn.textContent = '🔍 تكبير ×2.4'; }
      }

      document.addEventListener('click', e => {
        const imgBox = e.target.closest('.mat-img');
        if (!imgBox) return;
        const card = imgBox.closest('.mat-card');
        const addBtn = card && card.querySelector('[data-add]');
        const idx = addBtn ? WORKS.findIndex(x => x.id === addBtn.dataset.add) : 0;
        loadWorkByIdx(idx >= 0 ? idx : 0);
      });

      if ($('mPrevBtn')) $('mPrevBtn').addEventListener('click', e => { e.stopPropagation(); loadWorkByIdx(curIdx - 1); });
      if ($('mNextBtn')) $('mNextBtn').addEventListener('click', e => { e.stopPropagation(); loadWorkByIdx(curIdx + 1); });

      function toggleZoom() {
        zoomed = !zoomed;
        wrap.classList.toggle('zoomed', zoomed);
        img.style.transform = zoomed ? 'scale(2.35)' : 'scale(1)';
        if (zoomBtn) { zoomBtn.classList.toggle('active', zoomed); zoomBtn.textContent = zoomed ? '🔍 إرجاع ×1' : '🔍 تكبير ×2.4'; }
      }
      if (zoomBtn) zoomBtn.addEventListener('click', e => { e.stopPropagation(); toggleZoom(); });
      img.addEventListener('click', e => { e.stopPropagation(); toggleZoom(); });
      wrap.addEventListener('mousemove', e => {
        if (!zoomed) return;
        const r = wrap.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 100;
        const py = ((e.clientY - r.top) / r.height) * 100;
        img.style.transformOrigin = `${px.toFixed(1)}% ${py.toFixed(1)}%`;
      });

      if (spotBtn) spotBtn.addEventListener('click', e => {
        e.stopPropagation();
        const on = wrap.classList.toggle('spot-on');
        spotBtn.classList.toggle('active', on);
      });

      document.querySelectorAll('[data-mfr]').forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        document.querySelectorAll('[data-mfr]').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        img.className = b.dataset.mfr;
      }));

      if ($('mModalBagBtn')) $('mModalBagBtn').addEventListener('click', () => {
        const w = WORKS[curIdx];
        if (w) addBag({ title: w.title, meta: w.size, price: w.price });
      });

      document.addEventListener('keydown', e => {
        if (!$('museumModal').classList.contains('open')) return;
        if (e.key === 'ArrowLeft') loadWorkByIdx(curIdx + 1);
        if (e.key === 'ArrowRight') loadWorkByIdx(curIdx - 1);
      });
    })();


    renderGallery(); renderBag(); updateAtelier(); updateDm(); setScan(50);
