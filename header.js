// 기념일 스킨 로드 (기념일 기간이 아니면 아무 변화 없음)
(function () {
  if (window.__holidaySkinLoaded) return;
  var s = document.createElement("script");
  s.src = "https://etech-symantec.github.io/holiday-skin.js";
  document.head.appendChild(s);
})();

document.addEventListener("DOMContentLoaded", function () {
  // HTML에서 설정한 변수가 있으면 사용하고, 없으면 기본값 사용
  const title = window.pageTitle || "기본 타이틀";
  const version = window.pageVersion || "ver.1.0";

  const headerHTML = `
    <div class="header-wrap">
      <div class="dashboard-header">
        <div class="brand-area">
          <button type="button" id="etechBrandSwitch" class="home-btn" aria-label="클라우드플레어, 팔로알토 또는 브로드컴 페이지 선택" aria-haspopup="dialog" aria-controls="etechBrandPopup" aria-expanded="false" title="브랜드 사이트 선택">
            <span class="home-icon" aria-hidden="true">
              <svg class="broadcom-wave-symbol" viewBox="0 0 170 170" width="24" height="24" role="presentation" aria-hidden="true" focusable="false"><circle cx="85" cy="85" r="82" fill="#cc0033"/><path d="M6 127 C23 118 36 118 50 131 C64 143 71 116 79 61 C82 40 89 37 93 60 L104 113 C108 137 122 128 138 119 C148 114 157 118 166 125" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </button>
          <span class="brand-divider" aria-hidden="true"></span>
          <div class="brand-copy">
            <span class="header-title do-hyeon-regular">${title}</span>
          
            <div class="brand-meta">
              <span class="header-version">${version}</span>
              <span class="header-subtitle">by 이테크시스템</span>
            </div>
          </div>
        </div>

        <nav class="header-nav" aria-label="공통 메뉴">
          <a href="https://etech-symantec.github.io/ce">　  </a>
          <a href="https://etech-calendar.vercel.app/">　</a>
          <a href="https://etech-symantec.github.io/base64" class="nav-btn" title="base64/OCR 변환기" data-tip-description="Base64 인코딩·디코딩과 이미지 문자 인식을 지원하는 변환 도구" data-tip-features="Base64 변환|이미지 OCR|텍스트 처리"><span class="nav-icon">🔡</span><span class="nav-label">base64 OCR</span></a>
          <a href="https://etech-symantec.github.io/broadcom" class="nav-btn" title="Broadcom" data-tip-description="Broadcom 기술지원 및 관련 자료로 이동하는 링크 모음" data-tip-features="기술지원 링크|제품 자료|지원 포털">
            <img class="nav-favicon" src="https://support.broadcom.com/o/ecx-standard-theme/images/favicon.ico" alt="">
            <span class="nav-label">Broadcom</span>
          </a>
          <a href="https://etech-sym-case.vercel.app/" class="nav-btn" title="Case 관리" data-tip-description="기술지원 케이스의 등록 내용과 처리 현황을 관리" data-tip-features="케이스 조회|진행 현황|이력 관리"><span class="nav-icon">⚠️</span><span class="nav-label">Case 관리</span></a>
          <a href="https://etech-sym-ma.vercel.app/" class="nav-btn" title="유지보수" data-tip-description="고객사 장비 유지보수 점검 자료와 통계를 관리" data-tip-features="정기 점검|점검 통계|고객사 관리"><span class="nav-icon">☑️</span><span class="nav-label">유지 보수</span></a>
          <a href="https://etech-symantec.github.io/proxysg" class="nav-btn" title="SWG 웹콘솔 가이드" data-tip-description="ProxySG(SWG) 웹 관리 콘솔의 메뉴별 사용 가이드" data-tip-features="콘솔 메뉴 안내|설정 가이드|운영 참고"><span class="nav-icon">🕹️</span><span class="nav-label">SWG GUI 가이드</span></a>
          <a href="https://etech-symantec.github.io/monitoring" class="nav-btn" title="SWG 모니터링" data-tip-description="SWG 장비의 연결 상태와 운영 정보를 점검" data-tip-features="장비 상태|운영 정보|상태 점검"><span class="nav-icon">🚨</span><span class="nav-label">SWG 모니터링</span></a>
          <a href="https://etech-symantec.github.io/edge-connect" class="nav-btn" data-new="true" title="Edge Connector" data-tip-description="Edge Connector 연결 및 운영 절차를 확인하는 안내 페이지" data-tip-features="연결 설정|설치 가이드|운영 점검"><span class="nav-icon">▶️</span><span class="nav-label">Edge Connector</span></a>
          <a href="https://etech-sym-cpl.vercel.app/" class="nav-btn" data-new="true" title="CPL" data-tip-description="CPL 정책 만들기" data-tip-features="CPL|정책|만들어BoA요"><span class="nav-icon">©️</span><span class="nav-label">CPL</span></a>
          <a href="https://etech-symantec.github.io/sysinfo" class="nav-btn" title="Sysinfo 분석" data-tip-description="ProxySG Sysinfo 정보를 확인하고 주요 설정을 분석" data-tip-features="설정 확인|시스템 정보|구성 분석"><span class="nav-icon">🧩</span><span class="nav-label">Sysinfo 분석</span></a>
          <a href="https://etech-symantec.github.io/mib" class="nav-btn" title="MIB" data-tip-description="SNMP MIB 관련 정보를 검색하고 확인" data-tip-features="SNMP MIB|항목 검색|OID 확인"><span class="nav-icon">🪬</span><span class="nav-label">MIB</span></a>
          <a href="https://etech-sym-archconfig.vercel.app/" class="nav-btn" title="Archive 편집" data-tip-description="아카이브 파일의 내용을 확인하고 편집" data-tip-features="파일 내용 확인|아카이브 편집|데이터 정리"><span class="nav-icon">✂️</span><span class="nav-label">Archive 편집</span></a>
          <a href="https://etech-symantec.github.io/openssl" class="nav-btn" data-new="true" title="OpenSSL 인증서" data-tip-description="OpenSSL 인증서를 만들자" data-tip-features="OpenSSL|인증서|만들기"><span class="nav-icon">🪪</span><span class="nav-label">Open SSL</span></a>
          <a href="https://etech-symantec.github.io/xml" class="nav-btn" title="XML 편집" data-tip-description="XML 데이터를 열어 구조를 확인하고 편집" data-tip-features="XML 구조|내용 편집|데이터 확인"><span class="nav-icon">🗂️</span><span class="nav-label">XML 편집</span></a>
          <a href="https://etech-symantec.github.io/isg" class="nav-btn" title="ISG 분석" data-tip-description="ISG 관련 장비 정보를 분석하는 도구" data-tip-features="장비 정보|ISG 분석|상태 파악"><span class="nav-icon">🔎</span><span class="nav-label">ISG 분석</span></a>
          <a href="https://etech-symantec.github.io/trace" class="nav-btn" title="Trace 분석" data-tip-description="ProxySG Trace 로그를 조회하고 정책·세션을 분석" data-tip-features="Trace 조회|정책 확인|세션 분석"><span class="nav-icon">📄</span><span class="nav-label">Trace 분석</span></a>
          <a href="https://etech-sym-pcap.vercel.app/" class="nav-btn" title="pcap 분석" data-tip-description="패킷 캡처 파일을 분석해 통신 오류의 근거를 확인" data-tip-features="TCP 분석|세션 진단|장애 근거"><span class="nav-icon">🧮</span><span class="nav-label">pcap 분석</span></a>
          <a href="https://etech-symantec.github.io/sizing-sg" class="nav-btn" title="Sizing-SG 보기" data-tip-description="SWG 장비 용량 산정에 필요한 정보와 기준을 확인" data-tip-features="용량 산정|규모 검토|기준 확인"><span class="nav-icon">📊</span><span class="nav-label">Sizing</span></a>
          <a href="https://etech-elk.vercel.app/" class="nav-btn" title="ELK 로그 설정" data-tip-description="ELK 로그 수집과 분석 환경의 구성·설정을 지원" data-tip-features="로그 수집|구성 설정|분석 환경"><span class="nav-icon">🧬</span><span class="nav-label">ELK</span></a>
          <a href="https://jandi-search.vercel.app/search.html" class="nav-btn" data-new="true" title="통합검색" data-tip-description="기술 문서와 지식 자료를 한곳에서 통합 검색" data-tip-features="기술 문서|지식 검색|자료 탐색"><span class="nav-icon">📑</span><span class="nav-label">통합 검색</span></a>
          <a href="https://broadcom-release-notes.tpfks9505.workers.dev" class="nav-btn" data-new="true" title="릴리즈노트" data-tip-description="Release Note를 한곳에서 통합 검색" data-tip-features="Release Note|릴리즈 노트|자료 탐색"><span class="nav-icon">🧾</span><span class="nav-label">릴리즈 노트</span></a>
        </nav>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
  // 기존 공통 헤더 홈 버튼을 브랜드 선택기로 전환합니다.
  {
    const brandSwitchButton = document.getElementById('etechBrandSwitch');
    const brandSwitchArea = brandSwitchButton?.closest('.brand-area');
    if (brandSwitchButton && brandSwitchArea) {
      const brandSwitchStyle = document.createElement('style');
      brandSwitchStyle.textContent = [
        '.dashboard-header .brand-area{position:relative!important}',
        '.dashboard-header #etechBrandSwitch{padding:0!important;cursor:pointer!important;appearance:none;-webkit-appearance:none}',
        '.dashboard-header #etechBrandSwitch:focus-visible{outline:2px solid #a7cfff!important;outline-offset:3px!important}',
        '#etechBrandPopup[hidden]{display:none!important}',
        '#etechBrandPopup{position:absolute;z-index:10000;left:0;top:calc(100% + 15px);width:min(480px,calc(100vw - 24px));box-sizing:border-box;padding:15px;border-radius:16px;background:#fff;border:1px solid #d9e4f0;color:#293a50;text-align:left;box-shadow:0 18px 46px #0f234040,0 2px 8px #0f234012;font-family:Paperlogy,"Noto Sans KR",sans-serif}',
        '#etechBrandPopup::before{content:"";position:absolute;top:-7px;left:14px;width:12px;height:12px;background:#fff;border-top:1px solid #d9e4f0;border-left:1px solid #d9e4f0;transform:rotate(45deg)}',
        '.etech-brand-title{font-size:12px;font-weight:800;color:#647894;margin:0 0 12px}',
        '.etech-brand-choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}',
        '.etech-brand-choice{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-width:0;padding:14px 8px 12px;border:1px solid #dce7f3;border-radius:12px;color:#283b55;background:#fff;text-decoration:none!important;font-size:12px;font-weight:800;transition:transform .16s,background .16s,border-color .16s,box-shadow .16s}',
        '.etech-brand-choice:hover,.etech-brand-choice:focus-visible{transform:translateY(-2px);background:#f0f6ff;color:#164a85;border-color:#7eb7ef;box-shadow:0 5px 15px #2762a321;outline:none}',
        '.etech-brand-logo{display:flex;align-items:center;justify-content:center;width:100%;height:43px}',
        '.etech-brand-logo img{display:block;max-width:138px;width:100%;max-height:39px;object-fit:contain}',
        '@media(max-width:600px){#etechBrandPopup{top:calc(100% + 9px)}}',
        '@media(prefers-reduced-motion:reduce){.etech-brand-choice{transition:none}.etech-brand-choice:hover{transform:none}}'
      ].join('\n');
      document.head.appendChild(brandSwitchStyle);
      const brandPopup = document.createElement('div');
      brandPopup.id = 'etechBrandPopup';
      brandPopup.setAttribute('role','dialog');
      brandPopup.setAttribute('aria-label','이동할 브랜드 페이지 선택');
      brandPopup.hidden = true;
      brandPopup.innerHTML =
        '<div class="etech-brand-title">이동할 페이지 선택</div><div class="etech-brand-choices">'+
        '<a class="etech-brand-choice" href="https://etech-sse-cloudflare.vercel.app/" aria-label="클라우드플레어 팀 페이지">'+
          '<span class="etech-brand-logo"><img src="https://www.cloudflare.com/favicon.ico" alt="Cloudflare" loading="lazy"></span><span>클라우드플레어</span></a>'+
        '<a class="etech-brand-choice" href="https://etech-sse-paloalto.vercel.app/" aria-label="팔로알토 팀 페이지">'+
          '<span class="etech-brand-logo"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/PaloAltoNetworks_2020_Logo.svg" alt="Palo Alto Networks" loading="lazy"></span><span>팔로알토</span></a>'+
        '<a class="etech-brand-choice" href="https://etech-symantec.github.io/" aria-label="브로드컴 페이지">'+
          '<span class="etech-brand-logo"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Broadcom_logo_%282016-present%29.svg" alt="Broadcom" loading="lazy"></span><span>브로드컴</span></a></div>';
      brandSwitchArea.appendChild(brandPopup);
      const closeBrandPopup = (focus) => {
        if (brandPopup.hidden) return;
        brandPopup.querySelector('[data-shortcut-link]')?.remove();
        adminKeyBuf='';
        brandPopup.hidden = true;
        brandSwitchButton.setAttribute('aria-expanded','false');
        if (focus) brandSwitchButton.focus();
      };
      brandSwitchButton.addEventListener('click',()=>{
        if (!brandPopup.hidden) {closeBrandPopup(true);return;}
        brandPopup.hidden = false;
        brandSwitchButton.setAttribute('aria-expanded','true');
        brandPopup.querySelector('.etech-brand-choice')?.focus();
      });
      document.addEventListener('pointerdown', e=>{
        if(!brandPopup.hidden && !brandPopup.contains(e.target) && !brandSwitchButton.contains(e.target))closeBrandPopup(false);
      });
      // 브랜드 선택 팝업이 열린 상태에서 "sse"를 입력하면 admin 페이지로, "1"을 누르면 캘린더 페이지로 새 탭에서 이동합니다.
      const ADMIN_URL = 'https://etech-sse.vercel.app/';
      const ADMIN_KEYWORD = 'sse';
      const CALENDAR_URL = 'https://etech-calendar.vercel.app/';
      const openInNewTab = (url) => {
        brandPopup.querySelector('[data-shortcut-link]')?.remove();
        // A noopener open returns null even on success. Detach before navigation.
        const tab=window.open('about:blank','_blank');
        if(tab&&!tab.closed){
          tab.opener=null;
          tab.location.replace(url);
          return;
        }
        const link=document.createElement('a');
        link.dataset.shortcutLink='1';
        link.href=url;
        link.target='_blank';
        link.rel='noopener noreferrer';
        link.textContent=url===ADMIN_URL?'SSE 페이지 열기 ↗':'캘린더 열기 ↗';
        link.style.cssText='display:block;grid-column:1/-1;text-align:center;padding:10px;background:white;color:#164f94;text-decoration:underline';
        brandPopup.append(link);
        link.focus();
      };
      let adminKeyBuf = '';
      let adminKeyTimer = null;
      window.addEventListener('keydown',e=>{
        if (brandPopup.hidden || e.repeat) return;
        if (e.key==='Escape'){e.preventDefault();closeBrandPopup(true);adminKeyBuf='';return;}
        // 숫자 1(메인 키/키패드) → 캘린더 페이지(새 탭)
        if (!e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && (e.code==='Digit1' || e.code==='Numpad1')) {
          e.preventDefault();
          adminKeyBuf = '';
          openInNewTab(CALENDAR_URL);
          return;
        }
        // 한글 IME 상태에서도 동작하도록 e.key 대신 e.code(KeyS, KeyE)로 판별
        const letter=/^Key[A-Z]$/.test(e.code)?e.code.slice(3):e.key;
        if (!e.ctrlKey && !e.metaKey && !e.altKey && /^[a-z]$/i.test(letter)) {
          adminKeyBuf = (adminKeyBuf + letter.toLowerCase()).slice(-ADMIN_KEYWORD.length);
          clearTimeout(adminKeyTimer);
          adminKeyTimer = setTimeout(()=>{ adminKeyBuf=''; }, 1500);
          if (adminKeyBuf === ADMIN_KEYWORD) {
            adminKeyBuf = '';
            e.preventDefault();
            openInNewTab(ADMIN_URL);
            return;
          }
        }
        if (e.key==='Tab'){
          const choices=[...brandPopup.querySelectorAll('.etech-brand-choice,[data-shortcut-link]')];
          if(e.shiftKey && document.activeElement===choices[0]){e.preventDefault();choices[choices.length-1].focus();}
          else if(!e.shiftKey && document.activeElement===choices[choices.length-1]){e.preventDefault();choices[0].focus();}
        }
      },true);
    }
  }


  // 신규 메뉴는 별도 배지 없이 테두리의 은은한 빛으로만 구분합니다.
  // 표시 여부는 기존과 동일하게 data-new="true"로 관리합니다.

  // 메뉴 이름: 첫 번째 공백을 기준으로 최대 두 줄로 표시
  document.querySelectorAll('.header-nav .nav-btn .nav-label').forEach((label) => {
    const name = label.textContent.trim();
    const firstSpace = name.search(/\s/);
    if (firstSpace < 0) return;
    const firstLine = name.slice(0, firstSpace);
    const secondLine = name.slice(firstSpace).trim();
    label.textContent = "";
    const top = document.createElement("span");
    top.className = "nav-text-line";
    top.textContent = firstLine;
    const bottom = document.createElement("span");
    bottom.className = "nav-text-line";
    bottom.textContent = secondLine;
    label.append(top, bottom);
  });

  // 아이콘은 왼쪽, 글씨는 오른쪽 2줄. 신규 메뉴는 테두리 광채로 구분합니다.
  const twoLineStyle = document.createElement("style");
  twoLineStyle.textContent = `
    .dashboard-header:has(.header-nav .nav-btn) {
      height: auto !important;
      min-height: 44px !important;
      padding-top: 3px !important;
      padding-bottom: 3px !important;
      box-sizing: border-box;
      align-items: center !important;
    }
    .header-nav:has(.nav-btn) {
      display: flex !important;
      align-items: center !important;
      gap: 4px !important;
      min-width: 0;
    }
    .header-nav .nav-btn,
    .header-nav .nav-btn.has-new {
      display: inline-flex !important;
      flex: 0 0 auto !important;
      flex-direction: row !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 5px !important;
      min-height: 34px !important;
      height: 34px !important;
      padding: 2px 9px !important;
      box-sizing: border-box !important;
      white-space: nowrap !important;
      position: relative !important;
      overflow: hidden !important;
    }
    .header-nav .nav-btn .nav-icon {
      font-size: 15px !important;
      line-height: 1 !important;
      flex: 0 0 auto !important;
      margin: 0 !important;
    }
    .header-nav .nav-btn .nav-favicon {
      width: 15px !important;
      height: 15px !important;
      flex: 0 0 15px !important;
      margin: 0 !important;
    }
    .header-nav .nav-btn .nav-label {
      display: flex !important;
      flex-direction: column !important;
      justify-content: center !important;
      align-items: flex-start !important;
      gap: 0 !important;
      line-height: 1.12 !important;
      font-size: 11px !important;
      white-space: nowrap !important;
      text-align: left !important;
      margin: 0 !important;
    }
    .header-nav .nav-btn .nav-label:has(.nav-text-line) { font-size: 10px !important; }
    .header-nav .nav-btn .nav-text-line { display: block; white-space: nowrap; }
    .header-nav .nav-btn.icon-only,
    .header-nav .nav-btn.has-new.icon-only {
      min-width: 30px !important;
      width: 30px !important;
      padding: 3px !important;
      gap: 0 !important;
    }
    .header-nav .nav-btn.icon-only .nav-label { display: none !important; }
  `;
  document.head.appendChild(twoLineStyle);

  // 메뉴 그룹: 기존 nav-btn의 크기/클릭/data-new 속성은 수정하지 않고 컨테이너만 추가
  // 그룹 내 버튼은 한 줄이며 그룹명을 왼쪽에 작게 표시합니다.
  const navRoot = document.querySelector('.header-nav');
  const groupDefs = [
    { name: '업무 · 관리', tone: 'blue', titles: ['Broadcom', 'Case 관리', '유지보수'] },
    { name: 'SWG', tone: 'mint', titles: ['SWG 웹콘솔 가이드', 'SWG 모니터링', 'Edge Connector', 'CPL'] },
    { name: '분석 · 모니터', tone: 'violet', titles: ['Sysinfo 분석', 'ISG 분석', 'Trace 분석', 'pcap 분석', 'MIB', 'ELK 로그 설정'] },
    { name: '유틸리티', tone: 'amber', titles: ['OpenSSL 인증서', 'base64/OCR 변환기', 'Archive 편집', 'XML 편집', 'Sizing-SG 보기', '통합검색', '릴리즈노트'] }
  ];
  if (navRoot) {
    const buttons = Array.from(navRoot.querySelectorAll(':scope > .nav-btn'));
    const originalItems = Array.from(navRoot.children);
    // 기존의 캘린더 링크 등 일반 링크는 그룹 외부에 그대로 둡니다.
    const otherItems = originalItems.filter(el => !el.classList.contains('nav-btn'));
    navRoot.replaceChildren(...otherItems);
    const used = new Set();
    groupDefs.forEach(def => {
      const selected = def.titles.map(t => buttons.find(b => b.title === t)).filter(Boolean);
      if (!selected.length) return;
      const group = document.createElement('div');
      group.className = 'nav-menu-group';
       group.dataset.groupTone = def.tone;
      const caption = document.createElement('span');
      caption.className = 'nav-group-caption';
      caption.textContent = ({ '업무 · 관리': '업무\n관리', '분석 · 모니터링': '분석\n모니터링', '유틸리티': '유틸\n리티' }[def.name] || def.name);
      const items = document.createElement('div');
      items.className = 'nav-group-items';
      selected.forEach(btn => { items.appendChild(btn); used.add(btn); });
      group.append(caption, items);
      navRoot.appendChild(group);
    });
    // 신규 메뉴가 추가되어 그룹에 등록되지 않아도 표시가 사라지지 않도록 합니다.
    const remainder = buttons.filter(btn => !used.has(btn));
    if (remainder.length) {
      const group = document.createElement('div');
      group.className = 'nav-menu-group';
      const caption = document.createElement('span');
      caption.className = 'nav-group-caption';
      caption.textContent = '기타';
      const items = document.createElement('div');
      items.className = 'nav-group-items';
      items.append(...remainder);
      group.append(caption, items);
      navRoot.appendChild(group);
    }
  }

  const compactGroupStyle = document.createElement('style');
  compactGroupStyle.textContent = `
    /* 로고-제목 압축: 구분선 제거, 홈 버튼만 약간 축소 */
    .dashboard-header .brand-area {
      gap: 8px !important;
      padding-left: 0 !important;
      margin-left: 0 !important;
      flex: 0 0 auto !important;
    }
    .dashboard-header .brand-divider { display: none !important; }
    .dashboard-header .home-btn {
      width: 28px !important; height: 28px !important;
      min-width: 28px !important; min-height: 28px !important;
      max-width: 28px !important; max-height: 28px !important;
      flex: 0 0 28px !important; aspect-ratio: 1 / 1 !important;
      padding: 3px !important; margin: 0 !important;
      display: inline-flex !important; align-items: center !important; justify-content: center !important;
      border-radius: 8px !important;
      box-sizing: border-box !important;
    }
    .dashboard-header .home-icon {
      width: 21px !important; height: 21px !important;
      display: inline-flex !important; align-items: center !important; justify-content: center !important;
    }
    .dashboard-header .home-logo-img {
      max-width: 21px !important; max-height: 21px !important;
      width: 100% !important; height: 100% !important;
      object-fit: contain !important;
    }
    .dashboard-header .brand-copy { margin-left: 0 !important; padding-left: 0 !important; }
    /* 제목 길이만큼만 브랜드 폭을 사용하고, 남은 너비는 메뉴에 배분 */
    .dashboard-header {
      display: flex !important;
      flex-direction: row !important;
      justify-content: flex-start !important;
      align-items: center !important;
      column-gap: 7px !important;
    }
    .dashboard-header .brand-area {
      width: max-content !important;
      min-width: 0 !important;
      max-width: none !important;
      flex: 0 0 auto !important;
      justify-content: flex-start !important;
    }
    .dashboard-header .brand-copy { width: max-content !important; flex: 0 0 auto !important; }
    .dashboard-header .header-nav {
      width: auto !important;
      min-width: 0 !important;
      max-width: none !important;
      flex: 0 1 auto !important;
      margin-left: auto !important;
      padding-left: 0 !important;
      padding-right: 0 !important;
      justify-content: flex-end !important;
      flex-wrap: nowrap !important;
    }
    .dashboard-header { padding-left: 5px !important; padding-right: 5px !important; }
    .header-nav { gap: 5px !important; align-items: center !important; }
    /* 그룹은 얇고 은은한 라운드 테두리로만 묶고 그룹명을 왼쪽에 배치 */
    .header-nav .nav-menu-group {
      flex: 0 0 auto !important;
      width: max-content !important;
      display: inline-flex !important; flex-direction: row !important;
      align-items: center !important; justify-content: flex-start !important;
      gap: 4px !important; margin: 0 !important;
      padding: 3px 5px 3px 4px !important;
      border: 1px solid rgba(184,210,241,.24) !important;
      border-radius: 11px !important;
      background: rgba(222,236,255,.045) !important;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.035) !important;
      position: relative !important; box-sizing: border-box !important;
      white-space: nowrap !important;
    }
    .header-nav .nav-menu-group:hover {
      border-color: rgba(184,210,241,.38) !important;
      background: rgba(222,236,255,.07) !important;
    }
    .header-nav .nav-group-caption {
      display: flex !important; flex: 0 0 28px !important;
      width: 28px !important; max-width: 28px !important;
      align-items: center !important; justify-content: center !important;
      font: 600 8px/1.25 Arial, sans-serif !important;
      color: rgba(219,234,255,.78) !important;
      text-align: center !important; letter-spacing: -.15px !important;
      white-space: pre-line !important; pointer-events: none !important;
      padding: 0 !important; margin: 0 !important;
    }
    .header-nav .nav-group-items {
      display: flex !important; flex-direction: row !important; gap: 4px !important;
      align-items: center !important; flex-wrap: nowrap !important; white-space: nowrap !important;
    }
    /* 그룹별로 매우 옅은 컬러 차이를 부여합니다 (크기/레이아웃 변경 없음). */
    .header-nav .nav-menu-group[data-group-tone="blue"]   { --group-rgb: 137,188,246; }
    .header-nav .nav-menu-group[data-group-tone="mint"]   { --group-rgb: 115,214,190; }
    .header-nav .nav-menu-group[data-group-tone="violet"] { --group-rgb: 191,161,239; }
    .header-nav .nav-menu-group[data-group-tone="amber"]  { --group-rgb: 236,199,132; }
    .header-nav .nav-menu-group[data-group-tone] {
      border-color: rgba(var(--group-rgb), .31) !important;
      background: rgba(var(--group-rgb), .045) !important;
      transition: border-color .16s ease, background-color .16s ease;
    }
    .header-nav .nav-menu-group[data-group-tone]:hover {
      border-color: rgba(var(--group-rgb), .52) !important;
      background: rgba(var(--group-rgb), .075) !important;
    }
    .header-nav .nav-menu-group[data-group-tone] .nav-btn {
      border-color: rgba(var(--group-rgb), .23) !important;
    }
    .header-nav .nav-menu-group[data-group-tone] .nav-btn:hover,
    .header-nav .nav-menu-group[data-group-tone] .nav-btn:focus-visible {
      border-color: rgba(var(--group-rgb), .53) !important;
    }
    /* 신규 메뉴: 바깥으로 새어 나오는 잔광 + 테두리를 따라 도는 빛 */
    @property --new-orbit-angle {
      syntax: '<angle>';
      initial-value: 0deg;
      inherits: false;
    }
    .header-nav .nav-menu-group[data-group-tone] .nav-btn[data-new="true"] {
      isolation: isolate;
      border-color: rgba(var(--group-rgb), .53) !important;
      /* 바깥 잔광은 shadow로 처리해 버튼 레이아웃을 변경하지 않습니다. */
      box-shadow: 0 0 0 1px rgba(var(--group-rgb), .10),
                  0 0 7px 1px rgba(var(--group-rgb), .21),
                  0 0 13px 2px rgba(var(--group-rgb), .09) !important;
      animation: newMenuOuterGlow 5.4s ease-in-out infinite;
    }
    .header-nav .nav-menu-group[data-group-tone] .nav-btn[data-new="true"]::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: 1.6px;
      z-index: 1;
      pointer-events: none;
      /* conic-gradient의 밝은 구간이 모서리를 포함한 실제 테두리를 따라 회전 */
      background: conic-gradient(from var(--new-orbit-angle),
        transparent 0deg, transparent 266deg,
        rgba(var(--group-rgb), .08) 290deg,
        rgba(var(--group-rgb), .70) 321deg,
        rgba(255,255,255,.95) 337deg,
        rgba(var(--group-rgb), .68) 351deg,
        transparent 360deg);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      mask-composite: exclude;
      animation: newMenuOrbit 7s linear infinite;
    }
    .header-nav .nav-menu-group[data-group-tone] .nav-btn[data-new="true"]:hover,
    .header-nav .nav-menu-group[data-group-tone] .nav-btn[data-new="true"]:focus-visible {
      border-color: rgba(var(--group-rgb), .75) !important;
      box-shadow: 0 0 0 1px rgba(var(--group-rgb), .20),
                  0 0 9px 2px rgba(var(--group-rgb), .34),
                  0 0 17px 3px rgba(var(--group-rgb), .13) !important;
      animation-play-state: paused;
    }
    .header-nav .nav-menu-group[data-group-tone] .nav-btn[data-new="true"]:hover::before,
    .header-nav .nav-menu-group[data-group-tone] .nav-btn[data-new="true"]:focus-visible::before {
      animation-duration: 5.5s;
    }
    @keyframes newMenuOrbit {
      from { --new-orbit-angle: 0deg; }
      to   { --new-orbit-angle: 360deg; }
    }
    @keyframes newMenuOuterGlow {
      0%, 100% { box-shadow: 0 0 0 1px rgba(var(--group-rgb), .08), 0 0 5px 1px rgba(var(--group-rgb), .15), 0 0 11px 2px rgba(var(--group-rgb), .07); }
      50% { box-shadow: 0 0 0 1px rgba(var(--group-rgb), .15), 0 0 9px 2px rgba(var(--group-rgb), .26), 0 0 17px 3px rgba(var(--group-rgb), .10); }
    }
    @media (prefers-reduced-motion: reduce) {
      .header-nav .nav-menu-group[data-group-tone] .nav-btn[data-new="true"],
      .header-nav .nav-menu-group[data-group-tone] .nav-btn[data-new="true"]::before { animation: none !important; }
    }
  `;
  document.head.appendChild(compactGroupStyle);

  // 공통 메뉴 호버: 버튼(아이콘/텍스트 포함) 전체를 2배 확대하되 레이아웃은 유지합니다.
  // 헤더/내비게이션의 overflow:hidden 을 해제해 확대 영역이 잘리지 않도록 처리합니다.
  const hoverZoomStyle = document.createElement('style');
  hoverZoomStyle.textContent = `
    .header-wrap, .dashboard-header, .header-nav,
    .header-nav .nav-menu-group, .header-nav .nav-group-items {
      overflow: visible !important;
    }
    .header-nav .nav-menu-group { isolation: auto !important; }
    .header-nav .nav-menu-group:has(.nav-btn:hover),
    .header-nav .nav-menu-group:has(.nav-btn:focus-visible) {
      z-index: 100 !important;
    }
    .header-nav .nav-btn:hover,
    .header-nav .nav-btn:focus-visible {
      position: relative !important;
      z-index: 101 !important;
      transform: scale(2) !important;
      transform-origin: center center !important;
      animation: none !important;
      transition: transform .16s ease, background .16s ease, box-shadow .16s ease !important;
    }
    .header-nav .nav-btn:hover .nav-label,
    .header-nav .nav-btn:focus-visible .nav-label {
      visibility: visible !important;
    }
    @media (prefers-reduced-motion: reduce) {
      .header-nav .nav-btn:hover,
      .header-nav .nav-btn:focus-visible { transition: none !important; }
    }
  `;
  document.head.appendChild(hoverZoomStyle);

  // 즉시 표시되는 커스텀 메뉴 툴팁 (브라우저 기본 title 툴팁은 제거)
  const tipStyle = document.createElement('style');
  tipStyle.textContent = `
    .header-nav-tooltip {
      position: fixed; z-index: 2147483000; left: 0; top: 0;
      width: max-content; min-width: min(410px, calc(100vw - 20px)); max-width: min(630px, calc(100vw - 20px));
      padding: 18px 24px; border-radius: 20px;
      color: #f6faff; background: linear-gradient(140deg, #173a65, #102848);
      border: 1px solid rgba(175,210,255,.35);
      box-shadow: 0 10px 28px rgba(3,18,41,.29), inset 0 1px rgba(255,255,255,.08);
      font-family: Arial, 'Malgun Gothic', sans-serif;
      pointer-events: none; opacity: 0; visibility: hidden;
      transition: opacity .12s ease, visibility .12s ease;
      line-height: 1.4; box-sizing: border-box; text-align: left;
    }
    .header-nav-tooltip.visible { opacity: 1; visibility: visible; }
    .header-nav-tooltip-title { font-weight: 700; font-size: 24px; letter-spacing: -.2px; }
    .header-nav-tooltip-desc { margin-top: 10px; color: #bed5ee; font-size: 22px; }
    .header-nav-tooltip-category { margin-bottom: 10px; color: #91b9df; font-size: 18px; font-weight: 600; letter-spacing: .4px; }
    .header-nav-tooltip-features { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
    .header-nav-tooltip-feature { padding: 8px 14px; border-radius: 10px; background: rgba(var(--tip-rgb, 137,188,246), .13); border: 1px solid rgba(var(--tip-rgb, 137,188,246), .25); color: #deebfa; font-size: 20px; line-height: 1.2; white-space: nowrap; }
    .header-nav-tooltip-footer { margin-top: 18px; color: #84a5c8; font-size: 18px; text-align: right; }
    .header-nav-tooltip::after {
      content: ''; position: absolute; left: var(--tip-arrow-x, 50%);
      width: 18px; height: 18px; background: #17365e;
      border: 1px solid rgba(175,210,255,.35);
      transform: translateX(-50%) rotate(45deg);
    }
    .header-nav-tooltip.below::after { top: -10px; border-right: 0; border-bottom: 0; }
    .header-nav-tooltip.above::after { bottom: -10px; border-left: 0; border-top: 0; }
    @media (prefers-reduced-motion: reduce) {
      .header-nav-tooltip { transition: none; }
    }
  `;
  document.head.appendChild(tipStyle);
  const tooltip = document.createElement('div');
  tooltip.className = 'header-nav-tooltip below';
  tooltip.setAttribute('role', 'tooltip');
  const tipTitle = document.createElement('div');
  tipTitle.className = 'header-nav-tooltip-title';
  const tipCategory = document.createElement('div');
  tipCategory.className = 'header-nav-tooltip-category';
  const tipFeatures = document.createElement('div');
  tipFeatures.className = 'header-nav-tooltip-features';
  const tipFooter = document.createElement('div');
  tipFooter.className = 'header-nav-tooltip-footer';
  tipFooter.textContent = '클릭하여 이동 →';
  const tipDesc = document.createElement('div');
  tipDesc.className = 'header-nav-tooltip-desc';
  tooltip.append(tipCategory, tipTitle, tipDesc, tipFeatures, tipFooter);
  document.body.appendChild(tooltip);

  let activeTipButton = null;
  function placeTooltip(btn) {
    const r = btn.getBoundingClientRect();
    const w = tooltip.offsetWidth;
    const h = tooltip.offsetHeight;
    const mid = r.left + r.width / 2;
    const x = Math.max(10, Math.min(mid - w / 2, window.innerWidth - w - 10));
    const below = r.bottom + 14 + h <= window.innerHeight || r.top < h + 16;
    const y = below ? r.bottom + 14 : r.top - h - 14;
    tooltip.style.left = x + 'px';
    tooltip.style.top = Math.max(6, y) + 'px';
    tooltip.style.setProperty('--tip-arrow-x', Math.max(12, Math.min(w - 12, mid - x)) + 'px');
    tooltip.classList.toggle('below', below);
    tooltip.classList.toggle('above', !below);
  }
  function showTooltip(btn) {
    activeTipButton = btn;
    tipTitle.textContent = btn.dataset.tipTitle || btn.dataset.originalTitle || btn.textContent.trim();
    tipDesc.textContent = btn.dataset.tipDescription || '메뉴 열기';
    const parentGroup = btn.closest('.nav-menu-group');
    tipCategory.textContent = parentGroup?.querySelector('.nav-group-caption')?.textContent.replace(/\s+/g, ' ').trim() || '바로가기';
    const toneRgb = {blue: '137,188,246', mint: '115,214,190', violet: '191,161,239', amber: '236,199,132'};
    tooltip.style.setProperty('--tip-rgb', toneRgb[parentGroup?.dataset.groupTone] || toneRgb.blue);
    tipFeatures.replaceChildren();
    // data-tip-features에서 | 기호로 구분하며, 최대 3개의 기능 태그를 표시합니다.
    (btn.dataset.tipFeatures || '').split('|').map(x => x.trim()).filter(Boolean).slice(0, 3).forEach(feature => {
      const tag = document.createElement('span');
      tag.className = 'header-nav-tooltip-feature';
      tag.textContent = feature;
      tipFeatures.appendChild(tag);
    });
    tooltip.classList.add('visible');
    placeTooltip(btn);
  }
  function hideTooltip(btn) {
    if (btn && btn !== activeTipButton) return;
    activeTipButton = null;
    tooltip.classList.remove('visible');
  }
  document.querySelectorAll('.header-nav .nav-btn').forEach((btn) => {
    const originalTitle = btn.getAttribute('title') || '';
    btn.dataset.originalTitle = originalTitle;
    btn.removeAttribute('title');
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'touch') showTooltip(btn);
    });
    btn.addEventListener('pointerleave', () => hideTooltip(btn));
    btn.addEventListener('focus', () => showTooltip(btn));
    btn.addEventListener('blur', () => hideTooltip(btn));
    btn.addEventListener('click', () => hideTooltip(btn));
  });
  window.addEventListener('scroll', () => hideTooltip(), true);
  window.addEventListener('resize', () => {
    if (activeTipButton) placeTooltip(activeTipButton);
  });

  // ── 화면이 좁아지면, 메뉴 버튼들이 왼쪽의 "제목/버전" 영역과 맞닿는 순간부터
  //     왼쪽 버튼부터 순서대로 아이콘만 남기고 축소 ──
  const dashboardHeader = document.querySelector(".dashboard-header");
  const navEl = document.querySelector(".header-nav");
  const brandArea = document.querySelector(".brand-area");
  if (!dashboardHeader || !navEl || !brandArea) return;

  // 실제 메뉴 버튼들만 마크업에 등장한 순서(왼쪽→오른쪽) 그대로 수집
  const navButtons = Array.from(navEl.querySelectorAll(".nav-btn"));

  // 실제 텍스트 너비와 화면 여유 공간에 맞춰 최소 수의 메뉴만 접습니다.
  const MIN_GAP = 7;
  let rafId = null;

  function px(value) { return parseFloat(value) || 0; }

  function contentWidth(node) {
    const style = getComputedStyle(node);
    return node.getBoundingClientRect().width + px(style.marginLeft) + px(style.marginRight);
  }

  function getRequiredNavWidth() {
    const style = getComputedStyle(navEl);
    const children = Array.from(navEl.children).filter(el => getComputedStyle(el).display !== 'none');
    const gap = px(style.columnGap !== 'normal' ? style.columnGap : style.gap);
    return px(style.paddingLeft) + px(style.paddingRight) +
      children.reduce((sum, el) => sum + contentWidth(el), 0) +
      Math.max(0, children.length - 1) * gap;
  }

  function collapseNavButtons() {
    // 모두 펼친 상태에서 실측해야 제목이 짧은 페이지의 남는 공간까지 사용할 수 있습니다.
    navButtons.forEach(btn => btn.classList.remove('icon-only'));

    const headStyle = getComputedStyle(dashboardHeader);
    const headInnerWidth = dashboardHeader.clientWidth -
      px(headStyle.paddingLeft) - px(headStyle.paddingRight);
    const headerGap = px(headStyle.columnGap !== 'normal' ? headStyle.columnGap : headStyle.gap);
    const availableNavWidth = Math.max(0,
      headInnerWidth - contentWidth(brandArea) - Math.max(MIN_GAP, headerGap));

    // 메뉴별 아이콘 축소 시 그룹 테두리 폭도 매번 다시 계산됩니다.
    let i = 0;
    while (getRequiredNavWidth() > availableNavWidth + 0.5 && i < navButtons.length) {
      navButtons[i].classList.add('icon-only');
      i++;
    }
  }

  function scheduleCollapse() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(collapseNavButtons);
  }

  // 최초 렌더 이후 1회 계산
  scheduleCollapse();

  // 폰트/이미지 로딩이 끝나 실제 텍스트·아이콘 너비가 확정된 후 다시 한 번 계산
  window.addEventListener("load", scheduleCollapse);

  // 창 크기 변경 시 재계산
  window.addEventListener("resize", scheduleCollapse);

  // 헤더/브랜드 영역 폭이 바뀌는 모든 경우(폰트 로딩, 레이아웃 변화 등)도 감지
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(scheduleCollapse);
    ro.observe(dashboardHeader);
    ro.observe(brandArea);
  }
});
