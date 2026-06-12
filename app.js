// ===== DATA =====
const GROUPS = {
  A: { teams: [
    { name:'المكسيك', en:'Mexico', flag:'🇲🇽', conf:'CONCACAF', debut:false },
    { name:'كوريا الجنوبية', en:'South Korea', flag:'🇰🇷', conf:'AFC', debut:false },
    { name:'جنوب أفريقيا', en:'South Africa', flag:'🇿🇦', conf:'CAF', debut:false },
    { name:'تشيكيا', en:'Czechia', flag:'🇨🇿', conf:'UEFA', debut:false }
  ]},
  B: { teams: [
    { name:'كندا', en:'Canada', flag:'🇨🇦', conf:'CONCACAF', debut:false },
    { name:'سويسرا', en:'Switzerland', flag:'🇨🇭', conf:'UEFA', debut:false },
    { name:'قطر', en:'Qatar', flag:'🇶🇦', conf:'AFC', debut:false },
    { name:'البوسنة والهرسك', en:'Bosnia and Herzegovina', flag:'🇧🇦', conf:'UEFA', debut:false }
  ]},
  C: { teams: [
    { name:'البرازيل', en:'Brazil', flag:'🇧🇷', conf:'CONMEBOL', debut:false },
    { name:'المغرب', en:'Morocco', flag:'🇲🇦', conf:'CAF', debut:false },
    { name:'اسكتلندا', en:'Scotland', flag:'🏴󠁧󠁢󠁳󠁣󠁴󠁿', conf:'UEFA', debut:false },
    { name:'هايتي', en:'Haiti', flag:'🇭🇹', conf:'CONCACAF', debut:false }
  ]},
  D: { teams: [
    { name:'الولايات المتحدة', en:'USA', flag:'🇺🇸', conf:'CONCACAF', debut:false },
    { name:'أستراليا', en:'Australia', flag:'🇦🇺', conf:'AFC', debut:false },
    { name:'باراغواي', en:'Paraguay', flag:'🇵🇾', conf:'CONMEBOL', debut:false },
    { name:'تركيا', en:'Turkiye', flag:'🇹🇷', conf:'UEFA', debut:false }
  ]},
  E: { teams: [
    { name:'ألمانيا', en:'Germany', flag:'🇩🇪', conf:'UEFA', debut:false },
    { name:'الإكوادور', en:'Ecuador', flag:'🇪🇨', conf:'CONMEBOL', debut:false },
    { name:"كوت ديفوار", en:"Ivory Coast", flag:'🇨🇮', conf:'CAF', debut:false },
    { name:'كوراساو', en:'Curacao', flag:'🇨🇼', conf:'CONCACAF', debut:true }
  ]},
  F: { teams: [
    { name:'هولندا', en:'Netherlands', flag:'🇳🇱', conf:'UEFA', debut:false },
    { name:'اليابان', en:'Japan', flag:'🇯🇵', conf:'AFC', debut:false },
    { name:'تونس', en:'Tunisia', flag:'🇹🇳', conf:'CAF', debut:false },
    { name:'السويد', en:'Sweden', flag:'🇸🇪', conf:'UEFA', debut:false }
  ]},
  G: { teams: [
    { name:'بلجيكا', en:'Belgium', flag:'🇧🇪', conf:'UEFA', debut:false },
    { name:'إيران', en:'Iran', flag:'🇮🇷', conf:'AFC', debut:false },
    { name:'مصر', en:'Egypt', flag:'🇪🇬', conf:'CAF', debut:false },
    { name:'نيوزيلندا', en:'New Zealand', flag:'🇳🇿', conf:'OFC', debut:false }
  ]},
  H: { teams: [
    { name:'إسبانيا', en:'Spain', flag:'🇪🇸', conf:'UEFA', debut:false },
    { name:'أوروغواي', en:'Uruguay', flag:'🇺🇾', conf:'CONMEBOL', debut:false },
    { name:'السعودية', en:'Saudi Arabia', flag:'🇸🇦', conf:'AFC', debut:false },
    { name:'الرأس الأخضر', en:'Cape Verde', flag:'🇨🇻', conf:'CAF', debut:true }
  ]},
  I: { teams: [
    { name:'فرنسا', en:'France', flag:'🇫🇷', conf:'UEFA', debut:false },
    { name:'السنغال', en:'Senegal', flag:'🇸🇳', conf:'CAF', debut:false },
    { name:'النرويج', en:'Norway', flag:'🇳🇴', conf:'UEFA', debut:false },
    { name:'العراق', en:'Iraq', flag:'🇮🇶', conf:'AFC', debut:false }
  ]},
  J: { teams: [
    { name:'الأرجنتين', en:'Argentina', flag:'🇦🇷', conf:'CONMEBOL', debut:false },
    { name:'النمسا', en:'Austria', flag:'🇦🇹', conf:'UEFA', debut:false },
    { name:'الجزائر', en:'Algeria', flag:'🇩🇿', conf:'CAF', debut:false },
    { name:'الأردن', en:'Jordan', flag:'🇯🇴', conf:'AFC', debut:true }
  ]},
  K: { teams: [
    { name:'البرتغال', en:'Portugal', flag:'🇵🇹', conf:'UEFA', debut:false },
    { name:'كولومبيا', en:'Colombia', flag:'🇨🇴', conf:'CONMEBOL', debut:false },
    { name:'أوزبكستان', en:'Uzbekistan', flag:'🇺🇿', conf:'AFC', debut:true },
    { name:'الكونغو الديمقراطية', en:'DRC', flag:'🇨🇩', conf:'CAF', debut:false }
  ]},
  L: { teams: [
    { name:'إنجلترا', en:'England', flag:'🏴󠁧󠁢󠁥󠁮󠁧󠁿', conf:'UEFA', debut:false },
    { name:'كرواتيا', en:'Croatia', flag:'🇭🇷', conf:'UEFA', debut:false },
    { name:'بنما', en:'Panama', flag:'🇵🇦', conf:'CONCACAF', debut:false },
    { name:'غانا', en:'Ghana', flag:'🇬🇭', conf:'CAF', debut:false }
  ]}
};

