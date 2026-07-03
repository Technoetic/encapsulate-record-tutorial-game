(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{#e;#t;#n;#r;#i;#a;#o;#s;#c;#l;#u;constructor({root:e,dataLoader:t,stageController:n,world:r,interactionController:i,layoutManager:a,progressStore:o,accessibilityController:s,animationController:c,eventBus:l}){this.#e=e,this.#t=t,this.#n=n,this.#r=r,this.#i=i,this.#a=a,this.#o=o,this.#s=s,this.#c=c,this.#l=l,this.#u=new AbortController}async init(){await this.#l.init?.();let[e,t]=await Promise.all([this.#t.loadStages(this.#u.signal),this.#o.load()]);await this.#n.init(e,t),await this.#r.loadStage(this.#n.getCurrentStage()),await Promise.all([this.#c.init(),this.#s.init(this.#e),this.#i.init(this.#e)])}async start(){await Promise.resolve(),await this.#i.render(),this.#i.setEnabled(!0),this.#l.emit(`app:ready`,{})}destroy(){this.#u.abort(),this.#i.destroy(),this.#s.destroy(),this.#a.destroy()}},t=class{#e;constructor(e=new EventTarget){this.#e=e}async init(){return await Promise.resolve(),this}on(e,t){let n=e=>t(e.detail);return this.#e.addEventListener(e,n),()=>{this.#e.removeEventListener(e,n)}}emit(e,t={}){this.#e.dispatchEvent(new CustomEvent(e,{detail:t}))}};function n(e,t=`Unexpected application error.`){return e instanceof Error&&e.message?e.message:t}var r={schemaVersion:1,title:`Encapsulate Record Lab`,stages:[{id:`open-record`,order:1,title:`Open Record Floor`,shortTitle:`Open`,appCase:`프로필 화면`,objective:`여러 화면이 함께 보는 프로필 정보를 안전하게 다룰 첫 움직임을 고르세요.`,plainDefinition:`레코드는 앱이 한 묶음으로 들고 있는 정보 상자입니다. 열린 길이 많으면 아무 화면이나 그 상자를 흔들 수 있습니다.`,badge:{id:`route-scout`,label:`위험 길 발견`},nodes:[{id:`settings`,label:`설정 화면`,role:`app`,state:`source`},{id:`profile-record`,label:`프로필 정보`,role:`record`,state:`exposed`},{id:`header`,label:`상단 이름표`,role:`consumer`,state:`watching`},{id:`notice`,label:`알림 미리보기`,role:`consumer`,state:`watching`}],routes:[{id:`settings-direct`,from:`settings`,to:`profile-record`,label:`바로 고치는 길`,state:`danger`},{id:`header-live`,from:`profile-record`,to:`header`,label:`즉시 번지는 길`,state:`warning`},{id:`notice-live`,from:`profile-record`,to:`notice`,label:`함께 흔들리는 길`,state:`warning`}],moves:[{id:`block-shared-direct-route`,label:`공유 길 잠그기`,description:`여러 화면이 같이 흔들리는 바로가기부터 닫습니다.`,valid:!0,effects:{routes:{"settings-direct":`blocked`,"header-live":`quiet`,"notice-live":`quiet`},nodes:{"profile-record":`marked`}},message:`좋아요. 먼저 아무나 들어오는 길을 닫아야 다음 경계를 만들 수 있습니다.`},{id:`rename-visible-label`,label:`이름표만 바꾸기`,description:`겉으로 보이는 이름표만 고쳐 봅니다.`,valid:!1,hint:`겉모습보다 여러 화면이 만지는 길을 먼저 보세요.`},{id:`add-more-panels`,label:`화면 하나 더 연결`,description:`프로필 정보를 보는 화면을 더 붙입니다.`,valid:!1,hint:`길이 늘어나면 흔들림도 늘어납니다. 먼저 열린 길을 줄여야 합니다.`}],expectedMoveId:`block-shared-direct-route`},{id:`wrapper-workshop`,order:2,title:`Wrapper Workshop`,shortTitle:`Wrap`,appCase:`결제 수단`,objective:`느슨한 결제 정보를 보호 링 안에 넣고, 바깥 화면의 길을 한곳으로 모으세요.`,plainDefinition:`감싸기는 정보 상자 주변에 보호 링을 두는 일입니다. 바깥 화면은 링을 통해서만 정보를 살핍니다.`,badge:{id:`boundary-maker`,label:`경계 만들기`},nodes:[{id:`checkout`,label:`결제 화면`,role:`app`,state:`source`},{id:`payment-record`,label:`결제 정보`,role:`record`,state:`loose`},{id:`wrapper`,label:`보호 링`,role:`boundary`,state:`empty`},{id:`receipt`,label:`영수증 화면`,role:`consumer`,state:`watching`}],routes:[{id:`checkout-direct`,from:`checkout`,to:`payment-record`,label:`낡은 바로길`,state:`stale`},{id:`wrapper-lane`,from:`checkout`,to:`wrapper`,label:`보호 링 입구`,state:`available`},{id:`receipt-direct`,from:`payment-record`,to:`receipt`,label:`바깥 확인길`,state:`stale`}],moves:[{id:`wrap-payment-record`,label:`보호 링 씌우기`,description:`결제 정보 주위를 감싸고 바깥 길을 링으로 모읍니다.`,valid:!0,effects:{routes:{"checkout-direct":`blocked`,"wrapper-lane":`active`,"receipt-direct":`quiet`},nodes:{wrapper:`active`,"payment-record":`wrapped`}},message:`경계가 생겼습니다. 이제 바깥 화면은 느슨한 정보에 바로 닿지 않습니다.`},{id:`decorate-card`,label:`카드 꾸미기`,description:`결제 카드의 겉모양을 바꿉니다.`,valid:!1,hint:`겉모양보다 바깥에서 들어오는 길을 보호 링으로 모아야 합니다.`},{id:`hide-receipt`,label:`영수증 숨기기`,description:`영수증 화면을 잠시 가립니다.`,valid:!1,hint:`보는 화면을 숨겨도 느슨한 정보는 그대로 열려 있습니다.`}],expectedMoveId:`wrap-payment-record`},{id:`access-gates`,order:3,title:`Access Gate Routing`,shortTitle:`Gates`,appCase:`알림 설정`,objective:`알림 정보를 보는 길과 바꾸는 길을 각각 맞는 게이트로 연결하세요.`,plainDefinition:`게이트는 보호 링 안쪽으로 들어가는 정해진 문입니다. 보는 길과 바꾸는 길을 나누면 흔들림을 줄일 수 있습니다.`,badge:{id:`gate-router`,label:`게이트 연결`},nodes:[{id:`notification-panel`,label:`알림 화면`,role:`app`,state:`source`},{id:`notification-record`,label:`알림 정보`,role:`record`,state:`wrapped`},{id:`read-gate`,label:`보기 게이트`,role:`gate`,state:`available`},{id:`change-gate`,label:`바꾸기 게이트`,role:`gate`,state:`available`}],routes:[{id:`panel-direct`,from:`notification-panel`,to:`notification-record`,label:`옛 바로길`,state:`stale`},{id:`panel-read`,from:`notification-panel`,to:`read-gate`,label:`보기 길`,state:`available`},{id:`panel-change`,from:`notification-panel`,to:`change-gate`,label:`바꾸기 길`,state:`available`}],moves:[{id:`route-through-gates`,label:`두 게이트로 나누기`,description:`보기와 바꾸기를 각각 정해진 게이트로 보냅니다.`,valid:!0,effects:{routes:{"panel-direct":`blocked`,"panel-read":`active`,"panel-change":`active`},nodes:{"read-gate":`active`,"change-gate":`active`}},message:`길이 나뉘었습니다. 이제 보기와 바꾸기가 같은 통로에서 뒤섞이지 않습니다.`},{id:`send-all-to-read`,label:`모두 보기 게이트로`,description:`모든 움직임을 보기 게이트로만 보냅니다.`,valid:!1,hint:`보는 길과 바꾸는 길은 역할이 다릅니다. 둘 다 제자리를 찾아야 합니다.`},{id:`keep-old-route`,label:`옛 바로길 유지`,description:`익숙한 길을 그대로 둡니다.`,valid:!1,hint:`낡은 바로길이 남아 있으면 보호 링을 건너뛸 수 있습니다.`}],expectedMoveId:`route-through-gates`},{id:`boundary-guard`,order:4,title:`Boundary Guard`,shortTitle:`Guard`,appCase:`배송 주소`,objective:`깊은 주소 정보가 새어 나가지 않도록 안전한 사본과 지킴 변경을 고르세요.`,plainDefinition:`깊은 정보는 안쪽 칸까지 이어진 묶음입니다. 그대로 내보내면 바깥에서 안쪽까지 흔들 수 있습니다.`,badge:{id:`snapshot-keeper`,label:`경계 지킴`},nodes:[{id:`address-panel`,label:`배송 화면`,role:`app`,state:`source`},{id:`address-record`,label:`주소 정보`,role:`record`,state:`nested`},{id:`snapshot`,label:`안전 사본`,role:`snapshot`,state:`available`},{id:`guarded-change`,label:`지킴 변경`,role:`gate`,state:`available`}],routes:[{id:`live-nested-wire`,from:`address-record`,to:`address-panel`,label:`살아 있는 깊은 길`,state:`danger`},{id:`snapshot-lane`,from:`address-record`,to:`snapshot`,label:`살펴보는 사본`,state:`available`},{id:`guarded-lane`,from:`address-panel`,to:`guarded-change`,label:`규칙 있는 변경`,state:`available`}],moves:[{id:`seal-nested-boundary`,label:`사본과 지킴 변경 선택`,description:`살펴보기는 사본으로, 바꾸기는 지킴 변경으로 보냅니다.`,valid:!0,effects:{routes:{"live-nested-wire":`blocked`,"snapshot-lane":`active`,"guarded-lane":`active`},nodes:{snapshot:`sealed`,"guarded-change":`active`}},message:`깊은 길이 막혔습니다. 바깥 화면은 안전한 사본을 보고, 변경은 지킴 문을 통과합니다.`},{id:`share-live-nested-wire`,label:`깊은 길 그대로 공유`,description:`주소 안쪽 길을 바깥 화면에 그대로 내보냅니다.`,valid:!1,hint:`살아 있는 깊은 길은 바깥에서 안쪽까지 흔들 수 있습니다.`},{id:`copy-without-guard`,label:`사본만 만들기`,description:`살펴볼 사본만 만들고 바꾸는 길은 그대로 둡니다.`,valid:!1,hint:`살펴보기와 바꾸기 둘 다 지켜야 깊은 정보가 새지 않습니다.`}],expectedMoveId:`seal-nested-boundary`}]},i=class{#e;#t;constructor({manifest:e=r,manifestUrl:t=null}={}){this.#e=e,this.#t=t}async loadStages(e){if(e?.aborted)throw Error(`Stage loading was cancelled.`);let t=await fetch(this.#n(),{signal:e});if(!t.ok)throw Error(`Stage loading failed: ${t.status}`);let n=await t.json();if(e?.aborted)throw Error(`Stage loading was cancelled.`);return structuredClone(n)}#n(){if(this.#t)return this.#t;let e=JSON.stringify(this.#e);return`data:application/json;charset=utf-8,${encodeURIComponent(e)}`}},a=class{#e=null;#t=!1;#n;#r;#i;#a;#o;#s;#c;#l;#u;#d=null;constructor({stageController:e,world:t,validator:n,feedbackSystem:r,layoutManager:i,progressStore:a,animationController:o,accessibilityController:s,eventBus:c}){this.#n=e,this.#r=t,this.#i=n,this.#a=r,this.#o=i,this.#s=a,this.#c=o,this.#l=s,this.#u=c}async init(e){return this.#e=e,await this.#i.init?.(),await this.#o.init(e,{onMove:e=>this.#_(()=>this.handleMove(e)),onStageSelect:e=>this.#_(()=>this.handleStageSelect(e)),onUndo:()=>this.#_(()=>this.handleUndo()),onRetry:()=>this.#_(()=>this.handleRetry()),onContinue:()=>this.#_(()=>this.handleContinue())}),this}setEnabled(e){this.#t=!!e}async handleMove(e){if(!this.#t)return;let t=this.#n.getCurrentStage(),n=this.#f(e,t.id),r=this.#r.getSnapshot(),i=this.#i.validate(n,r,t);this.#u.emit(`move:proposed`,n),this.#n.recordAttempt(t.id),i.valid&&await this.#p(t,n,i),this.#d=i,await this.#m(t,i)}async handleStageSelect(e){if(!this.#t)return;let t=this.#n.selectStage(e);await this.#h(t),this.#a.clear(),this.#l.focusActiveTask()}async handleUndo(){this.#t&&(this.#r.undoLastMove(),this.#d=null,this.#u.emit(`ui:undo`,{}),await this.#g(),this.#a.showHint(`undo`,`방금 움직임만 되돌렸습니다. 같은 단계에서 다시 골라보세요.`))}async handleRetry(){this.#t&&(this.#r.resetStage(),this.#d=null,this.#u.emit(`ui:retry`,{}),await this.#g(),this.#a.showHint(`retry`,`현재 단계만 다시 시작합니다. 얻은 배지는 그대로 둡니다.`),this.#l.focusActiveTask())}async handleContinue(){if(!this.#t||!this.#d?.valid)return;let e=this.#n.getCurrentStage(),t=this.#n.getNextStage(e.id)??e,n=this.#n.selectStage(t.id);await this.#h(n),this.#a.showHint(`next`,`다음 실험 공간이 열렸습니다.`),this.#l.focusActiveTask()}async render(){await this.#g()}destroy(){this.#o.destroy(),this.#e=null,this.#t=!1}#f(e,t){return{id:e,stageId:t,inputSource:`ui`,timestamp:Date.now()}}async#p(e,t,n){this.#r.applyMove(t);let r=this.#n.completeStage(e.id,n),i=await this.#s.save(r);i.ok||this.#u.emit(`progress:save-failed`,i)}async#m(e,t){this.#u.emit(`move:validated`,t),await this.#g(),this.#a.showResult(t),await this.#c.playCue(t.animationCueId,{root:this.#e}),t.valid&&this.#u.emit(`stage:completed`,{stageId:e.id,badgeId:t.badgeId})}async#h(e){await this.#r.loadStage(e),this.#d=null,this.#u.emit(`stage:selected`,{stageId:e.id}),await this.#g()}async#g(){let e=this.#n.getSnapshot(this.#r.getSnapshot());this.#o.render(e);let t=this.#o.getFeedbackRoot();t&&await this.#a.init(t),this.#l.sync(e)}#_(e){e().catch(e=>{this.#u.emit(`ui:error`,{message:n(e,`Unexpected UI error.`)}),console.error(e)})}},o=class{async init(){return await Promise.resolve(),this}validate(e,t,n){let r=n.moves.find(t=>t.id===e.id);return r?r.id!==n.expectedMoveId||!r.valid?{valid:!1,reasonId:`unsafe-move`,hintId:r.id,title:`아직 안전하지 않아요`,message:r.hint??`이번 단계의 핵심 길을 먼저 찾아보세요.`,animationCueId:`nudge`,moveId:r.id,stageId:n.id,inspectedRoutes:t.routes.length}:{valid:!0,reasonId:`safe-move`,hintId:`stage-complete`,title:`안전한 움직임입니다`,message:r.message,badgeId:n.badge.id,badgeLabel:n.badge.label,animationCueId:`success`,moveId:r.id,stageId:n.id,nextUnlockState:`next-stage`}:{valid:!1,reasonId:`unknown-move`,hintId:`choose-visible-action`,title:`다시 골라보세요`,message:`지금 화면에 보이는 움직임 중 하나를 선택하세요.`,animationCueId:`nudge`}}},s={schemaVersion:1,activeStageId:`open-record`,completedStageIds:[],badgesByStage:{},attemptsByStage:{},updatedAt:null},c=class{#e;#t;#n;constructor({key:e=`encapsulate-record.progress.v1`,storage:t=globalThis.localStorage}={}){this.#e=e,this.#t=t,this.#n=structuredClone(s)}async load(){await Promise.resolve();try{let e=this.#t?.getItem(this.#e);return e?this.#r(JSON.parse(e)):structuredClone(this.#n)}catch{return structuredClone(this.#n)}}async save(e){await Promise.resolve();let t=this.#r(e);this.#n=structuredClone(t);try{return this.#t?.setItem(this.#e,JSON.stringify(t)),{ok:!0}}catch{return{ok:!1,reason:`storage-unavailable`}}}async clear(){await Promise.resolve(),this.#n=structuredClone(s);try{this.#t?.removeItem(this.#e)}catch{}}#r(e={}){return{schemaVersion:1,activeStageId:e.activeStageId??s.activeStageId,completedStageIds:Array.from(new Set(e.completedStageIds??[])),badgesByStage:{...e.badgesByStage??{}},attemptsByStage:{...e.attemptsByStage??{}},updatedAt:e.updatedAt??new Date().toISOString()}}},l=class{#e=null;#t=null;async init(e,t){return await Promise.resolve(),this.#e=e,this.#t=this.#n(t),this}selectStage(e){this.#o();let t=this.getStage(e);return this.#i(t.id)?(this.#t.activeStageId=t.id,this.#a(),this.getCurrentStage()):this.getCurrentStage()}completeStage(e,t){this.#o();let n=this.getStage(e),r=new Set(this.#t.completedStageIds);return r.add(n.id),this.#t.completedStageIds=Array.from(r),this.#t.badgesByStage[n.id]={id:t.badgeId??n.badge.id,label:t.badgeLabel??n.badge.label},this.#t.activeStageId=n.id,this.#a(),this.getProgressSnapshot()}recordAttempt(e){this.#o();let t=this.#t.attemptsByStage[e]??0;return this.#t.attemptsByStage[e]=t+1,this.#a(),this.getProgressSnapshot()}getStage(e){this.#o();let t=this.#e.stages.find(t=>t.id===e);if(!t)throw Error(`Unknown stage: ${e}`);return t}getCurrentStage(){return this.#o(),this.getStage(this.#t.activeStageId)}getNextStage(e=this.#t.activeStageId){this.#o();let t=this.#e.stages.findIndex(t=>t.id===e);return this.#e.stages[t+1]??null}getProgressSnapshot(){return this.#o(),structuredClone(this.#t)}getSnapshot(e=null){return this.#o(),{title:this.#e.title,activeStageId:this.#t.activeStageId,stages:this.#e.stages.map(e=>({...e,status:this.#r(e.id),attempts:this.#t.attemptsByStage[e.id]??0,earnedBadge:this.#t.badgesByStage[e.id]??null})),progress:this.getProgressSnapshot(),world:e}}#n(e={}){return{schemaVersion:1,activeStageId:e.activeStageId??this.#e.stages[0].id,completedStageIds:Array.from(new Set(e.completedStageIds??[])),badgesByStage:{...e.badgesByStage??{}},attemptsByStage:{...e.attemptsByStage??{}},updatedAt:e.updatedAt??new Date().toISOString()}}#r(e){return this.#t.completedStageIds.includes(e)?`complete`:this.#t.activeStageId===e?`active`:this.#i(e)?`available`:`locked`}#i(e){let t=this.#e.stages.findIndex(t=>t.id===e);if(t<=0)return!0;let n=this.#e.stages[t-1];return this.#t.completedStageIds.includes(n.id)}#a(){this.#t.updatedAt=new Date().toISOString()}#o(){if(!this.#e||!this.#t)throw Error(`StageController must be initialized before use.`)}},u=class{#e=null;#t=null;async init(e){this.#e=e,this.#t=document.createElement(`div`),this.#t.className=`sr-only`,this.#t.setAttribute(`aria-live`,`polite`),this.#e.append(this.#t);try{await(document.fonts?.ready??Promise.resolve())}catch{}return this}sync(e){if(!this.#t)return;this.#e&&!this.#e.contains(this.#t)&&this.#e.append(this.#t);let t=e.stages.find(t=>t.id===e.activeStageId);this.#t.textContent=`${t.title}. ${t.objective}`}focusActiveTask(){(this.#e?.querySelector(`.move-card`))?.focus()}destroy(){this.#t?.remove(),this.#e=null,this.#t=null}},d=class{#e=!1;async init(){return await Promise.resolve(),this.#e=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches??!1,this}async playCue(e,{root:t=document}={}){if(this.#e)return;let n=t.querySelector(`.route-board`);n&&(n.dataset.cue=e,await new Promise(e=>globalThis.setTimeout(e,180)),delete n.dataset.cue)}setReducedMotion(e){this.#e=!!e}},f=class{#e=null;async init(e){return await Promise.resolve(),this.#e=e,this}showResult(e){this.#t({tone:e.valid?`success`:`retry`,title:e.title,message:e.message})}showHint(e,t=`한 번에 하나의 길만 바꿔 보세요.`){this.#t({tone:`info`,title:{next:`다음 실험이 열렸어요`,retry:`다시 실험해 보세요`,undo:`움직임을 되돌렸어요`}[e]??`힌트를 살펴보세요`,message:t})}clear(){this.#e&&(this.#e.innerHTML=``)}#t({tone:e,title:t,message:n}){this.#e&&(this.#e.innerHTML=`
      <section class="feedback-card is-${e}" aria-live="polite">
        <p class="eyebrow">${this.#n(e)}</p>
        <h2>${t}</h2>
        <p>${n}</p>
      </section>
    `)}#n(e){return e===`success`?`안전한 움직임`:e===`retry`?`다시 시도`:`실험 안내`}},p=class{async init(){return await Promise.resolve(),this}render({completedMoveId:e}){return`
      <footer class="action-row">
        <button type="button" class="icon-button" data-action="undo" aria-label="방금 움직임 되돌리기">↶</button>
        <button type="button" class="text-button" data-action="retry">다시 하기</button>
        <button type="button" class="text-button is-primary" data-action="continue" ${e?``:`disabled`}>다음</button>
      </footer>
    `}},m=class{async init(){return await Promise.resolve(),this}render({activeStage:e,world:t,badges:n}){return`
      <aside class="feedback-panel">
        <div id="feedback-root">
          ${this.#e(e,t)}
        </div>
        <div class="attempt-box">
          <span>시도</span>
          <strong>${e.attempts}</strong>
        </div>
        <div class="mobile-badge-row" aria-label="모바일 배지 행">
          <p class="eyebrow">얻은 배지</p>
          <div>${n||`<span class="badge is-muted">배지 없음</span>`}</div>
        </div>
      </aside>
    `}#e(e,t){let n=!!t.completedMoveId;return`
      <section class="feedback-card is-info" aria-live="polite">
        <p class="eyebrow">실험 안내</p>
        <h2>${n?`다음 실험을 열 수 있어요`:`첫 움직임을 골라보세요`}</h2>
        <p>${n?`아래의 다음 버튼으로 이어서 진행하세요.`:e.objective}</p>
      </section>
      <section class="feedback-card is-quiet">
        <p class="eyebrow">짧은 힌트</p>
        <p>붉거나 낡아 보이는 길을 먼저 살피고, 안전한 경계로 모으세요.</p>
      </section>
      <section class="feedback-card is-quiet">
        <p class="eyebrow">해금 상태</p>
        <p>${n?`다음 스테이지가 준비되었습니다.`:`안전한 움직임을 완료하면 다음 문이 열립니다.`}</p>
      </section>
    `}},h=class{async init(){return await Promise.resolve(),this}render({title:e,stages:t,badges:n}){return`
      <header class="app-header">
        <div>
          <p class="eyebrow">인터랙티브 튜토리얼 게임</p>
          <h1>${e}</h1>
        </div>
        <ol class="progress-rail" aria-label="스테이지 진행">
          ${t.map(e=>this.#e(e)).join(``)}
        </ol>
        <div class="badge-strip" aria-label="얻은 배지">${n||`<span class="badge is-muted">배지 없음</span>`}</div>
      </header>
    `}#e(e){return`
      <li>
        <button type="button" class="stage-tab is-${e.status}" data-stage-id="${e.id}" ${e.status===`locked`?`disabled`:``}>
          <span>${e.order}</span>
          <strong>${e.shortTitle}</strong>
        </button>
      </li>
    `}},g=class{async init(){return await Promise.resolve(),this}render({activeStage:e,world:t}){return`
      <section class="route-board" aria-label="${e.title} route board">
        <div class="route-map" aria-label="시각 경로 지도">
          ${t.routes.map(e=>this.#t(e,t.nodes)).join(``)}
        </div>
        ${this.#r()}
        <div class="move-bank" aria-label="움직임 하나 고르기">
          ${e.moves.map(e=>this.#n(e,t.selectedMoveId)).join(``)}
        </div>
      </section>
    `}#e(e,t=``){return`
      <div class="node node-${e.role} is-${e.state}${t}">
        <span class="node-icon" aria-hidden="true">${this.#a(e.role)}</span>
        <span class="node-role">${this.#o(e.role)}</span>
        <strong>${e.label}</strong>
      </div>
    `}#t(e,t){let n=t.find(t=>t.id===e.from)??{label:e.from,role:`app`,state:`source`},r=t.find(t=>t.id===e.to)??{label:e.to,role:`record`,state:`exposed`};return`
      <div class="map-lane is-${e.state}">
        ${this.#e(n,` is-map-node`)}
        <div class="lane-connector">
          <span class="route-stroke" aria-hidden="true"></span>
          <strong>${e.label}</strong>
        </div>
        ${this.#e(r,` is-map-node`)}
        <span class="route-state">${this.#s(e.state)}</span>
      </div>
    `}#n(e,t){return`
      <button type="button" class="move-card${t===e.id?` is-selected`:``}" data-move-id="${e.id}">
        <strong>${e.label}</strong>
        <span>${e.description}</span>
      </button>
    `}#r(){return`
      <div class="state-legend" aria-label="경로 상태 보기">
        ${[[`danger`,`열린 위험`],[`warning`,`번짐 주의`],[`blocked`,`잠긴 길`],[`active`,`안전 연결`]].map(([e,t])=>this.#i(e,t)).join(``)}
      </div>
    `}#i(e,t){return`
      <span class="state-chip is-${e}">
        <span class="state-chip-line" aria-hidden="true"></span>
        <strong>${t}</strong>
      </span>
    `}#a(e){return{app:`◧`,record:`▤`,consumer:`◨`,boundary:`◎`,gate:`◇`,snapshot:`◫`}[e]??`□`}#o(e){return{app:`화면`,record:`정보 상자`,consumer:`함께 보는 곳`,boundary:`경계`,gate:`게이트`,snapshot:`사본`}[e]??`요소`}#s(e){return{danger:`열린 위험`,warning:`번짐 주의`,stale:`낡은 길`,blocked:`막힌 길`,active:`안전 연결`,available:`대기`,quiet:`잠잠함`}[e]??`상태`}},_=class{async init(){return await Promise.resolve(),this}render({activeStage:e,stages:t,primaryMove:n}){return`
      <aside class="stage-panel">
        <p class="eyebrow">앱 사례</p>
        <h2>${e.appCase}</h2>
        <p class="stage-objective">${e.objective}</p>
        <p class="definition">${e.plainDefinition}</p>
        <div class="rail-section rail-stage-section">
          <p class="eyebrow">스테이지 목록</p>
          <ol class="rail-stage-list">
            ${t.map(e=>this.#e(e)).join(``)}
          </ol>
        </div>
        <div class="rail-section rail-move-section">
          <p class="eyebrow">이번 한 움직임</p>
          <strong>${n.label}</strong>
          <p>${n.description}</p>
        </div>
      </aside>
    `}#e(e){return`
      <li class="rail-stage is-${e.status}">
        <span>${e.order}</span>
        <strong>${e.title}</strong>
      </li>
    `}},v=class{#e=null;#t=null;#n=null;#r=null;#i=null;#a=null;#o=new h;#s=new _;#c=new g;#l=new m;#u=new p;async init(e,t={}){return await Promise.all([this.#o.init(),this.#s.init(),this.#c.init(),this.#l.init(),this.#u.init()]),this.#e=e,this.#t=t.onMove??(()=>{}),this.#n=t.onStageSelect??(()=>{}),this.#r=t.onUndo??(()=>{}),this.#i=t.onRetry??(()=>{}),this.#a=t.onContinue??(()=>{}),this.#e.addEventListener(`click`,this.#d),this}render(e){if(!this.#e)return;let t=this.#f(),n=e.stages.find(t=>t.id===e.activeStageId),r=e.world,i=e.stages.filter(e=>e.earnedBadge).map(e=>`<span class="badge">${e.earnedBadge.label}</span>`).join(``),a=n.moves.find(e=>e.id===n.expectedMoveId)??n.moves[0];this.#e.innerHTML=`
      <div class="app-shell">
        ${this.#o.render({title:e.title,stages:e.stages,badges:i})}
        <main class="workbench">
          ${this.#s.render({activeStage:n,stages:e.stages,primaryMove:a})}
          ${this.#c.render({activeStage:n,world:r})}
          ${this.#u.render({completedMoveId:r.completedMoveId})}
          ${this.#l.render({activeStage:n,world:r,badges:i})}
        </main>
      </div>
    `,this.#p(t)}getFeedbackRoot(){return this.#e?.querySelector(`#feedback-root`)??null}destroy(){this.#e?.removeEventListener(`click`,this.#d),this.#e=null}#d=e=>{let t=e.target.closest(`[data-move-id]`),n=e.target.closest(`[data-stage-id]`),r=e.target.closest(`[data-action]`);if(t){this.#t(t.dataset.moveId);return}if(n){this.#n(n.dataset.stageId);return}if(!r)return;let i=r.dataset.action;i===`undo`&&this.#r(),i===`retry`&&this.#i(),i===`continue`&&this.#a()};#f(){if(!this.#e||typeof this.#e.contains!=`function`)return null;let e=this.#e.ownerDocument?.activeElement;if(!e||!this.#e.contains(e))return null;for(let t of[`data-move-id`,`data-stage-id`,`data-action`]){let n=e.getAttribute?.(t);if(n)return{attribute:t,value:n}}return null}#p(e){if(!e||!this.#e||typeof this.#e.querySelectorAll!=`function`)return;let t=[...this.#e.querySelectorAll(`[${e.attribute}]`)].find(t=>t.getAttribute(e.attribute)===e.value);!t||t.hasAttribute(`disabled`)||typeof t.focus!=`function`||t.focus({preventScroll:!0})}};function y(e){return structuredClone(e)}function b(e){return{stageId:e.id,nodes:y(e.nodes),routes:y(e.routes),selectedMoveId:null,completedMoveId:null}}function x(e,t){let n=y(e),r=t.effects?.routes??{},i=t.effects?.nodes??{};return n.routes=n.routes.map(e=>({...e,state:r[e.id]??e.state})),n.nodes=n.nodes.map(e=>({...e,state:i[e.id]??e.state})),n.selectedMoveId=t.id,n.completedMoveId=t.valid?t.id:n.completedMoveId,n}var S=class{#e=null;#t=null;#n=[];async loadStage(e){return await Promise.resolve(),this.#e=y(e),this.#t=b(e),this.#n=[],this.getSnapshot()}getSnapshot(){return y(this.#t)}applyMove(e){this.#r();let t=this.#e.moves.find(t=>t.id===e.id);return t?(this.#n.push(y(this.#t)),this.#t=x(this.#t,t),this.getSnapshot()):this.getSnapshot()}undoLastMove(){return this.#r(),this.#n.length>0&&(this.#t=this.#n.pop()),this.getSnapshot()}resetStage(){return this.#r(),this.#t=b(this.#e),this.#n=[],this.getSnapshot()}#r(){if(!this.#e||!this.#t)throw Error(`RouteGraphWorld must load a stage before use.`)}},C=document.querySelector(`#app`);if(!C)console.error(Error(`App root #app not found.`));else{let r=new t,s=new i,p=new l,m=new S,h=new o,g=new f,_=new v,y=new c,b=new u,x=new d,w=new e({root:C,dataLoader:s,stageController:p,world:m,interactionController:new a({stageController:p,world:m,validator:h,feedbackSystem:g,layoutManager:_,progressStore:y,animationController:x,accessibilityController:b,eventBus:r}),layoutManager:_,progressStore:y,accessibilityController:b,animationController:x,eventBus:r});try{await w.init(),await w.start()}catch(e){C.innerHTML=`
      <main class="startup-error">
        <h1>Encapsulate Record Lab</h1>
        <p>실험 공간을 여는 중 문제가 생겼습니다. 새로고침 후 다시 시도해 주세요.</p>
      </main>
    `,console.error(n(e,`Application startup failed.`),e)}globalThis.addEventListener(`beforeunload`,()=>w.destroy(),{once:!0})}