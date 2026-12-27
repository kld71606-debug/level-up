/* LEVEL UP COSMOS — elective academy interface */
(() => {
  'use strict';
  const fields = Array.isArray(window.LEVEL_UP_FIELDS) ? window.LEVEL_UP_FIELDS : [];
  const root = document.getElementById('exploreView');
  if (!root || !fields.length) return;

  const $ = (selector, scope = root) => scope.querySelector(selector);
  const $$ = (selector, scope = root) => [...scope.querySelectorAll(selector)];
  const pairs = (value) => Array.isArray(value) ? value : [String(value ?? ''), String(value ?? '')];
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const locale = () => document.documentElement.lang === 'en' ? 'en' : 'ar';
  const index = () => locale() === 'en' ? 1 : 0;
  const text = (value) => pairs(value)[index()] || '';
  const messages = {
    ar: {
      eyebrow:'YOUR NEXT FRONTIER', choiceLabel:'اختيارك هو البداية', title:'اختر المجال الذي يحمّسك', subtitle:'لا يوجد مسار إجباري. اختر ما تريد تعلمه، وابدأ من مستواك.',
      heroKicker:'LEVEL UP · COSMIC LEARNING', heroTitle:'عالَم كامل من المعرفة،<br>وأنت تختار وجهتك.',
      heroText:'برمجة، لغات، علوم، إبداع، وتقنيات. افتح أي مجال، اختر دورة، وتعلّم خطوة بخطوة بدون أن نفرض عليك مساراً واحداً.',
      fieldsLabel:'مجالاً', coursesLabel:'دورة ومساراً', lessonLabel:'درساً', selfPaced:'تعلّم على راحتك', search:'ابحث عن مجال أو موضوع...',
      allFilter:'الكل', techFilter:'التقنية', academicFilter:'المواد الدراسية', creativeFilter:'الإبداع', lifeFilter:'مهارات الحياة',
      footnote:'تختار المجال والدورة بنفسك. تقدمك يُحفظ في هذا المتصفح فقط، ولا تحتاج إلى إكمال كل المجالات.',
      choose:'اختر هذا المجال', courses:'الدورات المتاحة', start:'استكشف الدورات', back:'العودة إلى المجالات',
      lessons:'خطة التعلّم', lesson:'درس', objective:'هدف الدرس', explanation:'الشرح', example:'مثال محلول', task:'طبّق بنفسك',
      quiz:'اختبر فهمك', check:'تحقق من الإجابة', correct:'إجابة صحيحة! أحسنت.', wrong:'ليست الإجابة الصحيحة بعد. اقرأ الشرح وحاول مرة أخرى.',
      attempt:'أنجزت التحدي بنفسي', complete:'إكمال الدرس', completed:'مكتمل', lockedHint:'أجب بشكل صحيح وأكمل التحدي لتسجيل الدرس.',
      previous:'السابق', next:'التالي', courseProgress:'تقدم الدورة', noCourses:'لا توجد دورات في هذا المجال بعد.',
      noResults:'لم نعثر على نتائج. جرّب كلمة أخرى.', programTip:'هذا المجال يفتح أكاديمية البرمجة الحالية التي تضم مسارات اللغات والتقنيات.',
      programOpen:'فتح أكاديمية البرمجة', beginner:'مبتدئ', technicalEnglish:'تعلّم الإنجليزية العامة أو الإنجليزية التقنية؛ كلاهما اختيار مستقل.',
      saved:'حُفظ تقدمك على هذا الجهاز.', chooseOption:'اختر إجابة أولاً.', completedCount:'دروس مكتملة', courseCount:'دورات', fieldCount:'مجالات',
      groupTechnology:'التقنية والابتكار', groupAcademic:'اللغات والمواد الدراسية', groupCreative:'الإبداع وصناعة المحتوى', groupLife:'مهارات الحياة والمستقبل',
      level:'المستوى', courseDone:'أنهيت هذه الدورة! يمكنك اختيار دورة أخرى متى شئت.', lessonCount:'دروس', openCourse:'افتح الدورة',
      codingField:'23 مساراً برمجياً', emptySearch:'لا يوجد مجال يطابق بحثك حالياً.'
    },
    en: {
      eyebrow:'YOUR NEXT FRONTIER', choiceLabel:'Your choice is the beginning', title:'Choose what excites you', subtitle:'There is no required path. Choose what you want to learn and start at your level.',
      heroKicker:'LEVEL UP · COSMIC LEARNING', heroTitle:'A universe of knowledge,<br>with you choosing the destination.',
      heroText:'Programming, languages, science, creativity and technology. Open any field, choose a course, and learn step by step. No single path is forced on you.',
      fieldsLabel:'fields', coursesLabel:'courses and paths', lessonLabel:'lessons', selfPaced:'Learn at your own pace', search:'Search fields or topics...',
      allFilter:'All', techFilter:'Technology', academicFilter:'Academic', creativeFilter:'Creative', lifeFilter:'Life skills',
      footnote:'You choose the field and course. Progress is saved in this browser only. You do not need to complete every field.',
      choose:'Choose this field', courses:'Available courses', start:'Explore courses', back:'Back to all fields',
      lessons:'Learning plan', lesson:'Lesson', objective:'Lesson objective', explanation:'Explanation', example:'Worked example', task:'Try it yourself',
      quiz:'Check your understanding', check:'Check answer', correct:'Correct! Well done.', wrong:'Not quite. Review the explanation and try again.',
      attempt:'I completed the challenge myself', complete:'Complete lesson', completed:'Completed', lockedHint:'Answer correctly and complete the challenge to record this lesson.',
      previous:'Previous', next:'Next', courseProgress:'Course progress', noCourses:'There are no courses in this field yet.',
      noResults:'No results found. Try another search.', programTip:'This field opens the existing programming academy with language and technology paths.',
      programOpen:'Open programming academy', beginner:'Beginner', technicalEnglish:'Choose general English or technical English. Both are independent options.',
      saved:'Your progress is saved on this device.', chooseOption:'Choose an answer first.', completedCount:'Lessons completed', courseCount:'Courses', fieldCount:'Fields',
      groupTechnology:'Technology & Innovation', groupAcademic:'Languages & Academic', groupCreative:'Creativity & Media', groupLife:'Life & Future Skills',
      level:'Level', courseDone:'You completed this course! Choose another whenever you like.', lessonCount:'lessons', openCourse:'Open course',
      codingField:'23 programming paths', emptySearch:'No field matches your search right now.'
    }
  };
  const t = key => messages[locale()][key] || key;
  const storageKey = 'levelUpCosmosLearning_v1';
  const safeRead = () => { try { return JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { return {}; } };
  const progress = safeRead();
  progress.completed = progress.completed && typeof progress.completed === 'object' ? progress.completed : {};
  progress.notes = progress.notes && typeof progress.notes === 'object' ? progress.notes : {};
  let filter = 'all';
  let search = '';
  let activeField = null;
  let activeCourse = null;
  let activeLesson = 0;
  let selectedAnswer = null;
  let answerPassed = false;
  let taskChecked = false;

  function save() { try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch (error) { console.warn('LEVEL UP progress could not be saved:', error); } }
  function completedFor(courseId) { return Array.isArray(progress.completed[courseId]) ? progress.completed[courseId] : []; }
  function coursePercent(course) { return course.lessons.length ? Math.round(completedFor(course.id).length / course.lessons.length * 100) : 0; }
  function fieldCourseCount(field) { return field.programming ? 23 : field.courses.length; }
  function totalCourses() { return fields.reduce((sum, field) => sum + fieldCourseCount(field), 0); }
  function totalCompleted() { return Object.values(progress.completed).reduce((sum, list) => sum + (Array.isArray(list) ? list.length : 0), 0); }
  function totalLessons() { return 23 * 12 + fields.reduce((sum, field) => sum + field.courses.reduce((n, course) => n + course.lessons.length, 0), 0); }
  function setStaticCopy() {
    $$('[data-universe]').forEach(el => {
      const key = el.dataset.universe;
      if (messages[locale()][key]) el.textContent = messages[locale()][key];
    });
    $$('[data-universe-placeholder]').forEach(el => { el.placeholder = t(el.dataset.universePlaceholder); });
    const counts = {universeCategoryCount:fields.length, universeCourseCount:totalCourses(), universeLessonCount:totalLessons()};
    Object.entries(counts).forEach(([id,value]) => { const el = document.getElementById(id); if (el) el.textContent = value; });
    const title = $('[data-universe="heroTitle"]'); if (title) title.innerHTML = t('heroTitle');
    const fieldCount = $('[data-universe="fieldsLabel"]'); if (fieldCount) fieldCount.textContent = t('fieldsLabel');
    const courseCount = $('[data-universe="coursesLabel"]'); if (courseCount) courseCount.textContent = t('coursesLabel');
    const foot = $('[data-universe="footnote"]'); if (foot) foot.textContent = t('footnote');
  }
  function groupTitle(group) {
    return ({technology:t('groupTechnology'),academic:t('groupAcademic'),creative:t('groupCreative'),life:t('groupLife')})[group] || group;
  }
  function matches(field) {
    if (filter !== 'all' && field.group !== filter) return false;
    if (!search) return true;
    const programmingTerms = field.programming ? ['Python','JavaScript','Java','C','C++','C#','Go','Rust','Swift','Kotlin','PHP','Ruby','TypeScript','SQL','R','MATLAB','Dart','Scala','Haskell','Lua','Assembly','COBOL','Fortran'] : [];
    const haystack = [text(field.title),text(field.tag),text(field.desc),...programmingTerms,...field.courses.flatMap(c => [text(c.title),text(c.subtitle),...c.lessons.flatMap(l => [text(l.title),text(l.explain)])])].join(' ').toLowerCase();
    return haystack.includes(search.toLowerCase());
  }
  function renderCatalog() {
    activeField = null; activeCourse = null;
    $('#universeCatalog').classList.remove('hidden'); $('#universeCategoryPage').classList.add('hidden'); $('#universeCoursePage').classList.add('hidden');
    $('.universe-toolbar').classList.remove('hidden');
    const visible = fields.filter(matches);
    const groups = ['technology','academic','creative','life'].filter(group => visible.some(f => f.group === group));
    if (!visible.length) { $('#universeCatalog').innerHTML = `<div class="universe-empty"><span>✧</span><h3>${escapeHTML(t('noResults'))}</h3></div>`; return; }
    $('#universeCatalog').innerHTML = groups.map(group => {
      const groupFields = visible.filter(f => f.group === group);
      return `<section class="universe-group"><div class="universe-group-heading"><span class="universe-group-symbol">✦</span><h2>${escapeHTML(groupTitle(group))}</h2><span>${groupFields.length.toString().padStart(2,'0')}</span></div><div class="universe-card-grid">${groupFields.map(field => {
        const count = fieldCourseCount(field);
        const lessonTotal = field.courses.reduce((n,c)=>n+c.lessons.length,0);
        const done = field.courses.reduce((n,c)=>n+completedFor(c.id).length,0);
        const pct = lessonTotal ? Math.round(done/lessonTotal*100) : 0;
        return `<button class="universe-field-card tone-${escapeHTML(field.tone)}" data-field="${escapeHTML(field.id)}" type="button"><span class="field-card-aura"></span><span class="field-card-top"><span class="field-card-icon">${escapeHTML(field.icon)}</span><span class="field-card-arrow">↗</span></span><span class="field-card-title">${escapeHTML(text(field.title))}</span><span class="field-card-tag">${escapeHTML(text(field.tag))}</span><span class="field-card-desc">${escapeHTML(text(field.desc))}</span><span class="field-card-bottom"><span>${field.programming ? escapeHTML(t('codingField')) : `${count} ${escapeHTML(t('courseCount'))}`}</span><span>${pct}%</span></span><span class="field-card-progress"><i style="width:${pct}%"></i></span></button>`;
      }).join('')}</div></section>`;
    }).join('');
  }
  function openField(fieldId) {
    const field = fields.find(item => item.id === fieldId); if (!field) return;
    if (field.programming) {
      const nav = document.querySelector('.nav-item[data-view="learn"]');
      if (nav) nav.click(); else { document.querySelectorAll('.view').forEach(el=>el.classList.toggle('active',el.id==='learnView')); }
      return;
    }
    activeField = field; activeCourse = null;
    $('#universeCatalog').classList.add('hidden'); $('.universe-toolbar').classList.add('hidden'); $('#universeCoursePage').classList.add('hidden');
    const page = $('#universeCategoryPage'); page.classList.remove('hidden');
    const totalLessons = field.courses.reduce((n,c)=>n+c.lessons.length,0);
    page.innerHTML = `<button class="universe-back" data-back="catalog">← ${escapeHTML(t('back'))}</button><header class="universe-category-hero tone-${escapeHTML(field.tone)}"><div class="category-orbit"></div><span class="category-icon">${escapeHTML(field.icon)}</span><div><span class="universe-kicker">LEVEL UP · ${escapeHTML(field.group.toUpperCase())}</span><h2>${escapeHTML(text(field.title))}</h2><p>${escapeHTML(text(field.desc))}</p></div><div class="category-course-total"><strong>${field.courses.length}</strong><span>${escapeHTML(t('courses'))}</span><small>${totalLessons} ${escapeHTML(t('lessonCount'))}</small></div></header><div class="universe-section-title"><div><span class="universe-kicker">CHOOSE YOUR JOURNEY</span><h2>${escapeHTML(t('courses'))}</h2></div><span>${field.courses.length.toString().padStart(2,'0')}</span></div>${field.courses.length ? `<div class="universe-course-grid">${field.courses.map(course=>{
      const pct=coursePercent(course); return `<button class="universe-course-card" data-course="${escapeHTML(course.id)}" type="button"><span class="course-card-top"><span>✧ ${escapeHTML(text(course.level))}</span><span>↗</span></span><h3>${escapeHTML(text(course.title))}</h3><p>${escapeHTML(text(course.subtitle))}</p><div class="course-card-progress"><span>${escapeHTML(t('courseProgress'))}</span><b>${pct}%</b></div><div class="field-card-progress"><i style="width:${pct}%"></i></div><span class="course-card-open">${escapeHTML(t('openCourse'))} <b>←</b></span></button>`;
    }).join('')}</div>` : `<div class="universe-empty">${escapeHTML(t('noCourses'))}</div>`}`;
  }
  function openCourse(courseId) {
    if (!activeField) return;
    const course = activeField.courses.find(item=>item.id===courseId); if (!course) return;
    activeCourse=course; activeLesson=0; selectedAnswer=null; answerPassed=false; taskChecked=false;
    $('#universeCategoryPage').classList.add('hidden'); const page=$('#universeCoursePage'); page.classList.remove('hidden');
    renderCoursePage();
  }
  function renderCoursePage() {
    if (!activeCourse || !activeField) return;
    const page=$('#universeCoursePage'); const lesson=activeCourse.lessons[activeLesson];
    const done=completedFor(activeCourse.id); const pct=coursePercent(activeCourse); const isDone=done.includes(activeLesson);
    const scienceVocabulary = {
      'g6-science-u1': [
        ['الخلية','أصغر وحدة أساسية تكوّن المخلوقات الحية.'],['النسيج','خلايا متشابهة تعمل معاً لأداء وظيفة.'],['الجهاز الحيوي','أعضاء تعمل معاً لأداء وظيفة محددة.'],['النقل السلبي','انتقال المواد عبر غشاء الخلية دون طاقة.'],['الخاصية الأسموزية','انتقال الماء عبر غشاء شبه منفذ.'],['النقل النشط','انتقال مواد عبر الغشاء باستخدام الطاقة.'],
        ['دورة الخلية','مراحل نمو الخلية وانقسامها وتعويض التالف.'],['الانقسام المتساوي','انقسام ينتج خليتين متماثلتين.'],['الانقسام المنصف','انقسام ينتج خلايا تناسلية بنصف عدد الكروموسومات.'],['الوراثة','انتقال الصفات من الآباء إلى الأبناء.'],['الصفة السائدة','صفة تظهر وتمنع صفة أخرى من الظهور.'],['مخطط السلالة','رسم يتتبع الصفات داخل العائلة.']
      ],
      'g6-science-u2': [
        ['البذرة','تركيب يحتوي جنين نبات ويخزن الغذاء.'],['البناء الضوئي','عملية تستخدم فيها النباتات ضوء الشمس لصنع الغذاء.'],['التلقيح','انتقال حبوب اللقاح إلى الميسم.'],['المخلوق الحي الدقيق','مخلوق صغير لا يرى بالعين المجردة.'],['الانشطار الثنائي','تكاثر لاجنسي ينتج مخلوقين من مخلوق واحد.'],['التبرعم','تكوين مخلوق جديد ينمو من جسم المخلوق الأصلي.'],
        ['الهضم','تفكيك الغذاء إلى مواد بسيطة يستفيد منها الجسم.'],['التنفس','عملية تحصل بها الخلايا على الطاقة من الغذاء.'],['الدوران','حركة الدم والمواد المهمة داخل الجسم.'],['الجهاز الهيكلي','العظام وما يرتبط بها لدعم الجسم وحمايته.'],['الجهاز العصبي','الدماغ والحبل الشوكي والأعصاب وأعضاء الحس.'],['الهرمون','مادة كيميائية تفرزها الغدد وتؤثر في أنشطة الجسم.']
      ],
      'g6-science-u3': [
        ['السلسلة الغذائية','مسار يوضح انتقال الطاقة من مخلوق إلى آخر.'],['الشبكة الغذائية','عدة سلاسل غذائية مترابطة في نظام بيئي.'],['هرم الطاقة','نموذج يوضح الطاقة المتاحة في المستويات الغذائية.'],['المناخ','متوسط حالة الطقس في منطقة خلال مدة طويلة.'],['المنطقة الحيوية','منطقة واسعة لها مناخ ومخلوقات حية مميزة.'],
        ['التربة','خليط من فتات الصخور وبقايا المخلوقات الحية.'],['نطاق التربة','طبقة من طبقات التربة.'],['حفظ التربة','حمايتها من التلوث والانجراف.'],['الطاقة الحرارية الجوفية','حرارة مصدرها باطن الأرض.'],['الطاقة الكهرومائية','كهرباء تنتج باستخدام طاقة المياه.'],['الخلية الشمسية','أداة تحول ضوء الشمس إلى كهرباء.']
      ]
    };
    const scienceTerms = scienceVocabulary[activeCourse.id] ? '<section class="science-vocabulary" style="margin:16px 0;padding:16px;border:1px solid rgba(244,190,55,.5);border-radius:16px;background:rgba(255,211,91,.09)"><h3 style="margin:0 0 12px;color:#f4c84e">⭐ مصطلحات الكتاب المهمة</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:9px">' + scienceVocabulary[activeCourse.id].map(([term,meaning]) => '<article style="padding:10px 12px;border-radius:10px;background:rgba(255,205,75,.12);border:1px solid rgba(255,205,75,.25)"><strong style="display:block;color:#ffdb75;margin-bottom:4px">' + escapeHTML(term) + '</strong><span>' + escapeHTML(meaning) + '</span></article>').join('') + '</div><p style="margin:12px 0 0;color:var(--muted);font-size:.9rem">راجع المصطلحات واحفظ معنى كل كلمة؛ فهي من مفردات الفصول في الكتاب.</p></section>' : '';
    const options=lesson.options.map((option,i)=>`<button type="button" class="universe-option ${selectedAnswer===i?'selected':''}" data-answer="${i}"><span>${String.fromCharCode(65+i)}</span>${escapeHTML(text(option))}</button>`).join('');
    page.innerHTML = `<button class="universe-back" data-back="category">← ${escapeHTML(text(activeField.title))}</button><header class="universe-course-hero"><div><span class="universe-kicker">${escapeHTML(text(activeField.title))} · ${escapeHTML(text(activeCourse.level))}</span><h2>${escapeHTML(text(activeCourse.title))}</h2><p>${escapeHTML(text(activeCourse.subtitle))}</p></div><div class="course-hero-stat"><strong>${pct}%</strong><span>${escapeHTML(t('courseProgress'))}</span></div></header><div class="universe-learning-layout"><aside class="universe-lesson-map"><div class="lesson-map-head"><h3>${escapeHTML(t('lessons'))}</h3><span>${done.length}/${activeCourse.lessons.length}</span></div><div class="lesson-map-track"><i style="width:${pct}%"></i></div><div class="universe-lesson-nav">${activeCourse.lessons.map((item,i)=>`<button type="button" class="universe-lesson-nav-item ${i===activeLesson?'active':''} ${done.includes(i)?'done':''}" data-lesson="${i}"><span class="lesson-nav-number">${done.includes(i)?'✓':String(i+1).padStart(2,'0')}</span><span>${escapeHTML(text(item.title))}</span><small>${done.includes(i)?'✓':(i===activeLesson?'●':'')}</small></button>`).join('')}</div></aside><article class="universe-lesson-content"><div class="lesson-content-top"><span class="universe-kicker">${escapeHTML(t('lesson'))} ${activeLesson+1} / ${activeCourse.lessons.length}</span><span class="lesson-status ${isDone?'is-done':''}">${isDone?'✓ '+escapeHTML(t('completed')):escapeHTML(t('beginner'))}</span></div><h2>${escapeHTML(text(lesson.title))}</h2><section class="lesson-objective"><b>✦ ${escapeHTML(t('objective'))}</b><p>${escapeHTML(text(lesson.objective))}</p></section>${scienceTerms}<section class="lesson-explanation"><h3>${escapeHTML(t('explanation'))}</h3><p>${escapeHTML(text(lesson.explain)).replace(/\n/g,'<br>')}</p></section><section class="lesson-example"><h3>${escapeHTML(t('example'))}</h3><pre dir="ltr">${escapeHTML(text(lesson.example))}</pre></section><section class="lesson-task"><h3>✎ ${escapeHTML(t('task'))}</h3><p>${escapeHTML(text(lesson.task))}</p><label class="lesson-attempt"><input type="checkbox" id="universeTaskDone" ${taskChecked?'checked':''} ${isDone?'checked disabled':''}><span>${escapeHTML(t('attempt'))}</span></label></section><section class="lesson-quiz"><h3>◇ ${escapeHTML(t('quiz'))}</h3><p>${escapeHTML(text(lesson.question))}</p><div class="universe-options">${options}</div><button type="button" class="universe-check-answer" id="universeCheckAnswer">${escapeHTML(t('check'))}</button><div class="universe-feedback ${answerPassed?'visible correct':selectedAnswer!==null?'visible wrong':''}" id="universeFeedback">${answerPassed?escapeHTML(t('correct'))+' '+escapeHTML(text(lesson.why)):selectedAnswer!==null?escapeHTML(t('wrong')):''}</div></section><div class="universe-lesson-actions"><button type="button" class="universe-secondary" data-lesson-prev ${activeLesson===0?'disabled':''}>${escapeHTML(t('previous'))}</button><span class="lesson-gate-hint">${isDone?escapeHTML(t('completed')):escapeHTML(t('lockedHint'))}</span><button type="button" class="universe-primary" id="universeComplete" ${isDone?'disabled':''}>${isDone?'✓ '+escapeHTML(t('completed')):escapeHTML(t('complete'))}</button><button type="button" class="universe-secondary" data-lesson-next ${activeLesson===activeCourse.lessons.length-1?'disabled':''}>${escapeHTML(t('next'))} →</button></div>${done.length===activeCourse.lessons.length?`<div class="universe-course-finish">✦ ${escapeHTML(t('courseDone'))}</div>`:''}</article></div>`;
  }
  function goLesson(number) {
    if (!activeCourse || number<0 || number>=activeCourse.lessons.length) return;
    activeLesson=number; selectedAnswer=null; answerPassed=false; taskChecked=false; renderCoursePage();
  }
  function checkAnswer() {
    if (selectedAnswer===null) { showFeedback(t('chooseOption'),'wrong'); return; }
    const lesson=activeCourse.lessons[activeLesson]; answerPassed=selectedAnswer===lesson.answer;
    showFeedback(answerPassed ? `${t('correct')} ${text(lesson.why)}` : t('wrong'),answerPassed?'correct':'wrong');
  }
  function showFeedback(content,kind) { const box=$('#universeFeedback'); if(!box)return; box.textContent=content; box.className=`universe-feedback visible ${kind}`; }
  function completeLesson() {
    const lesson=activeCourse.lessons[activeLesson];
    if (completedFor(activeCourse.id).includes(activeLesson)) return;
    if (!answerPassed || !taskChecked) { showFeedback(t('lockedHint'),'wrong'); return; }
    const done=completedFor(activeCourse.id); if (!done.includes(activeLesson)) done.push(activeLesson);
    progress.completed[activeCourse.id]=done.sort((a,b)=>a-b); save(); renderCoursePage();
  }
  function showFeedbackAfterToggle() { const btn=$('#universeComplete'); if(btn&&!answerPassed) btn.title=t('lockedHint'); }
  function showToast(message) { const toast=document.getElementById('toast'); if(!toast)return; toast.textContent=message; toast.classList.add('show'); window.setTimeout(()=>toast.classList.remove('show'),2200); }

  $('#universeSearch').addEventListener('input',event=>{search=event.target.value.trim();renderCatalog();});
  $('#universeFilters').addEventListener('click',event=>{const button=event.target.closest('[data-universe-filter]');if(!button)return;filter=button.dataset.universeFilter;$$('[data-universe-filter]').forEach(el=>el.classList.toggle('active',el===button));renderCatalog();});
  $('#universeCatalog').addEventListener('click',event=>{const card=event.target.closest('[data-field]');if(card)openField(card.dataset.field);});
  $('#universeCategoryPage').addEventListener('click',event=>{if(event.target.closest('[data-back="catalog"]')){renderCatalog();return;}const course=event.target.closest('[data-course]');if(course)openCourse(course.dataset.course);});
  $('#universeCoursePage').addEventListener('click',event=>{
    if(event.target.closest('[data-back="category"]')){activeCourse=null;$('#universeCoursePage').classList.add('hidden');$('#universeCategoryPage').classList.remove('hidden');return;}
    const lesson=event.target.closest('[data-lesson]');if(lesson){goLesson(Number(lesson.dataset.lesson));return;}
    const answer=event.target.closest('[data-answer]');if(answer){selectedAnswer=Number(answer.dataset.answer);answerPassed=false;$$('[data-answer]').forEach(el=>el.classList.toggle('selected',el===answer));return;}
    if(event.target.closest('#universeCheckAnswer')){checkAnswer();return;}
    if(event.target.closest('#universeComplete')){completeLesson();return;}
    if(event.target.closest('[data-lesson-prev]')){goLesson(activeLesson-1);return;}
    if(event.target.closest('[data-lesson-next]')){goLesson(activeLesson+1);}
  });
  $('#universeCoursePage').addEventListener('change',event=>{if(event.target.id==='universeTaskDone'){taskChecked=event.target.checked;showFeedbackAfterToggle();}});
  $('#universeCoursePage').addEventListener('input',event=>{if(event.target.matches('[data-lesson-note]')){progress.notes[`${activeCourse.id}_${activeLesson}`]=event.target.value;save();}});

  const languageButton=document.getElementById('languageBtn');
  if(languageButton) languageButton.addEventListener('click',()=>window.setTimeout(()=>{setStaticCopy(); if(activeCourse)renderCoursePage(); else if(activeField)openField(activeField.id); else renderCatalog();},0));
  setStaticCopy(); renderCatalog();
})();