const CONF_COLORS = {
  UEFA: '#4a9eff',
  CONMEBOL: '#2ecc71',
  AFC: '#e74c3c',
  CAF: '#f39c12',
  CONCACAF: '#9b59b6',
  OFC: '#1abc9c'
};

const CONF_AR = {
  UEFA: 'أوروبا',
  CONMEBOL: 'أمريكا الجنوبية',
  AFC: 'آسيا',
  CAF: 'أفريقيا',
  CONCACAF: 'أمريكا الشمالية',
  OFC: 'أوقيانوسيا'
};

const TRIVIA = [
  'هذه أكبر نسخة في تاريخ كأس العالم — 48 منتخباً يشاركون للمرة الأولى بدلاً من 32.',
  'تستضيف كأس العالم 2026 ثلاث دول في آن واحد: الولايات المتحدة، المكسيك، وكندا.',
  'ستُقام المباراة النهائية في ملعب "نيوجيرسي نيويورك" (MetLife) بتاريخ 19 يوليو 2026.',
  'الأرجنتين تدافع عن لقبها الذي حقق فيه ميسي مجده الأخير في قطر 2022.',
  'الفريق الفائز سيحصل على 50 مليون دولار — أعلى جائزة في تاريخ البطولة.',
  'دول تشارك لأول مرة: كوراساو، الرأس الأخضر، الأردن، وأوزبكستان.',
  'ستُلعب 104 مباراة إجمالاً — بزيادة 40 مباراة عن نسخة 2022.',
  'الجولة الأولى تشهد مباراة المكسيك وجنوب أفريقيا، تكراراً لافتتاح مونديال 2010.',
  'الكرة الرسمية للبطولة "لاونا 2" مصنوعة بتقنية جديدة للتحكم الدقيق.',
  'إسبانيا هي أعلى المنتخبات تصنيفاً بين المشاركين الـ48.'
];

const POLL_DATA = [
  { flag:'🇦🇷', name:'الأرجنتين', pct:28 },
  { flag:'🇫🇷', name:'فرنسا', pct:18 },
  { flag:'🇧🇷', name:'البرازيل', pct:16 },
  { flag:'🇪🇸', name:'إسبانيا', pct:12 },
  { flag:'🏴󠁧󠁢󠁥󠁮󠁧󠁿', name:'إنجلترا', pct:10 },
  { flag:'🇩🇪', name:'ألمانيا', pct:8 },
  { flag:'🇵🇹', name:'البرتغال', pct:5 },
  { flag:'🇺🇾', name:'أوروغواي', pct:3 }
];

