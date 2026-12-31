// Shared login header. Generated from header.js and holiday-skin.js in this repository.
window.pageTitle='통합 로그인';
window.pageVersion='SSO';
function renderCommonHeader(){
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
}

function renderTeamHeader(pa){
const CLOUDFLARE_URL='https://etech-sse-cloudflare.vercel.app/';
const PALOALTO_URL='https://etech-sse-paloalto.vercel.app/';
const BROADCOM_URL='https://etech-symantec.github.io/';
const ADMIN_URL='https://etech-sse.vercel.app/';
const ADMIN_KEYWORD='sse';
const CALENDAR_URL='https://etech-calendar.vercel.app/';

const css=document.createElement('link');
css.rel='stylesheet';
css.href=pa?'/header-pa.css':'/header-cf.css';
document.head.appendChild(css);
const title=pa?'Palo Alto 팀 페이지':'Cloudflare 팀 페이지';
const version='SSO';
const needsAuth=false;
const menu=[{caption:'팀\n관리',items:[
 {id:'navProjects',icon:'▦',label:'프로젝트',tip:'로그인 후 프로젝트 관리로 이동'},
 {id:'navMembers',icon:'♙',label:'엔지니어',tip:'로그인 후 엔지니어 목록 및 가입 승인으로 이동'}
]}];
if(pa)menu.push({caption:'기술\n가이드',items:[
 {id:'navInitialConfig',icon:'⚙',label:'초기설정',tip:'Prisma Access SASE 초기 구축 및 정책 마이그레이션 가이드',href:PALOALTO_URL+'initial-config.html',newTab:true},
 {id:'navQuickConfig',icon:'⚡',label:'PoC구성',tip:'Internet-only Prisma Access PoC 구성 및 기능 검수',href:PALOALTO_URL+'quick-config.html',newTab:true},
 {id:'navSamlConfig',icon:'🔑',label:'SAML 연동',tip:'Microsoft Entra ID 및 Okta SAML 상세 연동 가이드',href:PALOALTO_URL+'saml-config.html',newTab:true}
]});
const paLogo='data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22%23FA582D%22%2F%3E%3Csvg%20x%3D%227%22%20y%3D%227%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22%23fff%22%3E%3Cpath%20d%3D%22m10.278%2015.443%201.705%201.705-3.426%203.426-3.427-3.426%208.592-8.591-1.705-1.705%203.426-3.426%203.427%203.426-8.592%208.591zM0%2012.017l3.426%203.426%208.591-8.59-3.426-3.427L0%2012.017zm11.983%205.13%203.426%203.427L24%2011.983l-3.426-3.426-8.591%208.59z%22%2F%3E%3C%2Fsvg%3E%3C%2Fsvg%3E';
const cfLogo='data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22cf%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23FCAF3C%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23F38020%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2215%22%20fill%3D%22%23fff6e9%22%2F%3E%3Cpath%20d%3D%22M13%2043h36c4%200%207-3%207-7s-3-7-7-7h-2c-2-8-9-13-17-13-8%200-15%206-17%2014-5%201-8%204-8%208%200%203%203%205%208%205z%22%20fill%3D%22url(%23cf)%22%2F%3E%3Cpath%20d%3D%22M20%2044h32c3%200%205-2%205-5s-2-5-5-5H35l-5%2010H20z%22%20fill%3D%22%23F6821F%22%2F%3E%3Cpath%20d%3D%22M24%2035h17%22%20stroke%3D%22%23fff%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E';
function esc(x){const span=document.createElement('span');span.textContent=String(x??'');return span.innerHTML.replaceAll('"','&quot;')}

function itemHTML(it){
  const isLink=!!it.href;
  const tag=isLink?'a':'button';
  let attrs=isLink?' href="'+esc(it.href)+'"'+(it.newTab?' target="_blank" rel="noopener"':''):' type="button"';
  if(it.id)attrs+=' id="'+esc(it.id)+'"';
  attrs+=' class="pa-nav-btn'+(it.active?' active':'')+'"'+(it.active?' aria-current="page"':'')+' data-tip="'+esc(it.tip||'')+'"';
  return '<'+tag+attrs+'><span class="pa-nav-icon">'+esc(it.icon||'')+'</span><span class="pa-nav-label">'+esc(it.label||'')+'</span></'+tag+'>';
}
const navHTML=menu.length?'<nav class="pa-header-nav" aria-label="'+(pa?'팔로알토':'클라우드플레어')+' 메뉴">'+menu.map(g=>
  '<div class="pa-menu-group"><span class="pa-group-caption">'+esc(g.caption||'')+'</span><div class="pa-group-items">'+(g.items||[]).map(itemHTML).join('')+'</div></div>'
).join('')+'</nav>':'';
const accountHTML=needsAuth?'<div class="pa-account"><span class="pa-account-name" id="myName"></span><span class="pa-account-role" id="myRole"></span><button type="button" id="logout" class="pa-logout">로그아웃</button></div>':'';

const el=document.createElement('div');
el.className='pa-header-wrap'+(needsAuth?' pa-needs-auth':'');
el.innerHTML='<div class="pa-dashboard-header">'+
 '<div class="pa-brand-area"><button type="button" class="pa-home-btn pa-brand-switcher" id="paBrandSwitcher" aria-label="브랜드 페이지 선택" aria-haspopup="dialog" aria-expanded="false" aria-controls="paBrandPopup" title="클라우드플레어 / 팔로알토 / 브로드컴 페이지 선택"><span class="pa-home-icon pa-brand-icon" aria-hidden="true"><img src="'+(pa?paLogo:cfLogo)+'" alt="" loading="eager"></span></button>'+
 '<div class="pa-brand-copy"><span class="pa-header-title">'+title+'</span><div class="pa-brand-meta"><span class="pa-header-version">'+version+'</span><span class="pa-header-subtitle">by 이테크시스템</span></div></div></div>'+
 ((navHTML||accountHTML)?'<div class="pa-header-actions">'+navHTML+accountHTML+'</div>':'')+
 '</div>';
document.body.prepend(el);

/* 브랜드 선택 팝업 */
const switcher=el.querySelector('#paBrandSwitcher');
const chooser=document.createElement('div');
chooser.id='paBrandPopup';
chooser.className='pa-brand-popup';
chooser.setAttribute('role','dialog');
chooser.setAttribute('aria-label','이동할 브랜드 페이지 선택');
chooser.hidden=true;
chooser.innerHTML='<div class="pa-brand-popup-title">이동할 페이지 선택</div>'+
 '<div class="pa-brand-choices">'+
 '<a class="pa-brand-choice" href="'+CLOUDFLARE_URL+'" aria-label="클라우드플레어 팀 페이지로 이동"><span class="pa-brand-choice-image"><img src="'+cfLogo+'"  alt="Cloudflare" loading="lazy"></span><span class="pa-brand-choice-name">클라우드플레어</span></a>'+
 '<a class="pa-brand-choice" href="'+PALOALTO_URL+'" aria-label="팔로알토 팀 페이지로 이동"><span class="pa-brand-choice-image"><img src="'+paLogo+'"  alt="Palo Alto Networks" loading="lazy"></span><span class="pa-brand-choice-name">팔로알토</span></a>'+
 '<a class="pa-brand-choice" href="'+BROADCOM_URL+'" aria-label="브로드컴 페이지로 이동"><span class="pa-brand-choice-image"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Broadcom_logo_%282016-present%29.svg" alt="Broadcom" loading="lazy"></span><span class="pa-brand-choice-name">브로드컴</span></a>'+
 '</div>';
el.querySelector('.pa-brand-area').append(chooser);
function closeChooser(restore=false){
  if(chooser.hidden)return;
  chooser.hidden=true;
  switcher.setAttribute('aria-expanded','false');
  if(restore)switcher.focus();
}
function openChooser(){
  chooser.hidden=false;
  switcher.setAttribute('aria-expanded','true');
  chooser.querySelector('.pa-brand-choice')?.focus();
}
switcher.addEventListener('click',()=>{
  if(chooser.hidden)openChooser();else closeChooser(true);
});
document.addEventListener('pointerdown',e=>{
  if(!chooser.hidden&&!chooser.contains(e.target)&&!switcher.contains(e.target))closeChooser();
});

/* 팝업이 열린 상태의 키보드: Esc / "sse"(admin) / "1"(캘린더) / Tab 포커스 순환 */
const openNewTab=url=>window.open(url,'_blank','noopener');
let keyBuf='';
let keyTimer=null;
document.addEventListener('keydown',e=>{
  if(chooser.hidden)return;
  if(e.key==='Escape'){e.preventDefault();closeChooser(true);keyBuf='';return;}
  if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&(e.code==='Digit1'||e.code==='Numpad1')){
    e.preventDefault();keyBuf='';openNewTab(CALENDAR_URL);return;
  }
  /* 한글 IME 상태에서도 동작하도록 e.key 대신 e.code(KeyS, KeyE)로 판별 */
  if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^Key[A-Z]$/.test(e.code)){
    keyBuf=(keyBuf+e.code.slice(3).toLowerCase()).slice(-ADMIN_KEYWORD.length);
    clearTimeout(keyTimer);
    keyTimer=setTimeout(()=>{keyBuf='';},1500);
    if(keyBuf===ADMIN_KEYWORD){e.preventDefault();keyBuf='';openNewTab(ADMIN_URL);return;}
  }
  if(e.key==='Tab'){
    const links=[...chooser.querySelectorAll('.pa-brand-choice')];
    if(e.shiftKey&&document.activeElement===links[0]){e.preventDefault();links[links.length-1].focus();}
    else if(!e.shiftKey&&document.activeElement===links[links.length-1]){e.preventDefault();links[0].focus();}
  }
});

