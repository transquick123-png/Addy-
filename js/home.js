/* الصفحة الرئيسية */
V.home=()=>{
  const t=P.ticket,ok=live(t),[c,s]=status(t),pct=Math.min(100,P.points);
  const u=P.user;
  const arGreet=u&&u.name?(u.gender==='female'?`أهلاً بيكي يا ${esc(u.name)} 👋 رايحة فين النهارده؟`:`أهلاً بيك يا ${esc(u.name)} 👋 رايح فين النهارده؟`):'أهلاً بيك 👋 رايح فين النهارده؟';
  const enGreet=u&&u.name?`Welcome, ${esc(u.name)} 👋 Where to today?`:'Welcome 👋 Where to today?';
  return `<h1>${L(arGreet,enGreet)}</h1>
  ${authBanner()}
  ${subAlert()}
  <div class="grid">
  <div class="stack">
    <section class="card navy stack"><div class="row between"><span>${L('رصيد المحفظة','Wallet balance')}</span><span class="tag g">✓ ${L('مفعّل','Active')}</span></div>
      <div class="bal num">${money(P.balance)}</div>
      ${P.debt?`<p class="small">${L('تذكرة طوارئ تُخصم عند الشحن:','Emergency pass due at next top-up:')} ${money(P.debt)}</p>`:''}
      <div class="row"><button class="btn red" data-go="wallet">${L('شحن المحفظة','Top Up')}</button><button class="btn ghost" data-act="emergency">${L('تذكرة طوارئ','Emergency Pass')}</button></div></section>
    <section class="card stack">${sw('buddy',L('🛡️ الرفيق الآمن','🛡️ Safe Commute Buddy'),L('إبلاغ ولي الأمر عند دخولك وخروجك من البوابة','Tell a guardian when you enter and exit a gate'))}
      ${P.buddy?`<label class="field">${L('اسم ولي الأمر','Guardian name')}<input class="input" id="guardian" value="${esc(P.guardian)}" placeholder="${L('مثال: ماما','e.g. Mum')}"></label><label class="field">${L('رقم واتساب ولي الأمر','Guardian WhatsApp number')}<input class="input num" id="guardianPhone" type="tel" maxlength="11" value="${esc(P.guardianPhone||'')}" placeholder="01012345678"></label><a class="btn green wide" target="_blank" rel="noopener" href="${waLink(P.guardianPhone, L(`مرحباً ${P.guardian||''}، أنا أستخدم مترو القاهرة الآن عبر عدّي (محطتي: ${nm(t.from)} ← ${nm(t.to)}).`,`Hi ${P.guardian||''}, I am riding Cairo Metro via TransQuick (${nm(t.from)} -> ${nm(t.to)}).`))}">📲 ${L('أرسل موقعي عبر واتساب','Share via WhatsApp')}</a>`:''}</section>
    <section class="card stack"><h2>${L('🌱 أثرك البيئي','🌱 Green Eco-Impact')}</h2>
      <div class="stats"><div class="stat"><b class="num">${P.trips}</b><span class="small">${L('تذكرة ورقية وفّرتها','paper tickets saved')}</span></div><div class="stat"><b class="num">${(P.trips*0.015).toFixed(2)}</b><span class="small">${L('كجم CO₂ (تقديري)','kg CO₂ (estimate)')}</span></div></div>
      <div class="row between small"><span>${L('نقاط إيكو','Eco-Points')}</span><b class="num">${P.points} / 100</b></div><div class="bar"><i style="width:${pct}%"></i></div>
      <button class="btn green" data-act="redeem" ${P.points<100?'disabled':''}>${L('استبدل برحلة مجانية','Redeem a free ride')}</button></section>
  </div>
  <section class="card stack">
    <div class="row between">${brand()}<span class="tag ${c}">${s}</span></div>
    ${routeHtml(t)}
    ${ok?`${passBody()}${passSwitch()}
    <div class="row between"><span class="muted">${L('متبقي على الصلاحية','Valid for')}</span><b class="num" data-timer>${clock(t.exp-Date.now())}</b></div>
    ${sw('alert',L('نبهني قبل محطتي بمحطة واحدة','Alert me one stop before mine'),'')}
    <button class="btn red wide" data-go="ticket">${L('عرض بوضع البوابة','Open gate mode')}</button>`:`<p class="muted">${L('مفيش تذكرة نشطة. احجز رحلتك الجاية.','No active ticket. Book your next ride.')}</p><button class="btn red" data-go="book">${L('احجز تذكرة','Book a ticket')}</button>`}
  </section></div>
  ${favs()}
  <h2>${L('إجراءات سريعة','Quick actions')}</h2>
  <div class="quick">${[['book','🎫',L('احجز تذكرة','Book Ticket')],['map','🚇',L('خريطة المترو والمحطات','Metro Map & Stations')],['ticket','📲',L('تذكرتي وكارنيه NFC','My Ticket & NFC Card')],['wallet','🎁',L('المحفظة والعائلة','Wallet & Family')]].map(q=>`<button data-go="${q[0]}"><span aria-hidden="true">${q[1]}</span>${q[2]}</button>`).join('')}</div>${adsCard()}`;
};