const PREDICTOR_TEAMS = [
  { flag:'🇦🇷', name:'الأرجنتين', en:'Argentina' },
  { flag:'🇫🇷', name:'فرنسا', en:'France' },
  { flag:'🇧🇷', name:'البرازيل', en:'Brazil' },
  { flag:'🏴󠁧󠁢󠁥󠁮󠁧󠁿', name:'إنجلترا', en:'England' },
  { flag:'🇪🇸', name:'إسبانيا', en:'Spain' },
  { flag:'🇩🇪', name:'ألمانيا', en:'Germany' },
  { flag:'🇵🇹', name:'البرتغال', en:'Portugal' },
  { flag:'🇳🇱', name:'هولندا', en:'Netherlands' },
  { flag:'🇺🇾', name:'أوروغواي', en:'Uruguay' },
  { flag:'🇧🇪', name:'بلجيكا', en:'Belgium' },
  { flag:'🇯🇵', name:'اليابان', en:'Japan' },
  { flag:'🇲🇦', name:'المغرب', en:'Morocco' }
];

const FACTS = [
  { icon:'🌍', text:'ثلاث قارات تستضيف البطولة: أمريكا الشمالية (الولايات المتحدة، كندا، المكسيك).' },
  { icon:'🏟️', text:'16 ملعباً في 16 مدينة — من نيويورك إلى لوس أنجلوس، ومن تورنتو إلى مكسيكو سيتي.' },
  { icon:'⚽', text:'72 مباراة في دور المجموعات، و32 مباراة في الأدوار الإقصائية — إجمالي 104 مباريات.' },
  { icon:'🏆', text:'50 مليون دولار جائزة للفريق الفائز، و25 مليون لوصيفه — أرقام قياسية في التاريخ.' },
  { icon:'📺', text:'يُتوقع أن تُشاهَد البطولة عبر أكثر من 5 مليارات شاشة حول العالم.' },
  { icon:'🔁', text:'نظام جديد: دور الـ32 قبل دور الـ16 للمرة الأولى في تاريخ كأس العالم.' }
];

// ===== TEAM LOOKUP =====
function getAllTeams() {
  const all = [];
  Object.entries(GROUPS).forEach(([letter, g]) => {
    g.teams.forEach(t => all.push({ ...t, group: letter }));
  });
  return all;
}

// ===== INIT =====
let triviaIndex = 0;
let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  setTimeout(() => {
    document.getElementById('installBanner').classList.remove('hidden');
  }, 4000);
});

window.addEventListener('load', () => {
  setTimeout(() => {
    const splash = document.getElementById('splash');
    const app = document.getElementById('app');
    splash.style.opacity = '0';
    splash.style.transition = 'opacity .5s ease';
    setTimeout(() => {
      splash.classList.add('hidden');
      app.classList.remove('hidden');
      app.classList.add('fade-in');
      initApp();
    }, 500);
  }, 2000);
});

function initApp() {
  initTabs();
  initSearch();
  initTrivia();
  renderGroups();
  renderBracket();
  renderPredictor();
  renderStats();
  initInstallBanner();
  initFavCards();
  animateBanner();
}

// ===== TABS =====
function initTabs() {
  document.querySelectorAll('.tab, .bn-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      if (!tab) return;
      document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
      document.querySelectorAll('.bn-btn').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
      document.querySelectorAll('.tab-content').forEach(c => {
        c.classList.toggle('active', c.id === 'tab-' + tab);
      });
      // Animate bars on stats tab
      if (tab === 'stats') setTimeout(animateStatBars, 100);
      if (tab === 'predictor') setTimeout(animatePollBars, 100);
    });
  });
}

// ===== SEARCH =====
function initSearch() {
  const btn = document.getElementById('searchBtn');
  const overlay = document.getElementById('searchOverlay');
  const closeBtn = document.getElementById('searchClose');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');

  btn.addEventListener('click', () => {
    overlay.classList.remove('hidden');
    input.focus();
  });
  closeBtn.addEventListener('click', () => overlay.classList.add('hidden'));

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    results.innerHTML = '';
    if (!q) return;
    const allTeams = getAllTeams();
    const matched = allTeams.filter(t =>
      t.name.includes(q) || t.en.toLowerCase().includes(q)
    );
    matched.slice(0,8).forEach(t => {
      const item = document.createElement('div');
      item.className = 'search-result-item fade-in';
      item.innerHTML = `
        <div class="sri-flag">${t.flag}</div>
        <div class="sri-info">
          <div class="sri-name">${t.name}</div>
          <div class="sri-group">المجموعة ${t.group} · ${CONF_AR[t.conf] || t.conf}</div>
        </div>
        <div style="color:#d4af37;font-size:18px">›</div>
      `;
      item.addEventListener('click', () => {
        overlay.classList.add('hidden');
        input.value = '';
        results.innerHTML = '';
        openTeamModal(t);
      });
      results.appendChild(item);
    });
    if (!matched.length) {
      results.innerHTML = '<div style="padding:20px;text-align:center;color:#4a6080">لا توجد نتائج</div>';
    }
  });
}