/* 메뉴 툴팁 */
const buttons=[...el.querySelectorAll('.pa-nav-btn')];
const tip=document.createElement('div');tip.className='pa-tip';tip.setAttribute('aria-hidden','true');document.body.append(tip);
function hideTip(){tip.classList.remove('visible');tip.setAttribute('aria-hidden','true')}
function showTip(btn){
  const rect=btn.getBoundingClientRect();
  tip.replaceChildren();
  const label=document.createElement('strong');label.textContent=btn.textContent.trim();
  const desc=document.createElement('span');desc.textContent=btn.dataset.tip||'';
  tip.append(label,desc);tip.classList.add('visible');tip.setAttribute('aria-hidden','false');
  const w=tip.offsetWidth,h=tip.offsetHeight;
  tip.style.left=Math.max(10,Math.min(innerWidth-w-10,rect.left+rect.width/2-w/2))+'px';
  tip.style.top=(rect.bottom+h+10>innerHeight?Math.max(10,rect.top-h-11):rect.bottom+11)+'px';
}
buttons.forEach(b=>{b.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')showTip(b)});b.addEventListener('pointerleave',hideTip);b.addEventListener('focus',()=>showTip(b));b.addEventListener('blur',hideTip);b.addEventListener('click',hideTip)});
window.addEventListener('scroll',hideTip,true);
window.addEventListener('resize',()=>{hideTip();fit()});

/* 화면이 좁아지면 왼쪽 메뉴 버튼부터 아이콘만 남기고 축소 */
function fit(){
  buttons.forEach(b=>b.classList.remove('icon-only'));
  const header=el.querySelector('.pa-dashboard-header'),brand=el.querySelector('.pa-brand-area'),nav=el.querySelector('.pa-header-nav'),account=el.querySelector('.pa-account');
  if(!header||!brand||!nav)return;
  if(innerWidth<=600)return;
  const available=header.clientWidth-brand.getBoundingClientRect().width-(account?account.getBoundingClientRect().width:0)-45;
  let i=0;
  while(nav.getBoundingClientRect().width>available&&i<buttons.length){buttons[i++].classList.add('icon-only')}
}
requestAnimationFrame(fit);
window.addEventListener('load',fit);

css.addEventListener('load',fit);
for(const [id,view] of [['navProjects','projects'],['navMembers','members']]){
 const btn=el.querySelector('#'+id);
 btn.setAttribute('aria-pressed','false');
 btn.addEventListener('click',()=>{
   el.querySelectorAll('button.pa-nav-btn').forEach(b=>{
     b.classList.toggle('active',b===btn);
     b.setAttribute('aria-pressed',String(b===btn));
   });
   el.dataset.destination=view;
   document.getElementById('teamDestination').textContent='로그인 후 '+btn.querySelector('.pa-nav-label').textContent+' 화면으로 이동합니다.';
 });
}
}
function renderLoginHeader(app){
 if(app==='paloalto'||app==='cloudflare')renderTeamHeader(app==='paloalto');
 else renderCommonHeader();
}
/*!
 * holiday-skin.js  v2  —  기념일 자동 스킨 (색상 + 폰트 + 버튼 모양 + 애니메이션 + 헤더 장식)
 *
 * - 기념일 BEFORE_DAYS(5)일 전 ~ 기념일 당일 +AFTER_DAYS(1)일까지 해당 스킨 적용
 * - 그 외 기간에는 아무것도 하지 않음 → 기존(기본) 스킨 그대로
 * - 기준 시간은 방문자 PC 시간대와 무관하게 한국(Asia/Seoul) 날짜
 *
 * 미리보기(주소 뒤에 붙여서 테스트)
 *   ?skin=halloween            특정 스킨 강제 적용
 *   ?date=2026-12-20           그 날짜인 것처럼 동작
 *   ?skin=off                  스킨 끄기
 *
 * 스킨 한 개의 구성 (HOLIDAYS 배열의 항목)
 *   vars  : 색상 팔레트
 *   look  : 폰트 / 버튼 모양 / 호버 애니메이션 / 헤더 테두리·하단 장식 / 카드 모양 (아래 DEFAULT_LOOK 참고)
 *   fx    : 화면 효과 레이어 목록. 레이어마다 움직임(m)이 다름
 *           m: fall snow petals leaves rise float twinkle fly confetti rain drift
 */
(function () {
  "use strict";

  var BEFORE_DAYS = 5; // 기념일 며칠 전부터
  var AFTER_DAYS = 1;   // 기념일 당일 + 며칠 후까지

  /* ------------------------------------------------------------------ */
  /* 0. 도우미: 색 묶음 / 헤더 하단 장식(SVG·CSS 패턴)                     */
  /* ------------------------------------------------------------------ */
  function V(bg, text, card, cardText, cardBorder, a, b, shadow, headerBg, headerTitle, headerText, headerSub) {
    return {
      bg: bg, text: text, card: card, cardText: cardText, cardBorder: cardBorder,
      a: a, b: b, shadow: shadow,
      headerBg: headerBg, headerTitle: headerTitle, headerText: headerText, headerSub: headerSub
    };
  }

  function svgUrl(w, h, inner) {
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='" + w + "' height='" + h + "'>" + inner + "</svg>";
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }
  // 모든 edge: { bg: CSS background 값, h: 높이(px) }
  var E = {
    teeth: function (c) { return { h: 9, bg: svgUrl(14, 9, "<path d='M0 9L7 0L14 9Z' fill='" + c + "'/>") + " repeat-x 0 100%/14px 9px" }; },
    scallop: function (c) { return { h: 8, bg: svgUrl(16, 8, "<circle cx='8' cy='0' r='8' fill='" + c + "'/>") + " repeat-x 0 0/16px 8px" }; },
    drip: function (c) {
      var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='30' height='10' viewBox='0 0 30 14' preserveAspectRatio='none'>" +
        "<path d='M0 0H30V5Q30 9 27 9Q24 9 24 5Q24 13 20 13Q16 13 16 6Q16 10 12 10Q8 10 8 5Q8 8 4 8Q0 8 0 3Z' fill='" + c + "'/></svg>";
      return { h: 10, bg: 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") repeat-x 0 0/30px 10px' };
    },
    wave: function (c) { return { h: 10, bg: svgUrl(40, 10, "<path d='M0 6Q10 0 20 6T40 6V10H0Z' fill='" + c + "'/>") + " repeat-x 0 100%/40px 10px" }; },
    grass: function (c) { return { h: 11, bg: svgUrl(20, 11, "<path d='M0 11L3 3L6 11L9 1L12 11L15 4L18 11Z' fill='" + c + "'/>") + " repeat-x 0 100%/20px 11px" }; },
    candy: function () { return { h: 7, bg: "repeating-linear-gradient(45deg,#ffffff 0 7px,#d6112f 7px 14px)" }; },
    dancheong: function () { return { h: 6, bg: "linear-gradient(90deg,#1d4e9e 0 20%,#d62828 20% 40%,#f4d03f 40% 60%,#1e7a4c 60% 80%,#2b2b2b 80% 100%) 0 0/120px 100%" }; },
    rainbow: function () { return { h: 7, bg: "linear-gradient(90deg,#ff5f5f,#ffb703,#ffe45e,#7bd389,#4cc9f0,#a779ff,#ff5fa2)" }; },
    straw: function () { return { h: 7, bg: "repeating-linear-gradient(90deg,#e0b050 0 3px,#a8741f 3px 6px)" }; },
    dots: function (c) { return { h: 9, bg: "radial-gradient(circle," + c + " 2.6px,transparent 3px) 0 0/13px 9px" }; },
    split: function (a, b) { return { h: 6, bg: "linear-gradient(90deg," + a + " 50%," + b + " 50%)" }; },
    gold: function () { return { h: 4, bg: "repeating-linear-gradient(90deg,#ffd76a 0 14px,#1e5bd8 14px 28px)" }; },
    ink: function (c) { return { h: 4, bg: "linear-gradient(90deg,transparent," + c + " 10%," + c + " 90%,transparent)" }; },
    line: function (c) { return { h: 3, bg: c }; },
    pencil: function () { return { h: 6, bg: "repeating-linear-gradient(90deg,#f2b705 0 16px,#e0a000 16px 32px)" }; }
  };

  /* ------------------------------------------------------------------ */
  /* 1. 룩앤필 기본값 (스킨의 look 에서 필요한 것만 덮어씀)                 */
  /* ------------------------------------------------------------------ */
  var DEFAULT_LOOK = {
    font: null,            // 구글 폰트 패밀리 이름 (null 이면 기존 폰트 유지)
    fontQuery: null,       // 구글 폰트 URL 의 family= 값 직접 지정(굵기 지정 등)
    titleSize: 21, titleWeight: 800, titleSpacing: "-0.018em",
    navSize: 11, navSize2: null, navWeight: 400, navSpacing: "0",
    navRadius: "999px", navBorderW: "1px", navBorderStyle: "solid", navBorderColor: null,
    navFill: null, navColor: null, navShadow: null,
    navPalette: null,      // 메뉴 버튼마다 돌아가며 쓰는 색 목록 (CSS 변수 --pc)
    navHover: "jelly",     // jelly wiggle bounce pulse heart shake float flicker stamp none
    hoverBg: null,         // null=포인트 그라데이션, "pc"=팔레트 색
    hoverColor: "#fff",
    headRadius: "12px", headBorderW: "1px", headBorderStyle: "solid", headBorderColor: null,
    headBg: null, headShadow: null, homeRadius: "8px", groupRadius: null,
    edge: null,            // 헤더 하단 장식 E.xxx() / null 이면 이모지 띠
    strip: true,
    sweep: false,          // 헤더 위로 빛이 지나가는 효과
    menuSize: 22, cardRadius: "20px", cardBorderW: "1px", cardBorderStyle: "solid",
    cardFill: null, cardBorderColor: null, cardShadow: null, cardIdle: "float", cardPalette: null, cardOrigin: null,
    bgPattern: null, bgSize: null,
    badgeRadius: "999px",
    extra: ""              // 스킨 전용 추가 CSS ( & = html[data-holiday-skin] )
  };

  /* ------------------------------------------------------------------ */
  /* 2. 기념일 / 스킨 정의                                              */
  /*    fixed: [월, 일] 매년 고정 / dates: {연도:'YYYY-MM-DD'} 음력 등    */
  /* ------------------------------------------------------------------ */
  var HOLIDAYS = [

    /* ===== 🎃 할로윈 : 으스스한 손글씨 + 삐죽한 이빨 테두리 + 박쥐가 날아다님 ===== */
    {
      id: "halloween", name: "Halloween", fixed: [10, 31],
      message: "Happy Halloween!", favicon: "🎃", ornament: " 🎃",
      vars: V("linear-gradient(135deg,#150826,#2a1145,#4a1d0a)", "#ffd9a8", "rgba(48,22,72,0.55)", "#ffb347", "rgba(255,140,0,0.55)",
        "#ff7518", "#7b2cbf", "rgba(0,0,0,0.45)", "linear-gradient(90deg,#1d0b33,#3a1560)", "#ff9a3c", "#ffd9a8", "#b8a0d6"),
      look: {
        font: "East Sea Dokdo", titleSize: 29, titleWeight: 400, titleSpacing: "0.03em", navSize: 14, menuSize: 26,
        navRadius: "4px 14px 4px 14px", navBorderW: "2px", navBorderStyle: "dashed", navBorderColor: "rgba(255,140,0,.75)",
        navHover: "shake", headRadius: "6px", headBorderW: "2px", edge: E.teeth("#ff7518"),
        cardRadius: "6px 28px 6px 28px", cardBorderW: "2px", cardBorderStyle: "dashed", cardIdle: "sway",
        extra: "& .header-title{animation:hs-k-flick 3.4s steps(1) infinite;}"
      },
      fx: [
        { m: "fly", p: ["🦇"], n: 7, s: [20, 36], d: [9, 17] },
        { m: "twinkle", p: ["👻"], n: 4, s: [28, 44], o: 0.9 },
        { m: "fall", p: ["🎃", "🕸️", "🍬"], n: 8, s: [16, 28], d: [12, 20] }
      ]
    },

    /* ===== 🎄 크리스마스 : 통통한 폰트 + 장식 구슬 버튼 + 캔디케인 + 눈 ===== */
    {
      id: "christmas", name: "Christmas", fixed: [12, 25],
      message: "Merry Christmas!", favicon: "🎄", ornament: " 🎄",
      vars: V("linear-gradient(135deg,#0b3524,#14573c,#5a1320)", "#ffffff", "rgba(255,255,255,0.14)", "#ffffff", "rgba(255,215,120,0.8)",
        "#d6112f", "#12a150", "rgba(0,0,0,0.4)", "linear-gradient(90deg,#0d4a31,#8c1427)", "#ffffff", "#fff3d6", "#ffd6d6"),
      look: {
        font: "Jua", titleSize: 23, titleWeight: 400, titleSpacing: "0.01em", navSize: 11.5, menuSize: 22,
        navPalette: ["#d6112f", "#12a150"], navBorderW: "2px", navBorderColor: "rgba(255,255,255,.85)", navColor: "#fff",
        navFill: "radial-gradient(circle at 30% 22%,rgba(255,255,255,.55),transparent 38%),var(--pc)",
        navHover: "jelly", hoverBg: "pc", headRadius: "18px", headBorderW: "3px", headBorderColor: "rgba(255,255,255,.9)",
        edge: E.candy(), cardRadius: "50%", cardBorderW: "4px", cardBorderStyle: "solid", cardIdle: "swing", cardOrigin: "50% -14px",
        extra: ""
      },
      fx: [
        { m: "snow", p: ["❄️", "❅", "❆"], n: 24, s: [11, 26], d: [9, 17], sw: 40, rot: 30 },
        { m: "fall", p: ["⭐", "🎁", "🎄"], n: 5, s: [18, 28], d: [14, 22] },
        { m: "twinkle", p: ["✨", "🔴", "🟢", "🟡"], n: 10, s: [10, 18] }
      ]
    },

    /* ===== 🎆 새해 : 명조 서체 + 금테 각진 버튼 + 지나가는 빛 + 불꽃 ===== */
    {
      id: "newyear", name: "새해", fixed: [1, 1],
      message: "Happy New Year!", favicon: "🎆", ornament: " 🎆",
      vars: V("linear-gradient(135deg,#0a1030,#1b2559,#3b2a6e)", "#ffe9a8", "rgba(255,255,255,0.10)", "#ffd76a", "rgba(255,215,106,0.7)",
        "#ffb703", "#d62ea0", "rgba(0,0,0,0.5)", "linear-gradient(90deg,#0d1538,#2c2470)", "#ffd76a", "#ffeab8", "#b9b5e8"),
      look: {
        font: "Noto Serif KR", fontQuery: "Noto+Serif+KR:wght@600;800", titleSize: 21, titleWeight: 800, titleSpacing: "0.07em",
        navSize: 11, navWeight: 600, navSpacing: "0.06em", menuSize: 20,
        navRadius: "2px", navBorderColor: "rgba(255,215,106,.75)", navFill: "rgba(255,215,106,.07)", navColor: "#ffe9a8",
        navHover: "none", hoverBg: "linear-gradient(135deg,#ffd76a,#ffb703)", hoverColor: "#1a1230",
        headRadius: "4px", headBorderW: "4px", headBorderStyle: "double", headBorderColor: "#ffd76a",
        edge: E.line("linear-gradient(90deg,transparent,#ffd76a,transparent)"), sweep: true,
        cardRadius: "0", cardBorderW: "4px", cardBorderStyle: "double", cardIdle: "none"
      },
      fx: [
        { m: "twinkle", p: ["🎆", "✨", "⭐", "🎇"], n: 14, s: [18, 40] },
        { m: "confetti", p: ["#ffd76a", "#ff6fb5", "#8fb8ff", "#ffffff"], n: 22, s: [10, 18], d: [5, 9] },
        { m: "rise", p: ["🥂"], n: 2, s: [26, 32], d: [16, 22] }
      ]
    },

    /* ===== 🧧 설날 : 바탕체 + 한지 느낌 겹테두리 + 오방색 단청 띠 + 등불 ===== */
    {
      id: "seollal", name: "설날", message: "새해 복 많이 받으세요!",
      dates: { 2027: "2027-02-06", 2028: "2028-01-26", 2029: "2029-02-13", 2030: "2030-02-03" },
      favicon: "🧧", ornament: " 🧧",
      vars: V("linear-gradient(135deg,#fff6e3,#ffe7bf,#ffd6cc)", "#7a1f1f", "rgba(255,250,235,0.85)", "#8f1d1d", "rgba(179,23,29,0.7)",
        "#d62828", "#f4a300", "rgba(122,31,31,0.18)", "linear-gradient(90deg,#fff1d0,#ffd9b0)", "#b3171d", "#7a1f1f", "#a35a2a"),
      look: {
        font: "Gowun Batang", fontQuery: "Gowun+Batang:wght@400;700", titleSize: 22, titleWeight: 700, titleSpacing: "0.02em",
        navSize: 11, navWeight: 700, menuSize: 21,
        navRadius: "3px", navBorderW: "3px", navBorderStyle: "double", navBorderColor: "rgba(179,23,29,.7)",
        navFill: "rgba(255,250,235,.92)", navHover: "pulse", hoverBg: "linear-gradient(135deg,#d62828,#b3171d)",
        headRadius: "4px", headBorderW: "3px", headBorderStyle: "double", headBorderColor: "#b3171d", edge: E.dancheong(),
        cardRadius: "4px", cardBorderW: "3px", cardBorderStyle: "double", cardIdle: "sway"
      },
      fx: [
        { m: "rise", p: ["🏮"], n: 5, s: [24, 38], d: [18, 28], sw: 40, rot: 20 },
        { m: "petals", p: ["🌸"], n: 10, s: [14, 24], d: [11, 19], sw: 120 },
        { m: "leaves", p: ["🧧", "🍊"], n: 4, s: [22, 30], d: [16, 24] }
      ]
    },

    /* ===== 💖 발렌타인 : 손글씨 + 바늘땀(점선) 리본 + 레이스 하단 + 두근두근 ===== */
    {
      id: "valentine", name: "발렌타인데이", fixed: [2, 14],
      message: "Happy Valentine's Day!", favicon: "💖", ornament: " 💖",
      vars: V("linear-gradient(135deg,#fff0f5,#ffd9e8,#ffc4dc)", "#8a1c4a", "rgba(255,255,255,0.7)", "#9d174d", "rgba(255,61,129,0.7)",
        "#ff3d81", "#b5179e", "rgba(157,23,77,0.18)", "linear-gradient(90deg,#ffe3ee,#ffc6dd)", "#c2185b", "#8a1c4a", "#b0577e"),
      look: {
        font: "Gaegu", fontQuery: "Gaegu:wght@400;700", titleSize: 25, titleWeight: 700, titleSpacing: "0", navSize: 13, navWeight: 700, menuSize: 24,
        navBorderW: "2px", navBorderStyle: "dashed", navBorderColor: "#ff6fa5", navFill: "linear-gradient(180deg,#fff,#ffe1ee)",
        navHover: "heart", hoverBg: "linear-gradient(135deg,#ff3d81,#b5179e)",
        headRadius: "26px", headBorderW: "3px", headBorderStyle: "dashed", headBorderColor: "#ff6fa5", edge: E.scallop("#ff9ec4"),
        cardRadius: "30px", cardBorderW: "3px", cardBorderStyle: "dashed", cardIdle: "pulse"
      },
      fx: [
        { m: "float", p: ["💖", "💝", "💕", "💗"], n: 16, s: [16, 36], d: [9, 16], sw: 60, rot: 30 },
        { m: "petals", p: ["🌹"], n: 5, s: [16, 24], d: [12, 18] },
        { m: "twinkle", p: ["✨"], n: 6, s: [12, 20] }
      ]
    },

    /* ===== 🌕 추석 : 명조 + 한옥 창문(아치) 카드 + 볏짚 띠 + 낙엽이 흔들리며 떨어짐 ===== */
    {
      id: "chuseok", name: "추석", message: "풍성한 한가위 되세요!",
      dates: { 2026: "2026-09-25", 2027: "2027-09-15", 2028: "2028-10-03", 2029: "2029-09-22", 2030: "2030-09-12" },
      favicon: "🌕", ornament: " 🌕",
      vars: V("linear-gradient(135deg,#fff8e8,#ffe5b8,#f2c48c)", "#5b3a12", "rgba(255,255,255,0.6)", "#6b3f10", "rgba(184,116,42,0.75)",
        "#e07a1f", "#8c4a0f", "rgba(91,58,18,0.2)", "linear-gradient(90deg,#ffedc9,#f7cf9b)", "#9a4a0c", "#5b3a12", "#8a6a3c"),
      look: {
        font: "Nanum Myeongjo", fontQuery: "Nanum+Myeongjo:wght@400;800", titleSize: 21, titleWeight: 800, navSize: 11, navWeight: 800, menuSize: 20,
        navBorderW: "2px", navBorderColor: "#b8742a", navFill: "linear-gradient(180deg,#fff6dc,#f6dcaa)",
        navHover: "float", hoverBg: "linear-gradient(135deg,#e07a1f,#8c4a0f)",
        headRadius: "10px", headBorderW: "4px", headBorderColor: "#8a5a1a", edge: E.straw(),
        cardRadius: "999px 999px 22px 22px", cardBorderW: "3px", cardBorderColor: null, cardIdle: "float",
        extra: "& .menu-btn{box-shadow:0 0 26px rgba(255,214,120,.55),0 8px 18px var(--hs-shadow) !important;}"
      },
      fx: [
        { m: "leaves", p: ["🍂", "🍁"], n: 14, s: [18, 32], d: [10, 18], sw: 90 },
        { m: "twinkle", p: ["🌕"], n: 2, s: [60, 84], o: 0.35, t: [6, 10] },
        { m: "fall", p: ["🌾", "🥮"], n: 4, s: [18, 26], d: [14, 22] }
      ]
    },

    /* ===== 🍬 화이트데이 : 말랑한 폰트 + 사탕 컬러 버튼 + 물방울 무늬 + 비눗방울 ===== */
    {
      id: "whiteday", name: "화이트데이", fixed: [3, 14],
      message: "Happy White Day!", favicon: "🍬", ornament: " 🍬",
      vars: V("linear-gradient(135deg,#ffffff,#e8f4ff,#d6ebff)", "#2b5a8a", "rgba(255,255,255,0.8)", "#2f6fb0", "rgba(255,255,255,1)",
        "#5aa9f0", "#b48cf2", "rgba(60,110,170,0.18)", "linear-gradient(90deg,#f4faff,#d9ecff)", "#2f6fb0", "#2b5a8a", "#6a8fb5"),
      look: {
        font: "Gowun Dodum", titleSize: 22, titleWeight: 400, navSize: 11, menuSize: 21,
        navPalette: ["#7cc4ff", "#c7a2ff", "#ffb3d9", "#8fe0c4"], navBorderW: "2px", navBorderColor: "var(--pc)",
        navFill: "#ffffff", navColor: "#2b5a8a", navHover: "jelly", hoverBg: "pc",
        headRadius: "22px", headBorderW: "3px", headBorderColor: "#ffffff", edge: E.dots("#ffffff"),
        cardRadius: "30px", cardBorderW: "4px", cardBorderColor: null, cardIdle: "float",
        bgPattern: "radial-gradient(circle,rgba(255,255,255,.9) 3px,transparent 4px)", bgSize: "42px 42px"
      },
      fx: [
        { m: "float", p: ["🫧"], n: 12, s: [20, 42], d: [10, 18], o: 0.75 },
        { m: "petals", p: ["🍬", "🍭", "🤍", "💙"], n: 9, s: [14, 24], d: [11, 19] }
      ]
    },

    /* ===== 🌳 식목일 : 손글씨 + 나뭇잎 모양 버튼/헤더 + 풀잎 하단 + 나비 ===== */
    {
      id: "arborday", name: "식목일", fixed: [4, 5],
      message: "나무를 심어요!", favicon: "🌳", ornament: " 🌳",
      vars: V("linear-gradient(135deg,#f3fbe9,#dff3c8,#c6e8a8)", "#2e5a1c", "rgba(255,255,255,0.65)", "#2f6b1f", "rgba(80,160,60,0.7)",
        "#4caf50", "#9ccc3c", "rgba(46,90,28,0.2)", "linear-gradient(90deg,#eaf8d8,#cfeab0)", "#2f7d1f", "#2e5a1c", "#6f9a58"),
      look: {
        font: "Gamja Flower", titleSize: 26, titleWeight: 400, navSize: 13, menuSize: 24,
        navRadius: "14px 2px 14px 2px", navBorderW: "2px", navBorderColor: "#5fae3a", navFill: "linear-gradient(135deg,#f6ffe9,#d6f0b0)",
        navHover: "wiggle", hoverBg: "linear-gradient(135deg,#4caf50,#9ccc3c)",
        headRadius: "8px 30px 8px 30px", headBorderW: "3px", headBorderColor: "#5fae3a", edge: E.grass("#5fae3a"),
        cardRadius: "34px 6px 34px 6px", cardBorderW: "3px", cardIdle: "sway"
      },
      fx: [
        { m: "leaves", p: ["🍃", "🌿"], n: 12, s: [16, 28], d: [10, 17], sw: 80 },
        { m: "fly", p: ["🦋"], n: 4, s: [20, 28], d: [12, 20] },
        { m: "twinkle", p: ["🌱"], n: 4, s: [20, 30] }
      ]
    },

    /* ===== 🌍 지구의 날 : 또렷한 고딕 + 물결 하단 + 물방울 모양 카드 + 빗방울 ===== */
    {
      id: "earthday", name: "지구의 날", fixed: [4, 22],
      message: "Happy Earth Day!", favicon: "🌍", ornament: " 🌍",
      vars: V("linear-gradient(135deg,#e6f7ff,#d2f1e2,#bfe8cf)", "#1f5a4a", "rgba(255,255,255,0.65)", "#1d6b57", "rgba(30,155,215,0.7)",
        "#1e9bd7", "#2eb872", "rgba(30,90,74,0.2)", "linear-gradient(90deg,#dff4ff,#c6ecd8)", "#1a7d62", "#1f5a4a", "#5f9a88"),
      look: {
        font: "Sunflower", fontQuery: "Sunflower:wght@300;700", titleSize: 21, titleWeight: 700, navSize: 11, navWeight: 700, menuSize: 21,
        navRadius: "8px", navBorderW: "2px", navBorderColor: "#1e9bd7", navFill: "linear-gradient(180deg,#ffffff,#d3f0ff)",
        navHover: "float", hoverBg: "linear-gradient(135deg,#1e9bd7,#2eb872)",
        headRadius: "16px", headBorderW: "2px", headBorderColor: "#1e9bd7", edge: E.wave("#1e9bd7"),
        cardRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", cardBorderW: "3px", cardIdle: "float"
      },
      fx: [
        { m: "rain", p: ["💧"], n: 18, s: [12, 20], d: [1.4, 2.6], sw: -25, rot: 0 },
        { m: "float", p: ["🌍"], n: 2, s: [46, 60], d: [24, 34], o: 0.6 },
        { m: "leaves", p: ["🌱", "🍃"], n: 5, s: [16, 24], d: [12, 18] }
      ]
    },

    /* ===== 🎈 어린이날 : 장난감 블록 버튼(알록달록) + 무지개 띠 + 통통 튀는 카드 ===== */
    {
      id: "childrensday", name: "어린이날", fixed: [5, 5],
      message: "즐거운 어린이날!", favicon: "🎈", ornament: " 🎈",
      vars: V("linear-gradient(135deg,#fff9d6,#ffe3f0,#d9f0ff)", "#6a3d9a", "rgba(255,255,255,0.8)", "#7b3fbf", "#ffffff",
        "#ff5fa2", "#33a1fd", "rgba(120,80,170,0.2)", "linear-gradient(90deg,#fff3b8,#ffd3ea,#cfeaff)", "#e0408a", "#6a3d9a", "#8a7ab5"),
      look: {
        font: "Single Day", titleSize: 24, titleWeight: 400, navSize: 12, menuSize: 22,
        navPalette: ["#ff5fa2", "#ffb703", "#4cc9f0", "#7bd389", "#a779ff"], navRadius: "10px", navBorderW: "2px", navBorderColor: "rgba(255,255,255,.9)",
        navFill: "var(--pc)", navColor: "#ffffff", navShadow: "0 3px 0 rgba(0,0,0,.2)",
        navHover: "bounce", hoverBg: "pc",
        headRadius: "22px", headBorderW: "4px", headBorderColor: "#ffffff", headShadow: "0 5px 0 #ffb703,0 10px 20px rgba(120,80,170,.25)",
        edge: E.rainbow(),
        cardPalette: ["#ff5fa2", "#ffb703", "#4cc9f0", "#7bd389"], cardRadius: "40px", cardBorderW: "5px", cardBorderColor: "var(--pc)", cardIdle: "bounce",
        extra: "& .menu-btn{box-shadow:0 8px 0 color-mix(in srgb,var(--pc) 70%,#000),0 12px 20px rgba(0,0,0,.12) !important;}"
      },
      fx: [
        { m: "rise", p: ["🎈"], n: 9, s: [28, 44], d: [12, 20], sw: 50 },
        { m: "confetti", p: ["#ff5fa2", "#ffb703", "#4cc9f0", "#7bd389", "#a779ff"], n: 26, s: [10, 18], d: [4, 8] },
        { m: "petals", p: ["🌈", "🧸", "🎠"], n: 5, s: [24, 34], d: [12, 18] }
      ]
    },

    /* ===== 💐 어버이날 : 따뜻한 손글씨 + 꽃잎 모양 카드 + 레이스 + 꽃잎이 흩날림 ===== */
    {
      id: "parentsday", name: "어버이날", fixed: [5, 8],
      message: "감사합니다, 사랑합니다", favicon: "💐", ornament: " 💐",
      vars: V("linear-gradient(135deg,#fff5f5,#ffe0e0,#ffcfd2)", "#8c1f2d", "rgba(255,255,255,0.7)", "#a3202f", "rgba(224,100,120,0.8)",
        "#e0334c", "#ff8fa3", "rgba(140,31,45,0.18)", "linear-gradient(90deg,#ffeaea,#ffcdd2)", "#c2182f", "#8c1f2d", "#b26a74"),
      look: {
        font: "Hi Melody", titleSize: 26, titleWeight: 400, navSize: 13, menuSize: 25,
        navBorderW: "2px", navBorderColor: "#f2a1b0", navFill: "linear-gradient(180deg,#ffffff,#ffe3e8)",
        navHover: "float", hoverBg: "linear-gradient(135deg,#e0334c,#ff8fa3)",
        headRadius: "30px", headBorderW: "2px", headBorderColor: "#f2a1b0", edge: E.scallop("#f7b5c1"),
        cardRadius: "12px 60px 12px 60px", cardBorderW: "4px", cardBorderStyle: "double", cardIdle: "sway"
      },
      fx: [
        { m: "petals", p: ["🌸", "🌷", "💐"], n: 14, s: [16, 28], d: [11, 19], sw: 140 },
        { m: "twinkle", p: ["❤️"], n: 6, s: [14, 22] },
        { m: "float", p: ["💗"], n: 4, s: [16, 26], d: [12, 18] }
      ]
    },

    /* ===== 🌻 스승의 날 : 분필 손글씨 + 칠판/나무 액자 헤더 + 공책 카드 ===== */
    {
      id: "teachersday", name: "스승의 날", fixed: [5, 15],
      message: "스승의 은혜에 감사드립니다", favicon: "🌻", ornament: " 🌻",
      vars: V("linear-gradient(135deg,#fffbe6,#fff0b8,#e6f2c2)", "#5a4a10", "rgba(255,253,242,0.9)", "#5a4a10", "rgba(201,162,74,0.9)",
        "#f2b705", "#6fb33a", "rgba(90,74,16,0.18)", "linear-gradient(135deg,#1e4a3a,#2a5a48)", "#f7f4e8", "#f7f4e8", "#c8d8c0"),
      look: {
        font: "Nanum Pen Script", titleSize: 30, titleWeight: 400, titleSpacing: "0.02em", navSize: 15, navSpacing: "0.02em", menuSize: 27,
        navRadius: "6px", navBorderW: "2px", navBorderStyle: "dashed", navBorderColor: "rgba(255,255,255,.75)", navFill: "transparent",
        navHover: "wiggle", hoverBg: "#f7f4e8", hoverColor: "#1d3b2e",
        headRadius: "6px", headBorderW: "7px", headBorderColor: "#9b6a35",
        headBg: "radial-gradient(circle at 30% 20%,rgba(255,255,255,.1),transparent 50%),linear-gradient(135deg,#1e4a3a,#2a5a48)",
        headShadow: "inset 0 0 22px rgba(0,0,0,.4),0 8px 20px rgba(0,0,0,.2)", edge: E.pencil(),
        cardRadius: "4px", cardBorderW: "3px", cardBorderStyle: "dashed", cardIdle: "sway",
        cardFill: "linear-gradient(90deg,transparent 18px,rgba(230,80,80,.5) 18px 19px,transparent 19px),repeating-linear-gradient(180deg,transparent 0 26px,rgba(90,150,220,.3) 26px 27px),#fffdf2",
        extra: "& .header-title{text-shadow:0 0 3px rgba(255,255,255,.55) !important;}"
      },
      fx: [
        { m: "drift", p: ["✏️", "📚", "🍎", "🔔"], n: 9, s: [18, 28], d: [16, 26], sw: 60, rot: 90 },
        { m: "petals", p: ["🌻"], n: 4, s: [22, 30], d: [12, 18] },
        { m: "twinkle", p: ["⭐"], n: 5, s: [14, 22] }
      ]
    },

    /* ===== 🎗️ 현충일 : 절제된 명조 + 검은 헤더 + 장식/움직임 최소화 ===== */
    {
      id: "memorialday", name: "현충일", fixed: [6, 6],
      message: "호국영령을 기립니다", favicon: "🎗️", ornament: " 🎗️",
      vars: V("linear-gradient(135deg,#f4f4f4,#e4e4e6,#d2d3d8)", "#2a2a2e", "rgba(255,255,255,0.7)", "#2a2a2e", "rgba(60,60,70,0.5)",
        "#3a3a42", "#8a8a96", "rgba(0,0,0,0.12)", "linear-gradient(90deg,#111114,#26262b)", "#f2f2f2", "#e8e8ea", "#9a9aa5"),
      look: {
        font: "Song Myung", titleSize: 22, titleWeight: 400, titleSpacing: "0.08em", navSize: 11, navSpacing: "0.04em", menuSize: 22,
        navRadius: "2px", navBorderColor: "rgba(255,255,255,.3)", navFill: "transparent", navHover: "none",
        hoverBg: "rgba(255,255,255,.16)", hoverColor: "#ffffff",
        headRadius: "2px", headBorderColor: "#55555d", headShadow: "0 4px 12px rgba(0,0,0,.25)", edge: E.line("#ffffff"), strip: false,
        cardRadius: "2px", cardBorderColor: null, cardShadow: "0 4px 10px rgba(0,0,0,.12)", cardIdle: "none"
      },
      fx: [
        { m: "drift", p: ["🕊️", "🎗️"], n: 4, s: [22, 30], d: [26, 38], o: 0.7, sw: 30, rot: 20 },
        { m: "drift", p: ["🌺"], n: 3, s: [18, 24], d: [28, 40], o: 0.5 }
      ]
    },

    /* ===== 🏖️ 여름휴가 : 굵은 포스터 폰트 + 파도 하단 + 구름이 흘러감 ===== */
    {
      id: "summer", name: "여름휴가", fixed: [7, 25],
      message: "시원한 여름 보내세요!", favicon: "🏖️", ornament: " 🏖️",
      vars: V("linear-gradient(135deg,#e0f7ff,#b8ecff,#ffe9b0)", "#0b5c7a", "rgba(255,255,255,0.7)", "#0b6d92", "rgba(255,159,28,0.8)",
        "#00a8e8", "#ff9f1c", "rgba(11,92,122,0.2)", "linear-gradient(90deg,#d6f4ff,#ffe6a8)", "#0877a0", "#0b5c7a", "#5f98ad"),
      look: {
        font: "Black Han Sans", titleSize: 21, titleWeight: 400, titleSpacing: "0.01em", navSize: 11, menuSize: 21,
        navBorderW: "2px", navBorderColor: "#ff9f1c", navFill: "linear-gradient(180deg,#ffffff,#ffe9b0)",
        navHover: "bounce", hoverBg: "linear-gradient(135deg,#00a8e8,#ff9f1c)",
        headRadius: "14px 14px 30px 30px", headBorderW: "2px", headBorderColor: "#00a8e8", edge: E.wave("#00a8e8"),
        cardRadius: "50% 50% 24px 24px", cardBorderW: "3px", cardIdle: "float"
      },
      fx: [
        { m: "fly", p: ["☁️"], n: 4, s: [34, 56], d: [40, 70], o: 0.8 },
        { m: "float", p: ["🫧", "🐚"], n: 8, s: [16, 30], d: [10, 17] },
        { m: "twinkle", p: ["☀️"], n: 2, s: [36, 48], t: [4, 7] },
        { m: "fall", p: ["🍉", "🍦", "🌴"], n: 4, s: [22, 30], d: [12, 20] }
      ]
    },

    /* ===== 🌺 광복절 : 각진 고딕 + 태극 빨강/파랑 번갈아 버튼 + 비둘기가 날아감 ===== */
    {
      id: "liberationday", name: "광복절", fixed: [8, 15],
      message: "광복절을 기념합니다", favicon: "🌺", ornament: " 🌺",
      vars: V("linear-gradient(135deg,#ffffff,#eef3fb,#fbeaec)", "#0d2f6b", "rgba(255,255,255,0.85)", "#0b3a8a", "rgba(0,71,160,0.4)",
        "#cd2e3a", "#0047a0", "rgba(13,47,107,0.18)", "linear-gradient(90deg,#ffffff,#e6edf9)", "#0047a0", "#0d2f6b", "#cd2e3a"),
      look: {
        font: "Do Hyeon", titleSize: 22, titleWeight: 400, titleSpacing: "0.02em", navSize: 11, menuSize: 22,
        navPalette: ["#cd2e3a", "#0047a0"], navRadius: "0", navBorderW: "2px", navBorderColor: "var(--pc)", navFill: "#ffffff", navColor: "var(--pc)",
        navHover: "stamp", hoverBg: "pc",
        headRadius: "0", headBorderW: "3px", headBorderColor: "#0047a0", edge: E.split("#cd2e3a", "#0047a0"),
        cardPalette: ["#cd2e3a", "#0047a0"], cardRadius: "0", cardBorderW: "3px", cardBorderColor: "var(--pc)", cardIdle: "none",
        extra: "& .menu-btn{color:var(--pc) !important;}& .menu-btn:hover{color:#fff !important;background:var(--pc) !important;}"
      },
      fx: [
        { m: "fly", p: ["🕊️"], n: 5, s: [24, 36], d: [10, 18] },
        { m: "confetti", p: ["#cd2e3a", "#0047a0"], n: 16, s: [10, 16], d: [6, 10] },
        { m: "twinkle", p: ["🌺"], n: 6, s: [20, 32] }
      ]
    },

    /* ===== 한 한글날 : 붓글씨 + 인장(도장) 버튼 + 먹선 하단 + 글자가 먹처럼 번졌다 사라짐 ===== */
    {
      id: "hangul", name: "한글날", fixed: [10, 9],
      message: "한글날을 축하합니다", favicon: "한", ornament: " 한글",
      vars: V("linear-gradient(135deg,#fbf6e9,#f3ead2,#e9dcb9)", "#1f2a44", "rgba(255,255,255,0.65)", "#1f2a44", "rgba(192,57,43,0.85)",
        "#2b4c7e", "#c0392b", "rgba(31,42,68,0.2)", "linear-gradient(90deg,#f7efd9,#eadfc0)", "#1f3a6e", "#1f2a44", "#7a7560"),
      look: {
        font: "Nanum Brush Script", titleSize: 30, titleWeight: 400, titleSpacing: "0.03em", navSize: 15, menuSize: 27,
        navRadius: "3px", navBorderW: "2px", navBorderColor: "#c0392b", navFill: "rgba(255,255,255,.6)", navColor: "#1f2a44",
        navHover: "stamp", hoverBg: "#c0392b",
        headRadius: "2px", headBorderW: "1px", headBorderColor: "#1f2a44", edge: E.ink("#1f2a44"),
        cardRadius: "3px", cardBorderW: "3px", cardBorderColor: null, cardIdle: "none",
        bgPattern: "repeating-linear-gradient(0deg,rgba(120,100,60,.05) 0 1px,transparent 1px 5px)", bgSize: "100% 5px"
      },
      fx: [
        { m: "twinkle", p: ["ㄱ", "ㅏ", "ㅎ", "ㅁ", "ㅅ", "ㅣ", "ㅗ", "ㄴ"], n: 14, s: [34, 64], o: 0.3, c: "#1f2a44", t: [4, 8] },
        { m: "drift", p: ["ㄱ", "ㅏ", "ㅎ", "ㅁ"], n: 5, s: [22, 32], d: [20, 30], o: 0.45, c: "#c0392b" }
      ]
    },

    /* ===== 🍫 빼빼로데이 : 초콜릿/딸기 톤 유지, 버튼은 단색 계열 고대비로 가독성 우선 ===== */
    {
      id: "pepero", name: "빼빼로데이", fixed: [11, 11],
      message: "Happy Pepero Day!", favicon: "🍫", ornament: " 🍫",
      vars: V("linear-gradient(135deg,#3b1f14,#5a3020,#8a1c2b)", "#ffe0c2", "rgba(255,255,255,0.12)", "#ffe0c2", "rgba(255,200,160,0.5)",
        "#e63946", "#b5651d", "rgba(0,0,0,0.45)", "linear-gradient(90deg,#3f2216,#7a2230)", "#ffd2a8", "#ffe0c2", "#d9a98c"),
      look: {
        font: "Yeon Sung", titleSize: 22, titleWeight: 400, titleSpacing: "0.02em", navSize: 11, menuSize: 22,
        navRadius: "9px", navBorderW: "1px", navBorderColor: "#b98b6c", navColor: "#fff6eb",
        navFill: "repeating-linear-gradient(90deg,#b9825c 0 18px,#70432f 18px 20px) top/100% 3px no-repeat,repeating-linear-gradient(90deg,#70432f 0 18px,#b9825c 18px 20px) bottom/100% 3px no-repeat,linear-gradient(180deg,#67402f,#492719)",
        navHover: "none", hoverBg: "linear-gradient(135deg,#7b3942,#633528)", hoverColor: "#ffffff",
        headRadius: "4px", headBorderW: "4px", headBorderColor: "#2b150c",
        headBg: "repeating-linear-gradient(90deg,rgba(0,0,0,.3) 0 2px,transparent 2px 52px),linear-gradient(90deg,#4a2412,#6b3a1d,#7a2230)",
        edge: E.drip("#ff8fb1"),
        cardRadius: "12px", cardBorderW: "2px", cardBorderColor: "#b98b6c", cardIdle: "none",
        cardFill: "linear-gradient(145deg,#633b2b,#43251c)",
        extra: "& .menu-btn{font-family:'Paperlogy','Noto Sans KR',sans-serif !important;font-weight:700 !important;letter-spacing:-.02em !important;color:#fff6eb !important;text-shadow:0 1px 2px rgba(0,0,0,.35) !important;}" +
          "& .menu-btn:hover{color:#ffffff !important;}" +
          "& .header-nav .nav-btn,& .header-nav .nav-btn .nav-label{font-family:'Paperlogy','Noto Sans KR',sans-serif !important;font-weight:700 !important;letter-spacing:0 !important;text-shadow:none !important;}" +
          "& .header-nav .nav-btn .nav-label{color:#fff6eb !important;}" +
          "& .header-nav .nav-btn:hover .nav-label{color:#ffffff !important;}"
      },
      fx: [
        { m: "fall", p: ["🍫", "🍪", "🍓", "🥨"], n: 10, s: [18, 30], d: [10, 18] },
        { m: "confetti", p: ["#ff7aa8", "#ffd36a", "#8fd3ff", "#ffffff"], n: 22, s: [8, 13], d: [5, 9] }
      ]
    },

    /* ===== 🥬 김치의 날 : 배추의 초록·고춧가루의 붉은색·옹기 톤, 선명한 버튼 대비 ===== */
    {
      id: "kimchi", name: "김치의 날", fixed: [11, 22],
      message: "우리 김치의 맛과 멋을 기념해요!", favicon: "🥬", ornament: " 🥬",
      vars: V("linear-gradient(140deg,#f5f4e7,#e8f0d7,#f7e7d9)", "#274332", "#fffaf2", "#283a2c", "#76956a",
        "#a92d2b", "#42764b", "rgba(35,62,42,.18)", "linear-gradient(105deg,#23472f,#416c43,#8a332b)", "#fff4d8", "#fffaf0", "#d7e6c7"),
      look: {
        titleSize: 21, titleWeight: 800, navSize: 11, navWeight: 700, menuSize: 22,
        navRadius: "10px", navBorderW: "1px", navBorderColor: "#d6e5c9",
        navFill: "linear-gradient(180deg,#355c3a,#284b32)", navColor: "#fffaf0",
        navHover: "none", hoverBg: "linear-gradient(135deg,#8b302b,#682b28)", hoverColor: "#ffffff",
        headRadius: "12px", headBorderW: "2px", headBorderColor: "#8dac74",
        edge: E.grass("#b7cf88"),
        cardRadius: "17px", cardBorderW: "2px", cardBorderColor: "#8ba87b",
        cardFill: "linear-gradient(145deg,#fffcf5,#f0f3e4)", cardIdle: "none",
        cardShadow: "0 9px 22px rgba(41,70,44,.18),0 2px 5px rgba(41,70,44,.10)",
        extra: "& .menu-btn{font-family:'Paperlogy','Noto Sans KR',sans-serif !important;font-weight:800 !important;color:#283a2c !important;text-shadow:none !important;}" +
          "& .menu-btn:hover{color:#ffffff !important;}" +
          "& .header-nav .nav-btn .nav-label{font-family:'Paperlogy','Noto Sans KR',sans-serif !important;font-weight:700 !important;color:#fffaf0 !important;text-shadow:none !important;}" +
          "& .header-nav .nav-btn:hover .nav-label{color:#ffffff !important;}"
      },
      fx: [
        { m: "fall", p: ["🥬", "🌶️", "🥕", "🧄"], n: 11, s: [19, 31], d: [11, 19], o: .8 },
        { m: "drift", p: ["🍃", "🥬"], n: 7, s: [17, 27], d: [17, 27], o: .7 },
        { m: "confetti", p: ["#ba4938", "#7d9c52", "#f3d39b"], n: 14, s: [7, 11], d: [7, 12], o: .65 }
      ]
    },

    /* ===== 🎉 창립기념일 : 회사 기본 폰트 + 골드 프리미엄 테두리 + 지나가는 빛 + 색종이 ===== */
    {
      /* 이테크시스템 창립기념일 — 매년 6/1 (주년 계산 기준 연도 founded: 2009 — 실제 창립 연도와 다르면 수정)
         priority:true 로 바꾸면 다른 스킨과 기간이 겹쳐도 항상 창립기념일 스킨이 우선합니다. */
      id: "founding", name: "창립기념일", fixed: [6, 1], founded: 2009, priority: false,
      message: function (year) { return "이테크시스템 창립 " + (year - 2009) + "주년을 축하합니다!"; },
      favicon: "🎉", ornament: " 🎉",
      vars: V("linear-gradient(135deg,#eef4ff,#dbe8ff,#fff1c9)", "#0b2a5b", "rgba(255,255,255,0.75)", "#123a8a", "rgba(242,183,5,0.9)",
        "#1e5bd8", "#f2b705", "rgba(11,42,91,0.2)", "linear-gradient(90deg,#0b1d3a,#123a69,#6b5210)", "#ffd76a", "#fff3c9", "#a9bde0"),
      look: {
        titleSize: 22, titleWeight: 800, titleSpacing: "0.02em", navSize: 11, navWeight: 600, menuSize: 21,
        navRadius: "8px", navBorderColor: "rgba(255,215,106,.85)", navFill: "rgba(255,215,106,.1)", navColor: "#fff3c9",
        navHover: "pulse", hoverBg: "linear-gradient(135deg,#ffd76a,#f2b705)", hoverColor: "#1a1a2e",
        headRadius: "12px", headBorderW: "2px", headBorderColor: "#ffd76a",
        headShadow: "0 8px 26px rgba(242,183,5,.35),0 2px 6px rgba(0,0,0,.2)", edge: E.gold(), sweep: true,
        cardRadius: "14px", cardBorderW: "2px", cardIdle: "float"
      },
      fx: [
        { m: "confetti", p: ["#f2b705", "#1e5bd8", "#ff6fb5", "#7bd389", "#ffd76a"], n: 28, s: [10, 18], d: [4, 8] },
        { m: "twinkle", p: ["✨", "🏆", "🎉"], n: 8, s: [20, 34] },
        { m: "rise", p: ["🎈"], n: 5, s: [28, 40], d: [14, 22] }
      ]
    }
  ];


  /* ------------------------------------------------------------------ */
  /* 2-1. 메뉴 툴팁(.header-nav-tooltip) 스킨                             */
  /*   anim: pop jelly fade float drop dropbounce bounce swing unroll    */
  /*         sprout bubble heart splash stamp shake ink write            */
  /*   arrow: diamond | ball | none                                      */
  /*   deco/extra: 추가 CSS ( @T = 툴팁 선택자, & = html[data-holiday-skin] ) */
  /* ------------------------------------------------------------------ */
  var DEFAULT_TIP = {
    titleSize: 13, descSize: 11, titleWeight: 700, titleSpacing: "-.1px",
    bg: "var(--hs-header-bg)", color: "var(--hs-header-text)", titleColor: "var(--hs-header-title)", descColor: "var(--hs-header-sub)",
    border: "1px solid color-mix(in srgb,var(--hs-a) 55%,transparent)", radius: "10px",
    shadow: "0 10px 28px var(--hs-shadow)", pad: "9px 13px",
    arrow: "diamond", arrowBg: "#17365e", arrowBorder: "rgba(175,210,255,.35)",
    icon: "", descIcon: "", anim: "pop", animDur: ".38s", deco: "", extra: ""
  };
  var SHINE = "@T::before{content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;" +
    "background:linear-gradient(100deg,transparent 30%,rgba(255,235,160,.38) 50%,transparent 70%) -120% 0/60% 100% no-repeat;" +
    "animation:hs-tip-shine 2.6s ease-in-out .35s infinite;}";
  var TIPS = {
    halloween: {
      titleSize: 17, descSize: 13, titleWeight: 400, bg: "linear-gradient(140deg,#2a1145,#150826)", color: "#ffd9a8",
      titleColor: "#ff9a3c", descColor: "#c9b3e6", border: "2px dashed #ff7518", radius: "4px 16px 4px 16px",
      shadow: "0 0 18px rgba(255,117,24,.45),0 10px 24px rgba(0,0,0,.5)", arrowBg: "#2a1145", arrowBorder: "#ff7518",
      icon: "🎃", descIcon: "🦇", anim: "shake", animDur: ".45s"
    },
    christmas: {
      titleSize: 14, descSize: 12, titleWeight: 400, bg: "linear-gradient(140deg,#14573c,#0b3524)", color: "#ffffff",
      titleColor: "#ffffff", descColor: "#ffe6b0", border: "3px solid #ffffff", radius: "18px", pad: "12px 14px 9px",
      shadow: "0 10px 22px rgba(0,0,0,.4)", arrowBg: "#14573c", arrowBorder: "#ffffff", icon: "🎄", descIcon: "🎁", anim: "jelly", animDur: ".55s",
      deco: "@T::before{content:\"\";position:absolute;left:10px;right:10px;top:-9px;height:9px;" +
        "background:" + svgUrl(18, 9, "<path d='M0 9Q0 0 9 0Q18 0 18 9Z' fill='#fff'/>") + " repeat-x 0 100%/18px 9px;pointer-events:none;}"
    },
    newyear: {
      titleSize: 13, descSize: 11, titleWeight: 800, titleSpacing: ".06em", bg: "linear-gradient(140deg,#0d1538,#2c2470)", color: "#ffeab8",
      titleColor: "#ffd76a", descColor: "#b9b5e8", border: "3px double #ffd76a", radius: "2px",
      shadow: "0 0 22px rgba(255,215,106,.35),0 10px 24px rgba(0,0,0,.5)", arrowBg: "#1b1c55", arrowBorder: "#ffd76a",
      icon: "✨", descIcon: "🎆", anim: "fade", animDur: ".5s", deco: SHINE
    },
    seollal: {
      titleSize: 14, descSize: 12, titleWeight: 700, bg: "linear-gradient(180deg,#fffaf0,#ffe9c6)", color: "#7a1f1f",
      titleColor: "#b3171d", descColor: "#a35a2a", border: "3px double #b3171d", radius: "3px", pad: "13px 14px 9px",
      shadow: "0 8px 20px rgba(122,31,31,.3)", arrowBg: "#fff3da", arrowBorder: "#b3171d", icon: "🧧", descIcon: "🏮", anim: "unroll", animDur: ".4s",
      deco: "@T::before{content:\"\";position:absolute;left:-3px;right:-3px;top:-3px;height:5px;background:" + E.dancheong().bg + ";pointer-events:none;}"
    },
    valentine: {
      titleSize: 15, descSize: 13, titleWeight: 700, bg: "linear-gradient(140deg,#ffffff,#ffe1ee)", color: "#8a1c4a",
      titleColor: "#c2185b", descColor: "#b0577e", border: "2px dashed #ff6fa5", radius: "20px", pad: "10px 16px",
      shadow: "0 8px 20px rgba(255,61,129,.3)", arrow: "ball", arrowBg: "#ffe1ee", arrowBorder: "#ff6fa5", icon: "💖", descIcon: "💌", anim: "heart", animDur: ".6s"
    },
    chuseok: {
      titleSize: 13, descSize: 11, titleWeight: 800, bg: "linear-gradient(180deg,#fff6dc,#f6dcaa)", color: "#5b3a12",
      titleColor: "#9a4a0c", descColor: "#8a6a3c", border: "3px solid #8a5a1a", radius: "14px",
      shadow: "0 8px 20px rgba(91,58,18,.35)", arrowBg: "#f6dcaa", arrowBorder: "#8a5a1a", icon: "🌕", descIcon: "🍂", anim: "swing", animDur: ".75s"
    },
    whiteday: {
      titleSize: 14, descSize: 12, titleWeight: 400, bg: "#ffffff", color: "#2b5a8a", titleColor: "#2f6fb0", descColor: "#6a8fb5",
      border: "4px solid #bfe0ff", radius: "24px", pad: "10px 16px", shadow: "0 8px 22px rgba(90,169,240,.35)",
      arrow: "ball", arrowBg: "#ffffff", arrowBorder: "#bfe0ff", icon: "🍬", descIcon: "🫧", anim: "bubble", animDur: ".5s"
    },
    arborday: {
      titleSize: 16, descSize: 13, titleWeight: 400, bg: "linear-gradient(135deg,#f6ffe9,#d6f0b0)", color: "#2e5a1c",
      titleColor: "#2f7d1f", descColor: "#5f8a48", border: "3px solid #5fae3a", radius: "18px 3px 18px 3px",
      shadow: "0 8px 18px rgba(46,90,28,.3)", arrowBg: "#e2f6c4", arrowBorder: "#5fae3a", icon: "🌱", descIcon: "🍃", anim: "sprout", animDur: ".5s"
    },
    earthday: {
      titleSize: 13, descSize: 11, titleWeight: 700, bg: "linear-gradient(180deg,#ffffff,#cfeeff)", color: "#1f5a4a",
      titleColor: "#1a7d62", descColor: "#3f8a9a", border: "2px solid #1e9bd7", radius: "12px", pad: "9px 13px 13px",
      shadow: "0 8px 20px rgba(30,155,215,.35)", arrowBg: "#e6f7ff", arrowBorder: "#1e9bd7", icon: "🌍", descIcon: "💧", anim: "drop", animDur: ".45s",
      deco: "@T::before{content:\"\";position:absolute;left:0;right:0;bottom:0;height:10px;background:" + E.wave("#1e9bd7").bg + ";opacity:.45;border-radius:0 0 10px 10px;pointer-events:none;}"
    },
    childrensday: {
      titleSize: 16, descSize: 13, titleWeight: 400, bg: "linear-gradient(140deg,#fff7b8,#ffd3ea)", color: "#6a3d9a",
      titleColor: "#e0408a", descColor: "#7b3fbf", border: "4px solid #ffffff", radius: "20px", pad: "10px 15px",
      shadow: "0 5px 0 #ff5fa2,0 12px 22px rgba(120,80,170,.3)", arrowBg: "#ffffff", arrowBorder: "#ffffff", icon: "🎈", descIcon: "🎠", anim: "bounce", animDur: ".6s"
    },
    parentsday: {
      titleSize: 16, descSize: 13, titleWeight: 400, bg: "linear-gradient(140deg,#ffffff,#ffe3e8)", color: "#8c1f2d",
      titleColor: "#c2182f", descColor: "#b26a74", border: "4px double #f2a1b0", radius: "12px 32px 12px 32px", pad: "10px 16px",
      shadow: "0 8px 20px rgba(224,51,76,.28)", arrowBg: "#ffeef0", arrowBorder: "#f2a1b0", icon: "💐", descIcon: "❤️", anim: "float", animDur: ".6s"
    },
    teachersday: {
      titleSize: 19, descSize: 15, titleWeight: 400, bg: "linear-gradient(135deg,#1e4a3a,#2a5a48)", color: "#f7f4e8",
      titleColor: "#fff8d8", descColor: "#c8d8c0", border: "5px solid #9b6a35", radius: "6px", pad: "8px 14px",
      shadow: "inset 0 0 18px rgba(0,0,0,.4),0 8px 18px rgba(0,0,0,.35)", arrowBg: "#9b6a35", arrowBorder: "#9b6a35",
      icon: "✏️", descIcon: "📎", anim: "write", animDur: ".7s",
      extra: "@T .header-nav-tooltip-desc{border-top:1px dashed rgba(255,255,255,.5);padding-top:3px;}"
    },
    memorialday: {
      titleSize: 13, descSize: 11, titleWeight: 400, titleSpacing: ".08em", bg: "#141416", color: "#e8e8ea",
      titleColor: "#f2f2f2", descColor: "#9a9aa5", border: "1px solid #55555d", radius: "2px",
      shadow: "0 6px 16px rgba(0,0,0,.4)", arrowBg: "#141416", arrowBorder: "#55555d", anim: "fade", animDur: ".55s"
    },
    summer: {
      titleSize: 13, descSize: 11, titleWeight: 400, bg: "linear-gradient(140deg,#d6f4ff,#ffe6a8)", color: "#0b5c7a",
      titleColor: "#0877a0", descColor: "#5f98ad", border: "2px solid #00a8e8", radius: "14px 14px 24px 24px", pad: "9px 14px 11px",
      shadow: "0 8px 20px rgba(0,168,232,.35)", arrowBg: "#d6f4ff", arrowBorder: "#00a8e8", icon: "🏖️", descIcon: "🌊", anim: "splash", animDur: ".5s"
    },
    liberationday: {
      titleSize: 14, descSize: 12, titleWeight: 400, titleSpacing: ".02em", bg: "#ffffff", color: "#0d2f6b",
      titleColor: "#0047a0", descColor: "#cd2e3a", border: "3px solid #0047a0", radius: "0",
      shadow: "6px 6px 0 #cd2e3a", arrowBg: "#ffffff", arrowBorder: "#0047a0", icon: "🌺", descIcon: "🕊️", anim: "stamp", animDur: ".4s"
    },
    hangul: {
      titleSize: 21, descSize: 16, titleWeight: 400, bg: "linear-gradient(135deg,#fbf6e9,#eadfc0)", color: "#1f2a44",
      titleColor: "#1f3a6e", descColor: "#c0392b", border: "2px solid #c0392b", radius: "3px", pad: "8px 14px",
      shadow: "0 8px 18px rgba(31,42,68,.3)", arrowBg: "#f5edd5", arrowBorder: "#c0392b", icon: "한", anim: "ink", animDur: ".6s"
    },
    pepero: {
      titleSize: 14, descSize: 12, titleWeight: 400, pad: "13px 14px 9px", color: "#ffe0c2",
      bg: "repeating-linear-gradient(90deg,rgba(0,0,0,.28) 0 2px,transparent 2px 46px),linear-gradient(135deg,#6b3a1d,#4a2412)",
      titleColor: "#ffd2a8", descColor: "#e9b9a0", border: "3px solid #2b150c", radius: "6px",
      shadow: "0 8px 18px rgba(0,0,0,.45)", arrowBg: "#4a2412", arrowBorder: "#2b150c", icon: "🍫", descIcon: "🍓", anim: "dropbounce", animDur: ".65s",
      deco: "@T::before{content:\"\";position:absolute;left:-3px;right:-3px;top:-3px;height:10px;background:" + E.drip("#ff8fb1").bg + ";border-radius:6px 6px 0 0;pointer-events:none;}"
    },
    kimchi: {
      titleSize: 13, descSize: 11, titleWeight: 800,
      bg: "linear-gradient(145deg,#fffaf0,#edf3e0)", color: "#283a2c",
      titleColor: "#8e2c26", descColor: "#416c43",
      border: "2px solid #75946b", radius: "12px", pad: "10px 14px",
      shadow: "0 10px 23px rgba(29,65,37,.24)", arrowBg: "#edf3e0", arrowBorder: "#75946b",
      icon: "🥬", descIcon: "🌶️", anim: "sprout", animDur: ".48s"
    },
    founding: {
      titleSize: 13, descSize: 11, titleWeight: 800, bg: "linear-gradient(140deg,#0b1d3a,#123a69 60%,#6b5210)", color: "#fff3c9",
      titleColor: "#ffd76a", descColor: "#a9bde0", border: "2px solid #ffd76a", radius: "10px",
      shadow: "0 0 24px rgba(242,183,5,.4),0 10px 24px rgba(0,0,0,.4)", arrowBg: "#123a69", arrowBorder: "#ffd76a",
      icon: "🎉", descIcon: "🏆", anim: "pop", animDur: ".4s", deco: SHINE
    }
  };

  /* ------------------------------------------------------------------ */
  /* 3. 날짜 계산 (전부 "일 단위 정수"로 비교 → 시간대/서머타임 영향 없음)  */
  /* ------------------------------------------------------------------ */
  var MS_DAY = 86400000;
  function dayNum(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / MS_DAY); }
  function parseYMD(s) {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return p ? dayNum(+p[1], +p[2], +p[3]) : null;
  }
  function seoulToday() {
    var s = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
    return parseYMD(s);
  }
  function yearOf(day) { return new Date(day * MS_DAY).getUTCFullYear(); }

  function occurrence(h, year) {
    if (h.fixed) return dayNum(year, h.fixed[0], h.fixed[1]);
    if (h.dates && h.dates[year]) return parseYMD(h.dates[year]);
    return null;
  }

  /**
   * today(일 정수)에 적용할 {holiday, diff, year} 반환. 없으면 null.
   * diff = 기념일 - 오늘  (3 → D-3, 0 → 당일, -1 → D+1)
   * 기간이 겹치면: priority 스킨 우선 → 기념일에 날짜상 가장 가까운 것 → 동률이면 아직 안 지난 쪽
   */
  function pickHoliday(today) {
    var Y = yearOf(today), found = [];
    HOLIDAYS.forEach(function (h) {
      for (var y = Y - 1; y <= Y + 1; y++) {
        var day = occurrence(h, y);
        if (day == null) continue;
        var diff = day - today;
        if (diff <= BEFORE_DAYS && diff >= -AFTER_DAYS) found.push({ holiday: h, diff: diff, year: y });
      }
    });
    if (!found.length) return null;
    found.sort(function (a, b) {
      var pa = a.holiday.priority ? 1 : 0, pb = b.holiday.priority ? 1 : 0;
      return (pb - pa) || (Math.abs(a.diff) - Math.abs(b.diff)) || (b.diff - a.diff);
    });
    return found[0];
  }

  // Node 테스트용
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { pickHoliday: pickHoliday, dayNum: dayNum, HOLIDAYS: HOLIDAYS };
  }
  if (typeof document === "undefined") return;
  if (window.__holidaySkinLoaded) return;
  window.__holidaySkinLoaded = true;

  /* ------------------------------------------------------------------ */
  /* 4. 오늘 적용할 스킨 결정 (미리보기 파라미터 지원)                     */
  /* ------------------------------------------------------------------ */
  var qs = new URLSearchParams(location.search);
  var forced = qs.get("skin");

  // 사용자 선택 상태
  // - 파티클/하단 배지 OFF: 브라우저에 2시간 유지
  // - 기본 테마 복귀: 현재 탭(session) 동안 유지, 새 탭/다음 접속에서는 시즌 테마 자동 복원
  var HS_FX_OFF_UNTIL_KEY = "etech-holiday-fx-off-until";
  var HS_DEFAULT_SESSION_KEY = "etech-holiday-default-session";
  var HS_FX_OFF_MS = 2 * 60 * 60 * 1000;

  function hsStorageGet(storage, key) {
    try { return storage.getItem(key); } catch (e) { return null; }
  }
  function hsStorageSet(storage, key, value) {
    try { storage.setItem(key, value); } catch (e) {}
  }
  function hsStorageRemove(storage, key) {
    try { storage.removeItem(key); } catch (e) {}
  }

  if (forced === "off") return;
  // ?skin=... 강제 미리보기는 기본 테마 세션 상태보다 우선합니다.
  if (!forced && hsStorageGet(window.sessionStorage, HS_DEFAULT_SESSION_KEY) === "1") return;

  var result = null;
  if (forced) {
    var fh = HOLIDAYS.filter(function (h) { return h.id === forced; })[0];
    if (fh) result = { holiday: fh, diff: 0, year: yearOf(seoulToday()) };
  } else {
    var fake = parseYMD(qs.get("date"));
    result = pickHoliday(fake != null ? fake : seoulToday());
  }
  if (!result) return; // 기념일 기간 아님 → 기본 스킨 유지

  var skin = result.holiday, diff = result.diff, v = skin.vars;
  var L = {};
  Object.keys(DEFAULT_LOOK).forEach(function (k) { L[k] = DEFAULT_LOOK[k]; });
  Object.keys(skin.look || {}).forEach(function (k) { L[k] = skin.look[k]; });

  /* ------------------------------------------------------------------ */
  /* 5. 폰트 로드 (적용되는 스킨의 폰트 1개만)                            */
  /* ------------------------------------------------------------------ */
  var root = document.documentElement;
  if (L.font) {
    var fl = document.createElement("link");
    fl.rel = "stylesheet";
    fl.href = "https://fonts.googleapis.com/css2?family=" + (L.fontQuery || L.font.replace(/ /g, "+")) + "&display=swap";
    // 폰트를 못 불러오면(사내망 차단 등) 기본 폰트가 큰 글자 크기로 보이지 않도록 원래 크기로 되돌림
    var fontFail = function () { root.setAttribute("data-hs-font-fail", ""); };
    fl.onerror = fontFail;
    fl.onload = function () {
      if (!document.fonts || !document.fonts.load) return;
      document.fonts.load('16px "' + L.font + '"', "가").then(function (f) { if (!f || !f.length) fontFail(); }).catch(fontFail);
    };
    (document.head || root).appendChild(fl);
  }
  var FF = L.font ? '"' + L.font + '",' : "";
  var FONT_STACK = FF + '"Paperlogy","Noto Sans KR",sans-serif';

  /* ------------------------------------------------------------------ */
  /* 6. CSS 생성                                                         */
  /* ------------------------------------------------------------------ */
  root.setAttribute("data-holiday-skin", skin.id);
  var isHome = /\/(index\.html)?$/.test(location.pathname);
  if (isHome) root.setAttribute("data-hs-home", "");

  function hexLum(hex) {
    var h = hex.replace("#", "");
    if (h.length === 3) h = h.replace(/(.)/g, "$1$1");
    var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }
  var lightHeader = hexLum(v.headerText) < 0.5;
  var pillBg = lightHeader
    ? "linear-gradient(180deg,rgba(255,255,255,.88),rgba(255,255,255,.58))"
    : "linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.05))";
  var pillBorder = lightHeader ? "color-mix(in srgb,var(--hs-a) 40%,transparent)" : "rgba(255,255,255,.2)";
  var titleShadow = lightHeader
    ? "0 1px 0 rgba(255,255,255,.7)"
    : "0 1px 1px rgba(0,0,0,.25),0 0 14px color-mix(in srgb,var(--hs-a) 45%,transparent)";

  // 이모지 띠(edge 가 없는 스킨용) — fx 의 이모지를 모아서 사용
  var stripPool = [];
  skin.fx.forEach(function (ly) { ly.p.forEach(function (it) { if (it.charAt(0) !== "#" && stripPool.indexOf(it) < 0) stripPool.push(it); }); });
  var stripItems = [];
  for (var k = 0; k < 140; k++) stripItems.push(stripPool[k % stripPool.length]);
  var strip = stripItems.join(" ");

  var S = "html[data-holiday-skin]";
  function X(str) { return (str || "").replace(/&/g, S); }
  function px(n) { return typeof n === "number" ? n + "px" : n; }

  var HOVER = {
    jelly: "hs-k-jelly .65s ease", wiggle: "hs-k-wiggle .5s ease", bounce: "hs-k-bounce .6s ease",
    pulse: "hs-k-pulse .9s ease-in-out infinite", heart: "hs-k-heart .9s ease-in-out infinite",
    shake: "hs-k-shake .4s ease", float: "hs-k-float 1.1s ease-in-out infinite",
    flicker: "hs-k-flicker .5s linear infinite", stamp: "hs-k-stamp .35s ease-out", none: "none"
  };
  var IDLE = {
    float: "floatUpDown 3.5s ease-in-out infinite", sway: "hs-k-csway 4.2s ease-in-out infinite",
    swing: "hs-k-cswing 3.4s ease-in-out infinite", pulse: "hs-k-cpulse 2.4s ease-in-out infinite",
    bounce: "hs-k-cbounce 1.6s ease-in-out infinite", none: "none"
  };
  var gradAB = "linear-gradient(135deg,var(--hs-a),var(--hs-b))";
  function hoverBgOf(val) { return val === "pc" ? "var(--pc)" : (val || gradAB); }

  var c = [];
  c.push(S + "{--hs-bg:" + v.bg + ";--hs-text:" + v.text + ";--hs-card:" + v.card + ";--hs-card-text:" + v.cardText +
    ";--hs-card-border:" + v.cardBorder + ";--hs-a:" + v.a + ";--hs-b:" + v.b + ";--hs-shadow:" + v.shadow +
    ";--hs-header-bg:" + v.headerBg + ";--hs-header-title:" + v.headerTitle + ";--hs-header-text:" + v.headerText +
    ";--hs-header-sub:" + v.headerSub + ';--hs-orn:"' + skin.ornament + '";--hs-pill-bg:' + pillBg +
    ";--hs-pill-border:" + pillBorder + ";--hs-title-shadow:" + titleShadow + ';--hs-strip:"' + strip + '";--pc:var(--hs-a);}');

  /* --- 메인(index) 배경 / 카드 --- */
  c.push("html[data-hs-home] body{" +
    (L.bgPattern ? "background:" + L.bgPattern + ",var(--hs-bg);background-size:" + L.bgSize + ",200% 200%;" : "background:var(--hs-bg);background-size:200% 200%;") +
    "color:var(--hs-text);}");

  c.push(S + " .menu-btn{background:" + (L.cardFill || "var(--hs-card)") + ";color:var(--hs-card-text);" +
    "border:" + L.cardBorderW + " " + L.cardBorderStyle + " " + (L.cardBorderColor || "var(--hs-card-border)") + ";" +
    "border-radius:" + L.cardRadius + ";font-family:" + FONT_STACK + ";font-size:" + px(L.menuSize) + ";" +
    "box-shadow:" + (L.cardShadow || "0 8px 18px var(--hs-shadow),0 3px 6px var(--hs-shadow)") + ";" +
    "animation:" + IDLE[L.cardIdle] + ";" + (L.cardOrigin ? "transform-origin:" + L.cardOrigin + ";" : "") + "}");
  c.push(S + " .menu-btn:hover{animation-play-state:paused;background:" + hoverBgOf(L.hoverBg) + ";color:" + L.hoverColor + ";" +
    "box-shadow:0 18px 40px rgba(0,0,0,.25),0 0 25px color-mix(in srgb,var(--hs-a) 55%,transparent),0 0 28px color-mix(in srgb,var(--hs-b) 50%,transparent);}");
  c.push(S + " .menu-btn:active{animation:springClick .25s ease;}");
  c.push(S + " .menu-btn{box-sizing:border-box;padding:0 5px;text-align:center;line-height:1.15;word-break:keep-all;}");
  c.push(S + "[data-hs-font-fail] .header-title{font-size:21px !important;font-weight:800 !important;letter-spacing:-0.018em !important;}",
    S + "[data-hs-font-fail] .nav-btn," + S + "[data-hs-font-fail] .nav-btn-soon{font-size:10px !important;letter-spacing:0 !important;}",
    S + "[data-hs-font-fail] .menu-btn{font-size:22px;}");
  c.push(S + " .menu-btn::after{border-radius:" + L.cardRadius + ";background:" + gradAB + ";}");
  c.push(S + " .menu-btn:hover::after{box-shadow:0 0 14px color-mix(in srgb,var(--hs-a) 70%,transparent);}");

  /* --- 팔레트(버튼마다 돌아가며 색 지정) : nav 는 첫 자식이 숨은 링크라 위치 +2 --- */
  function palette(selector, list, offset) {
    var n = list.length;
    list.forEach(function (col, i) {
      c.push(S + " " + selector + ":nth-child(" + n + "n+" + ((i + offset) % n) + "){--pc:" + col + ";}");
    });
  }
  if (L.cardPalette) palette(".menu-btn", L.cardPalette, 1);

  /* --- 헤더 바 --- */
  c.push(S + " .dashboard-header{" +
    "background:" + (L.headBg || "radial-gradient(circle at 18% -40%,color-mix(in srgb,var(--hs-a) 32%,transparent),transparent 34%),var(--hs-header-bg)") + " !important;" +
    "border:" + L.headBorderW + " " + L.headBorderStyle + " " + (L.headBorderColor || "color-mix(in srgb,var(--hs-a) 50%,transparent)") + " !important;" +
    "border-radius:" + L.headRadius + " !important;" +
    "box-shadow:" + (L.headShadow || "0 8px 22px color-mix(in srgb,var(--hs-a) 28%,transparent),0 2px 6px var(--hs-shadow),inset 0 1px 0 rgba(255,255,255,.14)") + " !important;}");

  if (L.edge) {
    c.push(S + " .dashboard-header::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:" + L.edge.h + "px;" +
      "background:" + L.edge.bg + ";pointer-events:none;z-index:0;}");
  } else if (L.strip) {
    c.push(S + " .dashboard-header::after{content:var(--hs-strip);position:absolute;left:0;right:0;bottom:2px;height:11px;line-height:11px;" +
      "font-size:9px;letter-spacing:9px;white-space:nowrap;overflow:hidden;opacity:.4;pointer-events:none;z-index:0;}");
  }
  if (L.sweep) {
    // 배경 이미지만 이동: 의사 요소는 항상 헤더 내부에 있으므로 문서 스크롤 영역이 넓어지지 않습니다.
    // 헤더 overflow:visible 은 버튼 호버 2배 확대를 위해 유지합니다.
    c.push(S + " .dashboard-header::before{content:\"\";position:absolute;inset:0;width:100%;pointer-events:none;" +
      "transform:none;background:linear-gradient(100deg,transparent,rgba(255,235,160,.4),transparent) no-repeat;" +
      "background-size:40% 100%;background-position:-70% 0;animation:hs-k-sweep 4.8s ease-in-out infinite;}");
  }

  /* --- 로고 버튼 / 구분선 / 제목 --- */
  c.push(S + " .home-btn{background:linear-gradient(145deg,color-mix(in srgb,var(--hs-a) 82%,#000),color-mix(in srgb,var(--hs-b) 68%,#000)) !important;" +
    "border-radius:" + L.homeRadius + " !important;border-color:rgba(255,255,255,.38) !important;" +
    "box-shadow:0 8px 18px color-mix(in srgb,var(--hs-a) 42%,transparent),inset 0 1px 0 rgba(255,255,255,.3) !important;}");
  c.push(S + " .brand-divider{background:linear-gradient(180deg,transparent,var(--hs-header-sub),transparent) !important;}");
  c.push(S + " .header-title{font-family:" + FONT_STACK + " !important;font-size:" + px(L.titleSize) + " !important;" +
    "font-weight:" + L.titleWeight + " !important;letter-spacing:" + L.titleSpacing + " !important;" +
    "color:var(--hs-header-title) !important;text-shadow:var(--hs-title-shadow) !important;}");
  c.push(S + " .header-title::after{content:var(--hs-orn);}");
  c.push(S + " .header-version," + S + " .header-subtitle{color:var(--hs-header-sub) !important;opacity:1 !important;}");

  /* --- 메뉴 알약 버튼 : 모양 / 폰트 / 호버 애니메이션 --- */
  c.push(S + " .nav-btn," + S + " .nav-btn-soon{font-family:" + FONT_STACK + " !important;font-size:" + px(L.navSize) + " !important;" +
    "font-weight:" + L.navWeight + " !important;letter-spacing:" + L.navSpacing + " !important;" +
    "border-radius:" + L.navRadius + " !important;" +
    "border:" + L.navBorderW + " " + L.navBorderStyle + " " + (L.navBorderColor || "var(--hs-pill-border)") + " !important;" +
    "background:" + (L.navFill || "var(--hs-pill-bg)") + " !important;" +
    "color:" + (L.navColor || "var(--hs-header-text)") + " !important;" +
    (L.navShadow ? "box-shadow:" + L.navShadow + " !important;" : "") + "}");
  c.push(S + " .nav-btn:hover," + S + " .nav-btn-soon:hover{background:" + hoverBgOf(L.hoverBg) + " !important;color:" + L.hoverColor + " !important;" +
    "border-color:rgba(255,255,255,.55) !important;animation:" + HOVER[L.navHover] + ";" +
    "box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 4px 12px color-mix(in srgb,var(--hs-a) 50%,transparent) !important;}");


  /* --- 새 header.js 대응 : 라벨 글자 크기(!important 고정) / 그룹 / 신규 메뉴 광채 / 그룹명 색 --- */
  var navSize2 = L.navSize2 != null ? L.navSize2 : (L.navSize <= 11.5 ? 10 : Math.min(11.5, Math.round(L.navSize * 0.86 * 2) / 2));
  c.push(S + " .header-nav .nav-btn .nav-label{font-family:" + FONT_STACK + " !important;font-size:" + px(L.navSize) + " !important;" +
    "font-weight:" + L.navWeight + " !important;letter-spacing:" + L.navSpacing + " !important;}");
  c.push(S + " .header-nav .nav-btn .nav-label:has(.nav-text-line){font-size:" + px(navSize2) + " !important;line-height:1.02 !important;}");
  c.push(S + "[data-hs-font-fail] .header-nav .nav-btn .nav-label{font-size:11px !important;letter-spacing:0 !important;}",
    S + "[data-hs-font-fail] .header-nav .nav-btn .nav-label:has(.nav-text-line){font-size:10px !important;}");

  function hexRGB(h) {
    h = h.replace("#", "");
    if (h.length === 3) h = h.replace(/(.)/g, "$1$1");
    return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
  }
  function mixRGB(x, y, t) { return x.map(function (n, i) { return Math.round(n + (y[i] - n) * t); }); }
  var rA = hexRGB(v.a), rB = hexRGB(v.b), rT = hexRGB(v.headerText);
  var tones = [rA, rB, mixRGB(rA, rB, 0.5), mixRGB(rB, rA, 0.25)].map(function (col) {
    return (lightHeader ? col : mixRGB(col, rT, 0.45)).join(",");   // 어두운 헤더에서는 밝게 보정
  });
  ["blue", "mint", "violet", "amber"].forEach(function (name, i) {
    c.push(S + " .header-nav .nav-menu-group[data-group-tone=\"" + name + "\"]{--group-rgb:" + tones[i] + ";}");
  });
  var navParts = String(L.navRadius).split(" ");
  var gRadius = L.groupRadius || (/999/.test(L.navRadius) ? "16px" : navParts.length > 1 ? L.navRadius : (parseFloat(L.navRadius) ? (parseFloat(L.navRadius) + 4) + "px" : "0"));
  c.push(S + " .header-nav .nav-menu-group{border-radius:" + gRadius + " !important;border-style:" + (L.navBorderStyle === "dashed" ? "dashed" : "solid") + " !important;}");
  c.push(S + " .header-nav .nav-group-caption{color:var(--hs-header-sub) !important;}");
  // 그룹 색(--group-rgb)이 덮어쓰는 일반 메뉴 테두리를 스킨 색으로 복원 (신규 메뉴는 스킨 톤의 광채 유지)
  var plainBtn = S + " .header-nav .nav-menu-group .nav-btn:not([data-new=\"true\"])";
  c.push(plainBtn + "{border-color:" + (L.navBorderColor || "var(--hs-pill-border)") + " !important;}");
  c.push(plainBtn + ":hover," + plainBtn + ":focus-visible{border-color:rgba(255,255,255,.65) !important;}");
  // 신규 메뉴는 기존 광채 애니메이션이 호버 애니메이션을 가리므로, 호버 때는 스킨 애니메이션으로 교체
  if (L.navHover !== "none") {
    var newBtn = S + " .header-nav .nav-menu-group[data-group-tone] .nav-btn[data-new=\"true\"]";
    c.push(newBtn + ":hover," + newBtn + ":focus-visible{animation:" + HOVER[L.navHover] + ";}");
  }

  /* --- 메뉴 툴팁 스킨 --- */
  var T = {};
  Object.keys(DEFAULT_TIP).forEach(function (k) { T[k] = DEFAULT_TIP[k]; });
  Object.keys(TIPS[skin.id] || {}).forEach(function (k) { T[k] = TIPS[skin.id][k]; });
  var TS = S + " .header-nav-tooltip";
  function XT(str) { return X(str).replace(/@T/g, TS); }
  c.push(TS + "{font-family:" + FONT_STACK + ";background:" + T.bg + ";color:" + T.color + ";border:" + T.border + ";" +
    "border-radius:" + T.radius + ";box-shadow:" + T.shadow + ";padding:" + T.pad + ";" +
    "transform-origin:var(--tip-arrow-x,50%) var(--hs-oy,0%);}");
  c.push(TS + ".below{--hs-oy:0%;}" + TS + ".above{--hs-oy:100%;}");
  c.push(TS + "{padding:18px 24px;}");
  c.push(TS + " .header-nav-tooltip-title{font-size:" + px(T.titleSize * 2) + ";font-weight:" + T.titleWeight + ";letter-spacing:" + T.titleSpacing + ";color:" + T.titleColor + ";}");
  c.push(TS + " .header-nav-tooltip-desc{font-size:" + px(T.descSize * 2) + ";color:" + T.descColor + ";}");
  if (T.icon) c.push(TS + " .header-nav-tooltip-title::before{content:\"" + T.icon + " \";}");
  if (T.descIcon) c.push(TS + " .header-nav-tooltip-desc::before{content:\"" + T.descIcon + " \";}");
  if (T.arrow === "none") {
    c.push(TS + "::after{display:none;}");
  } else if (T.arrow === "ball") {
    c.push(TS + "::after{width:11px;height:11px;border-radius:50%;background:" + T.arrowBg + ";transform:translateX(-50%);}",
      TS + ".below::after,html[data-holiday-skin] .header-nav-tooltip.above::after{border:2px solid " + T.arrowBorder + ";}",
      TS + ".below::after{top:-9px;}" + TS + ".above::after{bottom:-9px;}");
  } else {
    c.push(TS + "::after{background:" + T.arrowBg + ";border-color:" + T.arrowBorder + ";}");
  }
  c.push(TS + ".hs-play{animation:hs-tip-" + T.anim + " " + T.animDur + " ease backwards;}");
  if (T.deco) c.push(XT(T.deco));
  if (T.extra) c.push(XT(T.extra));
  c.push(S + "[data-hs-font-fail] .header-nav-tooltip .header-nav-tooltip-title{font-size:26px;letter-spacing:-.1px;}",
    S + "[data-hs-font-fail] .header-nav-tooltip .header-nav-tooltip-desc{font-size:22px;}");
  c.push(
    "@keyframes hs-tip-pop{0%{opacity:0;transform:scale(.6)}60%{transform:scale(1.07)}100%{opacity:1;transform:scale(1)}}",
    "@keyframes hs-tip-jelly{0%{opacity:0;transform:scale(.4)}35%{transform:scale(1.18,.84)}55%{transform:scale(.9,1.12)}75%{transform:scale(1.04,.98)}100%{opacity:1;transform:scale(1)}}",
    "@keyframes hs-tip-fade{0%{opacity:0;transform:translateY(5px)}100%{opacity:1;transform:none}}",
    "@keyframes hs-tip-float{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:none}}",
    "@keyframes hs-tip-drop{0%{opacity:0;transform:translateY(-14px)}60%{opacity:1;transform:translateY(3px)}100%{transform:none}}",
    "@keyframes hs-tip-dropbounce{0%{opacity:0;transform:translateY(-22px)}45%{opacity:1;transform:translateY(0)}60%{transform:translateY(-7px)}78%{transform:translateY(0)}88%{transform:translateY(-2px)}100%{transform:none}}",
    "@keyframes hs-tip-bounce{0%{opacity:0;transform:translateY(10px) scale(.7)}40%{opacity:1;transform:translateY(-12px) scale(1.06)}65%{transform:translateY(0)}80%{transform:translateY(-4px)}100%{transform:none}}",
    "@keyframes hs-tip-swing{0%{opacity:0;transform:rotate(-10deg)}35%{opacity:1;transform:rotate(7deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(2deg)}100%{transform:none}}",
    "@keyframes hs-tip-unroll{0%{opacity:0;transform:scaleY(.05)}100%{opacity:1;transform:scaleY(1)}}",
    "@keyframes hs-tip-sprout{0%{opacity:0;transform:scale(.3,.1)}60%{opacity:1;transform:scale(1.05,1.12)}100%{transform:scale(1)}}",
    "@keyframes hs-tip-bubble{0%{opacity:0;transform:scale(.2)}55%{opacity:1;transform:scale(1.14)}75%{transform:scale(.95)}100%{transform:scale(1)}}",
    "@keyframes hs-tip-heart{0%{opacity:0;transform:scale(.4)}25%{opacity:1;transform:scale(1.15)}40%{transform:scale(.95)}60%{transform:scale(1.08)}100%{transform:scale(1)}}",
    "@keyframes hs-tip-splash{0%{opacity:0;transform:rotate(-8deg) scale(.5)}60%{opacity:1;transform:rotate(4deg) scale(1.08)}100%{transform:none}}",
    "@keyframes hs-tip-stamp{0%{opacity:0;transform:scale(1.6)}60%{opacity:1;transform:scale(.94)}100%{transform:scale(1)}}",
    "@keyframes hs-tip-shake{0%{opacity:0;transform:translateX(-7px) rotate(-2deg)}25%{opacity:1;transform:translateX(6px) rotate(2deg)}50%{transform:translateX(-4px)}75%{transform:translateX(3px)}100%{transform:none}}",
    "@keyframes hs-tip-ink{0%{opacity:0;filter:blur(8px);transform:scale(1.06)}100%{opacity:1;filter:blur(0);transform:none}}",
    "@keyframes hs-tip-write{0%{clip-path:inset(-16px 100% -16px -16px)}100%{clip-path:inset(-16px -16px -16px -16px)}}",
    "@keyframes hs-tip-shine{from{background-position:-120% 0}to{background-position:220% 0}}",
    "@media (prefers-reduced-motion:reduce){" + TS + ".hs-play{animation:none;}}"
  );

  if (L.extra) c.push(X(L.extra));

  /* --- 키프레임 (nav/카드는 !important 를 피하려고 rotate/scale/translate 개별 속성 사용) --- */
  c.push(
    "@keyframes hs-k-jelly{0%{scale:1}30%{scale:1.2 .82}50%{scale:.9 1.1}70%{scale:1.06 .97}100%{scale:1}}",
    "@keyframes hs-k-wiggle{0%,100%{rotate:0deg}20%{rotate:-7deg}40%{rotate:6deg}60%{rotate:-4deg}80%{rotate:3deg}}",
    "@keyframes hs-k-bounce{0%,100%{translate:0 0}30%{translate:0 -8px}55%{translate:0 0}75%{translate:0 -3px}}",
    "@keyframes hs-k-pulse{0%,100%{scale:1}50%{scale:1.1}}",
    "@keyframes hs-k-heart{0%,100%{scale:1}15%{scale:1.16}30%{scale:1}45%{scale:1.12}60%{scale:1}}",
    "@keyframes hs-k-shake{0%,100%{translate:0}20%{translate:-3px 0}40%{translate:3px 0}60%{translate:-3px 0}80%{translate:3px 0}}",
    "@keyframes hs-k-float{0%,100%{translate:0 0}50%{translate:0 -4px}}",
    "@keyframes hs-k-flicker{0%,100%{filter:brightness(1)}25%{filter:brightness(1.5)}50%{filter:brightness(.8)}75%{filter:brightness(1.35)}}",
    "@keyframes hs-k-stamp{0%{scale:1.35;opacity:.5}60%{scale:.94;opacity:1}100%{scale:1}}",
    "@keyframes hs-k-flick{0%,100%{filter:none}46%{filter:none}48%{filter:brightness(.55)}50%{filter:brightness(1.5)}52%{filter:brightness(.7)}54%{filter:none}}",
    "@keyframes hs-k-sweep{0%{background-position:-70% 0}60%,100%{background-position:170% 0}}",
    "@keyframes hs-k-csway{0%,100%{rotate:-1.6deg}50%{rotate:1.6deg}}",
    "@keyframes hs-k-cswing{0%,100%{rotate:-5deg}50%{rotate:5deg}}",
    "@keyframes hs-k-cpulse{0%,100%{scale:1}50%{scale:1.045}}",
    "@keyframes hs-k-cbounce{0%,100%{translate:0 0}50%{translate:0 -10px}}"
  );

  /* --- 하단 배지 --- */
  c.push(S + " #hs-badge{font-family:" + FONT_STACK + ";font-size:" + px(Math.max(14, L.navSize + 3)) + ";border-radius:" + L.badgeRadius + ";}");

  /* --- 화면 효과(파티클) 공통 + 움직임별 CSS --- */
  c.push(
    "#hs-fx{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:9998;transition:opacity 1.6s ease;}",
    "#hs-fx.hs-out{opacity:0;}",
    "#hs-fx .p{position:absolute;left:var(--x);font-size:var(--s);line-height:1;opacity:.88;will-change:transform;text-shadow:0 0 6px rgba(255,255,255,.3);}",
    "#hs-fx .p i{display:block;font-style:normal;}",
    "#hs-fx .p i.shape{border-radius:2px;box-shadow:none;}",
    "#hs-fx .m-fall,#hs-fx .m-snow,#hs-fx .m-petals,#hs-fx .m-leaves,#hs-fx .m-confetti,#hs-fx .m-rain,#hs-fx .m-drift{top:-12vh;animation:hs-fall var(--dur) linear var(--delay) infinite;}",
    "#hs-fx .m-snow i{animation:hs-k-sway var(--d2) ease-in-out infinite alternate;}",
    "#hs-fx .m-petals i{animation:hs-k-spin3d var(--d2) linear infinite;}",
    "#hs-fx .m-leaves i{transform-origin:50% 0;animation:hs-k-pend var(--d2) ease-in-out infinite alternate;}",
    "#hs-fx .m-confetti i{animation:hs-k-flip var(--d2) linear infinite;}",
    "#hs-fx .m-rain i{opacity:.75;}",
    "#hs-fx .m-rise,#hs-fx .m-float{top:auto;bottom:-14vh;}",
    "#hs-fx .m-rise{animation:hs-rise var(--dur) linear var(--delay) infinite;}",
    "#hs-fx .m-float{animation:hs-float var(--dur) linear var(--delay) infinite;}",
    "#hs-fx .m-rise i,#hs-fx .m-float i{animation:hs-k-wobble var(--d2) ease-in-out infinite alternate;}",
    "#hs-fx .m-twinkle{top:var(--y);}",
    "#hs-fx .m-twinkle i{opacity:0;animation:hs-k-twinkle var(--d2) ease-in-out var(--delay) infinite;}",
    "#hs-fx .m-fly{top:var(--y);left:-12vw;animation:hs-fly var(--dur) linear var(--delay) infinite;}",
    "#hs-fx .m-fly i{animation:hs-k-bob var(--d2) ease-in-out infinite alternate;}",
    "@keyframes hs-fall{from{transform:translate3d(0,0,0) rotate(0deg)}to{transform:translate3d(var(--sway),118vh,0) rotate(var(--rot))}}",
    "@keyframes hs-rise{from{transform:translate3d(0,0,0) rotate(0deg)}to{transform:translate3d(var(--sway),-122vh,0) rotate(var(--rot))}}",
    "@keyframes hs-float{0%{transform:translate3d(0,0,0);opacity:0}12%{opacity:.85}85%{opacity:.85}100%{transform:translate3d(var(--sway),-115vh,0);opacity:0}}",
    "@keyframes hs-fly{from{transform:translate3d(0,0,0)}to{transform:translate3d(128vw,0,0)}}",
    "@keyframes hs-k-sway{from{transform:translateX(-18px)}to{transform:translateX(18px)}}",
    "@keyframes hs-k-spin3d{from{transform:rotateX(0) rotateZ(0)}to{transform:rotateX(360deg) rotateZ(140deg)}}",
    "@keyframes hs-k-pend{from{transform:rotate(-38deg) translateX(-8px)}to{transform:rotate(38deg) translateX(8px)}}",
    "@keyframes hs-k-bob{from{transform:translateY(-18px) rotate(-8deg)}to{transform:translateY(18px) rotate(8deg)}}",
    "@keyframes hs-k-twinkle{0%,100%{opacity:0;transform:scale(.3) rotate(0deg)}50%{opacity:1;transform:scale(1.1) rotate(18deg)}}",
    "@keyframes hs-k-flip{from{transform:rotate3d(1,1,0,0deg)}to{transform:rotate3d(1,1,0,360deg)}}",
    "@keyframes hs-k-wobble{from{transform:scale(1) translateX(-5px)}to{transform:scale(1.12) translateX(5px)}}"
  );

  /* --- 하단 안내 배지 --- */
  c.push(
    "#hs-badge{position:fixed;right:16px;bottom:16px;z-index:9999;cursor:pointer;padding:8px 14px;line-height:1.2;" +
    "color:#fff;background:linear-gradient(135deg,var(--hs-a),var(--hs-b));box-shadow:0 6px 18px rgba(0,0,0,.3);" +
    "animation:hs-pop .6s ease both;transition:opacity .8s ease,transform .8s ease;text-shadow:0 1px 2px rgba(0,0,0,.3);}",
    "#hs-badge.hs-out{opacity:0 !important;transform:translateY(10px) scale(.96);pointer-events:none;}",
    "@keyframes hs-pop{from{opacity:0;transform:translateY(12px) scale(.9)}to{opacity:1;transform:none}}",
    "#hs-default-theme{position:absolute;right:-34px;top:50%;z-index:10001;width:28px;height:28px;padding:0;border:1px solid rgba(30,58,138,.22);border-radius:9px;" +
    "display:inline-flex;align-items:center;justify-content:center;cursor:pointer;background:rgba(255,255,255,.94);color:#1e3a8a;" +
    "box-shadow:0 4px 12px rgba(15,23,42,.15);font:700 15px/1 Arial,sans-serif;transition:transform .16s ease,box-shadow .16s ease,background .16s ease;" +
    "transform:translateY(-50%);backdrop-filter:blur(8px);}",
    "#hs-default-theme:hover{transform:translateY(-50%) scale(1.07);background:#fff;box-shadow:0 6px 16px rgba(15,23,42,.22);}",
    "#hs-default-theme:active{transform:translateY(-50%) scale(.96);}",
    "#hs-default-theme:focus-visible{outline:2px solid color-mix(in srgb,var(--hs-a) 70%,#fff);outline-offset:2px;}",
    "@media (max-width:900px){#hs-default-theme{right:2px;top:calc(100% + 10px);}}",
    "@media (prefers-reduced-motion:reduce){#hs-fx{display:none;}#hs-default-theme{transition:none;}" + S + " .menu-btn," + S + " .nav-btn:hover," + S + " .header-title{animation:none !important;}}"
  );

  var styleEl = document.createElement("style");
  styleEl.id = "hs-style";
  styleEl.textContent = c.join("");
  (document.head || root).appendChild(styleEl);

  /* ------------------------------------------------------------------ */
  /* 7. 파비콘 / 파티클 / 배지 (DOM 준비 후)                              */
  /* ------------------------------------------------------------------ */
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  ready(function () {
    // 파비콘
    var link = document.querySelector('link[rel~="icon"]');
    if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
    link.href = "data:image/svg+xml," + encodeURIComponent(
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>" + skin.favicon + "</text></svg>"
    );

    // 상단 바 우측 바깥쪽: 현재 탭에서 기본 테마로 복귀
    // header.js가 DOMContentLoaded 시점에 헤더를 만들 수 있으므로 즉시 시도 후 필요하면 잠깐 감시합니다.
    var installDefaultThemeButton = function () {
      if (document.getElementById("hs-default-theme")) return true;
      var wrap = document.querySelector(".header-wrap, .pa-header-wrap");
      if (!wrap) return false;

      var btn = document.createElement("button");
      btn.id = "hs-default-theme";
      btn.type = "button";
      btn.textContent = "↺";
      btn.setAttribute("aria-label", "기본 테마로 돌아가기");
      btn.title = "기본 테마로 돌아가기 · 현재 탭에서 유지";
      btn.addEventListener("click", function () {
        hsStorageSet(window.sessionStorage, HS_DEFAULT_SESSION_KEY, "1");
        location.reload();
      });
      wrap.appendChild(btn);
      return true;
    };

    if (!installDefaultThemeButton()) {
      var headerObserver = new MutationObserver(function () {
        if (installDefaultThemeButton()) headerObserver.disconnect();
      });
      headerObserver.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(function () { headerObserver.disconnect(); }, 5000);
    }

    // 파티클/하단 배지 OFF 상태는 클릭 시점부터 2시간 동안 유지합니다.
    var now = Date.now();
    var fxOffUntil = parseInt(hsStorageGet(window.localStorage, HS_FX_OFF_UNTIL_KEY) || "0", 10);
    var effectsSuppressed = fxOffUntil > now;
    if (!effectsSuppressed && fxOffUntil) hsStorageRemove(window.localStorage, HS_FX_OFF_UNTIL_KEY);

    // 파티클 : 레이어마다 움직임(m)이 다름
    var fx = null;
    if (!effectsSuppressed) {
      fx = document.createElement("div");
      fx.id = "hs-fx";
      var mob = window.innerWidth < 700 ? 0.55 : 1;
      skin.fx.forEach(function (ly) {
        var n = Math.max(1, Math.round(ly.n * mob));
        for (var i = 0; i < n; i++) {
          var it = ly.p[i % ly.p.length];
          var size = rnd(ly.s ? ly.s[0] : 14, ly.s ? ly.s[1] : 30);
          var dur = rnd(ly.d ? ly.d[0] : 10, ly.d ? ly.d[1] : 18);
          var sp = document.createElement("span");
          sp.className = "p m-" + ly.m;
          var inner = document.createElement("i");
          if (it.charAt(0) === "#") {          // 색종이 조각
            inner.className = "shape";
            inner.style.background = it;
            inner.style.width = size * 0.45 + "px";
            inner.style.height = size * 0.8 + "px";
          } else {
            inner.textContent = it;
          }
          var st = sp.style;
          if (ly.c) st.color = ly.c;
          if (ly.o) st.opacity = ly.o;
          st.setProperty("--x", rnd(0, 100) + "%");
          st.setProperty("--y", rnd(4, 86) + "%");
          st.setProperty("--s", size + "px");
          st.setProperty("--dur", dur + "s");
          st.setProperty("--delay", -rnd(0, dur) + "s");
          var swBase = ly.sw != null ? ly.sw : 80;
          st.setProperty("--sway", (swBase < 0 ? -rnd(0.5, 1) * -swBase : rnd(-1, 1) * swBase) + "px");
          st.setProperty("--rot", rnd(-1, 1) * (ly.rot != null ? ly.rot : 180) + "deg");
          st.setProperty("--d2", rnd(ly.t ? ly.t[0] : 2.5, ly.t ? ly.t[1] : 5) + "s");
          sp.appendChild(inner);
          fx.appendChild(sp);
        }
      });
      document.body.appendChild(fx);
    }

    // 메뉴 팔레트: header.js 가 버튼을 그룹으로 재배치하므로 CSS nth-child 대신 순서대로 색(--pc)을 부여
    if (L.navPalette) {
      var paint = function () {
        var bs = document.querySelectorAll(".header-nav .nav-btn");
        if (!bs.length) return false;
        bs.forEach(function (b, i) { b.style.setProperty("--pc", L.navPalette[i % L.navPalette.length]); });
        return true;
      };
      if (!paint()) {
        var mo = new MutationObserver(function () { if (paint()) mo.disconnect(); });
        mo.observe(document.documentElement, { childList: true, subtree: true });
      }
    }

    // 툴팁: 버튼에 올릴 때마다(버튼 간 이동 포함) 등장 애니메이션을 처음부터 다시 재생
    var replayTip = function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(".header-nav .nav-btn") : null;
      if (!btn || (e.relatedTarget && btn.contains(e.relatedTarget))) return;
      var tip = document.querySelector(".header-nav-tooltip");
      if (!tip) return;
      tip.classList.remove("hs-play");
      void tip.offsetWidth;
      tip.classList.add("hs-play");
    };
    document.addEventListener("pointerover", function (e) { if (e.pointerType !== "touch") replayTip(e); }, true);
    document.addEventListener("focusin", replayTip, true);

    // 안내 배지 (클릭하면 효과와 배지가 사라지고 2시간 동안 다시 표시하지 않음)
    if (!effectsSuppressed && fx) {
      var dText = diff > 0 ? "D-" + diff : diff === 0 ? "D-Day" : "D+" + -diff;
      var badge = document.createElement("div");
      badge.id = "hs-badge";
      badge.title = "클릭하면 효과가 2시간 동안 꺼집니다";
      var msg = typeof skin.message === "function" ? skin.message(result.year) : skin.message;
      badge.textContent = skin.favicon + " " + msg + " · " + skin.name + " " + dText;
      badge.addEventListener("click", function () {
        if (badge.dataset.closing) return;
        badge.dataset.closing = "1";
        hsStorageSet(window.localStorage, HS_FX_OFF_UNTIL_KEY, String(Date.now() + HS_FX_OFF_MS));
        badge.classList.add("hs-out");
        fx.classList.add("hs-out");
        setTimeout(function () { badge.remove(); fx.remove(); }, 1800);
      });
      document.body.appendChild(badge);
    }
  });
})();
