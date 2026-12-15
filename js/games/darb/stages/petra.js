QZ_DEFS.petra={n:'سرداب البتراء',num:4,par:20,roles:QZ_PETRA_ROLES,steps:QZ_STEPS,obj:QZ_OBJ,names:QZ_NAMES,deal:qzDeal,hints:qzHints,
  init:d=>({gate:[0,0,0,0],lev:[0,0,0],ring:d.ringStart.slice()}),world:qzPetraWorld,room:{a:qzRoomA,b:qzRoomB},walk:{a:QZ_WALK,b:QZ_WALK},ground:qzPetraGround,
  start:{a:[0,11.4,0],b:[0,11.4,0]},panel:qzPetraPanel,beamFor:s=>s==='word'?'chest':s,skipNear:id=>id==='code'&&!QZ.st.done.includes('rings'),
  go:'ادخلوا السرداب',loading:'عم نحضّر السرداب…',storyTitle:'لوح الحكاية',
  story:r=>`<p>انكسر <b>مفتاح الزمان</b> 4 قطع، وتفرّقت على درب القوافل. آخر قطعة هون، بسرداب الأنباط بالبتراء.</p><p>إنت وزميلك علقانين بقاعتين، كل واحد شايف نص الحكاية.</p><p>${r==='a'?'إنت <b>قارئ النقوش</b>: بتقرأ الرموز والألواح وبتوصفها.':'إنت <b>حارس الآلات</b>: بتحرّك البوابات والحلقات والأقفال.'} امشِ لجوّا القاعة، والعمود الذهبي بيدلّك على المهمة الجاية.</p><p class="note">هاي نسخة أولية من المرحلة. النسخة الكاملة (4 فصول) جاية.</p>`,
  win:{a:'لقيت آخر قطعة من المفتاح!',b:'انفتح الباب الأخير!'},winNote:r=>r==='a'?`كلمة الخلاص: <b>${QZ_WORDS[QZ.deal.word]}</b>. تأكد إن زميلك فتح الباب الأخير فيها.`:''};