// ===== TRIVIA =====
function initTrivia() {
  showTrivia();
  document.getElementById('nextTrivia').addEventListener('click', () => {
    triviaIndex = (triviaIndex + 1) % TRIVIA.length;
    showTrivia();
  });
}
function showTrivia() {
  const el = document.getElementById('triviaText');
  el.style.opacity = '0';
  setTimeout(() => {
    el.textContent = TRIVIA[triviaIndex];
    el.style.opacity = '1';
    el.style.transition = 'opacity .4s';
  }, 150);
}

// ===== GROUPS =====
function renderGroups() {
  const container = document.getElementById('groupsContainer');
  container.innerHTML = '';
  Object.entries(GROUPS).forEach(([letter, g]) => {
    const card = document.createElement('div');
    card.className = 'group-card fade-in';
    card.dataset.group = letter;

    const rows = g.teams.map((t, i) => `
      <tr>
        <td>
          <div class="team-cell" data-team-en="${t.en}">
            <span class="team-flag-sm">${t.flag}</span>
            <span class="team-name-sm">${t.name}</span>
            ${i < 2 ? '<span class="qualify-dot"></span>' : ''}
          </div>
        </td>
        <td style="color:#8899bb">0</td>
        <td style="color:#8899bb">0</td>
        <td style="color:#8899bb">0</td>
        <td style="color:#8899bb">0</td>
        <td style="color:#d4af37;font-weight:700">0</td>
      </tr>
    `).join('');

    card.innerHTML = `
      <div class="group-header">
        <div>
          <div class="group-letter">المجموعة ${letter}</div>
        </div>
        <div style="display:flex;gap:6px;align-items:center">
          ${g.teams.map(t=>`<span style="font-size:18px">${t.flag}</span>`).join('')}
          <span class="group-expand">▼</span>
        </div>
      </div>
      <div class="group-body">
        <table class="group-table">
          <thead>
            <tr>
              <th>المنتخب</th>
              <th>لـ</th>
              <th>فـ</th>
              <th>ت</th>
              <th>خ</th>
              <th>نقاط</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    // toggle collapse
    card.querySelector('.group-header').addEventListener('click', () => {
      const body = card.querySelector('.group-body');
      const exp = card.querySelector('.group-expand');
      const isOpen = exp.classList.toggle('open');
      body.style.display = isOpen ? 'none' : 'block';
    });

    // team click
    card.querySelectorAll('.team-cell').forEach(cell => {
      cell.addEventListener('click', (e) => {
        e.stopPropagation();
        const en = cell.dataset.teamEn;
        const all = getAllTeams();
        const team = all.find(t => t.en === en);
        if (team) openTeamModal(team);
      });
    });

    container.appendChild(card);
  });

  // filter
  document.querySelectorAll('.gf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.group-card').forEach(card => {
        if (filter === 'all') { card.style.display = ''; return; }
        const letter = card.dataset.group;
        const group = GROUPS[letter];
        const hasConf = group.teams.some(t => t.conf === filter);
        card.style.display = hasConf ? '' : 'none';
      });
    });
  });
}

// ===== BRACKET =====
function renderBracket() {
  const wrapper = document.getElementById('bracketWrapper');
  const rounds = [
    { title:'دور الـ32', matches: 16 },
    { title:'دور الـ16', matches: 8 },
    { title:'ربع النهائي', matches: 4 },
    { title:'نصف النهائي', matches: 2 },
    { title:'النهائي', matches: 1 }
  ];

  wrapper.innerHTML = rounds.map(r => `
    <div class="bracket-round">
      <div class="br-title">${r.title} <span style="color:#4a6080;font-size:11px">(${r.matches} مبارا${r.matches>1?'ة':'ة'})</span></div>
      <div class="bracket-matches">
        ${Array.from({length: Math.min(r.matches, 4)}, (_, i) => `
          <div class="bracket-match">
            <div class="bm-team">
              <div class="bm-name"><span class="tbd">يُحدد لاحقاً</span></div>
              <div class="bm-score">—</div>
            </div>
            <div class="bm-team">
              <div class="bm-name"><span class="tbd">يُحدد لاحقاً</span></div>
              <div class="bm-score">—</div>
            </div>
          </div>
        `).join('')}
        ${r.matches > 4 ? `<div style="text-align:center;color:#3a5070;font-size:12px;padding:8px">+ ${r.matches - 4} مباريات أخرى</div>` : ''}
      </div>
    </div>
  `).join('');
}

// ===== PREDICTOR =====
let selectedPredTeam = null;
function renderPredictor() {
  const container = document.getElementById('predictorTeams');
  container.innerHTML = PREDICTOR_TEAMS.map(t => `
    <button class="pred-team-btn" data-en="${t.en}">
      <div class="ptb-flag">${t.flag}</div>
      <div class="ptb-name">${t.name}</div>
    </button>
  `).join('');

  container.querySelectorAll('.pred-team-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.pred-team-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedPredTeam = btn.dataset.en;
      const team = PREDICTOR_TEAMS.find(t => t.en === selectedPredTeam);
      const res = document.getElementById('predResult');
      res.classList.remove('hidden');
      res.innerHTML = `
        <div class="pr-trophy">🏆</div>
        <div class="pr-flag">${team.flag}</div>
        <div class="pr-text">توقعتَ فوز <strong>${team.name}</strong> بكأس العالم 2026!</div>
        <button class="pr-share" onclick="sharePrediction('${team.name}','${team.flag}')">📤 شارك توقعك</button>
      `;
      res.scrollIntoView({ behavior:'smooth', block:'nearest' });
    });
  });

  // poll
  renderPoll();
}

function renderPoll() {
  const container = document.getElementById('communityPoll');
  container.innerHTML = POLL_DATA.map(p => `
    <div class="cp-item">
      <div class="cp-team">
        <span style="font-size:18px">${p.flag}</span>
        <span>${p.name}</span>
        <span style="margin-right:auto;color:#8899bb;font-size:12px">${p.pct}%</span>
      </div>
      <div class="cp-bar-bg">
        <div class="cp-bar" data-pct="${p.pct}" style="width:0%"></div>
      </div>
    </div>
  `).join('');
}

function animatePollBars() {
  document.querySelectorAll('.cp-bar').forEach(bar => {
    const pct = bar.dataset.pct;
    setTimeout(() => { bar.style.width = pct + '%'; }, 50);
  });
}

function sharePrediction(name, flag) {
  const text = `توقعي لكأس العالم 2026: ${flag} ${name} ستفوز باللقب! 🏆 #كأس_العالم_2026`;
  if (navigator.share) {
    navigator.share({ title:'توقعي — كأس العالم 2026', text }).catch(() => {});
  } else {
    navigator.clipboard?.writeText(text).then(() => alert('تم نسخ التوقع!')).catch(() => {});
  }
}

// ===== STATS =====
function renderStats() {
  // confederation counts
  const confCounts = {};
  getAllTeams().forEach(t => {
    confCounts[t.conf] = (confCounts[t.conf] || 0) + 1;
  });
  const sorted = Object.entries(confCounts).sort((a,b) => b[1]-a[1]);
  const max = sorted[0][1];

  const confChart = document.getElementById('confChart');
  confChart.innerHTML = sorted.map(([conf, count]) => `
    <div class="cc-item">
      <div class="cc-conf">
        <span class="cc-name" style="color:${CONF_COLORS[conf]||'#8899bb'}">${CONF_AR[conf]||conf}</span>
        <span class="cc-count">${count} منتخب</span>
      </div>
      <div class="cc-bar-bg">
        <div class="cc-bar" data-pct="${Math.round(count/max*100)}" style="width:0%;background:${CONF_COLORS[conf]||'#8899bb'}"></div>
      </div>
    </div>
  `).join('');

  // facts
  document.getElementById('factsList').innerHTML = FACTS.map(f => `
    <div class="fact-item">
      <div class="fact-icon">${f.icon}</div>
      <div class="fact-text">${f.text}</div>
    </div>
  `).join('');

  // debutants
  const debs = getAllTeams().filter(t => t.debut);
  document.getElementById('debutantsGrid').innerHTML = debs.map(t => `
    <div class="debut-card">
      <div class="debut-flag">${t.flag}</div>
      <div>
        <div class="debut-name">${t.name}</div>
        <div class="debut-label">أول مشاركة ✨</div>
      </div>
    </div>
  `).join('');
}

function animateStatBars() {
  document.querySelectorAll('.cc-bar').forEach(bar => {
    const pct = bar.dataset.pct;
    setTimeout(() => { bar.style.width = pct + '%'; }, 50);
  });
}

// ===== TEAM MODAL =====
function openTeamModal(team) {
  const modal = document.getElementById('teamModal');
  const allTeams = getAllTeams();
  const groupTeams = allTeams.filter(t => t.group === team.group && t.en !== team.en);
  const worldCups = { 'Brazil':22,'Germany':20,'Argentina':18,'Italy':18,'France':16,'Spain':15,'England':16,'Netherlands':11,'Portugal':9,'Belgium':14,'Uruguay':14,'Mexico':17,'USA':11,'Japan':8,'Senegal':3,'Morocco':6,'Croatia':8,'Poland':9,'Switzerland':13,'Australia':5,'Ecuador':4,'Ivory Coast':3,'Tunisia':5,'Saudi Arabia':6,'Iraq':4,'South Korea':11,'Iran':6,'Egypt':3,'Qatar':1,'Canada':2,'Algeria':4,'Norway':4,'Sweden':12,'Colombia':6,'Austria':7 };
  const wc = worldCups[team.en] || 1;

  document.getElementById('modalContent').innerHTML = `
    <div class="md-header">
      <div class="md-flag">${team.flag}</div>
      <div>
        <div class="md-name">${team.name}</div>
        <div class="md-group">المجموعة ${team.group} · ${CONF_AR[team.conf]||team.conf}</div>
        ${team.debut ? '<div style="color:#d4af37;font-size:12px;margin-top:4px">✨ مشاركة أولى في كأس العالم</div>' : ''}
      </div>
    </div>
    <div class="md-stats">
      <div class="md-stat">
        <div class="md-stat-num">${team.group}</div>
        <div class="md-stat-label">المجموعة</div>
      </div>
      <div class="md-stat">
        <div class="md-stat-num">${wc}</div>
        <div class="md-stat-label">مونديال سابق</div>
      </div>
      <div class="md-stat">
        <div class="md-stat-num">3</div>
        <div class="md-stat-label">مباريات قادمة</div>
      </div>
    </div>
    <div class="md-teammates">
      <div class="md-teammates-title">منتخبات المجموعة</div>
      ${groupTeams.map(t => `
        <div class="md-teammate">
          <span class="mt-flag">${t.flag}</span>
          <span>${t.name}</span>
          <span style="margin-right:auto;color:#4a6080;font-size:12px">${CONF_AR[t.conf]||t.conf}</span>
        </div>
      `).join('')}
    </div>
  `;
  modal.classList.remove('hidden');

  modal.querySelector('.modal-overlay').onclick = () => modal.classList.add('hidden');
  modal.querySelector('.modal-close').onclick = () => modal.classList.add('hidden');
}

// ===== FAV CARDS =====
function initFavCards() {
  document.querySelectorAll('.fav-card').forEach(card => {
    card.addEventListener('click', () => {
      const en = card.dataset.team;
      const team = getAllTeams().find(t => t.en === en);
      if (team) openTeamModal(team);
    });
  });
}

// ===== INSTALL BANNER =====
function initInstallBanner() {
  document.getElementById('installClose').addEventListener('click', () => {
    document.getElementById('installBanner').classList.add('hidden');
  });
  document.getElementById('installBtn').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      document.getElementById('installBanner').classList.add('hidden');
    }
    deferredInstallPrompt = null;
  });
}

// ===== LIVE BANNER =====
const bannerTexts = [
  'البطولة الأكبر في التاريخ — 48 منتخباً | 104 مباريات',
  '🇦🇷 الأرجنتين تدافع عن لقبها | كأس العالم 2026',
  '⚽ دور المجموعات: 11 – 27 يونيو 2026',
  '🏆 النهائي: 19 يوليو في نيويورك',
  '🌎 ثلاث دول مضيفة: الولايات المتحدة، المكسيك، كندا'
];
let bannerIdx = 0;
function animateBanner() {
  setInterval(() => {
    bannerIdx = (bannerIdx + 1) % bannerTexts.length;
    const el = document.getElementById('liveBannerText');
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = bannerTexts[bannerIdx];
      el.style.opacity = '1';
      el.style.transition = 'opacity .4s';
    }, 200);
  }, 4000);
}

// ===== SERVICE WORKER =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
