'use strict';

const STORAGE_KEY = 'levelUpJourney_v1';
const XP_PER_TASK = 25;
const XP_PER_LEVEL = 100;

const skillCatalog = [
  {id:'programming',icon:'⌘',name:{ar:'البرمجة',en:'Programming'},tag:{ar:'اصنع أفكارك بالكود',en:'Build ideas with code'},desc:{ar:'تعلم التفكير البرمجي وبناء المواقع والتطبيقات.',en:'Learn to think in code and build websites and apps.'}},
  {id:'english',icon:'文',name:{ar:'اللغة الإنجليزية',en:'English'},tag:{ar:'لغة تفتح لك أبواباً',en:'A language of opportunity'},desc:{ar:'طوّر القراءة والمحادثة والمفردات خطوة بخطوة.',en:'Improve reading, speaking and vocabulary step by step.'}},
  {id:'design',icon:'✎',name:{ar:'التصميم',en:'Design'},tag:{ar:'حوّل الخيال إلى شكل',en:'Turn imagination into form'},desc:{ar:'اكتشف مبادئ التصميم والألوان وتجربة المستخدم.',en:'Explore design principles, color and user experience.'}},
  {id:'writing',icon:'✧',name:{ar:'الكتابة',en:'Writing'},tag:{ar:'عبّر عن أفكارك',en:'Express your ideas'},desc:{ar:'اكتب بوضوح وابنِ أسلوبك في التواصل وصناعة المحتوى.',en:'Write clearly and develop your communication style.'}},
  {id:'math',icon:'∑',name:{ar:'الرياضيات',en:'Mathematics'},tag:{ar:'فكّر بطريقة مختلفة',en:'Think in new ways'},desc:{ar:'قوّ مهارات حل المشكلات والمنطق والتحليل.',en:'Strengthen problem-solving, logic and analysis.'}},
  {id:'video',icon:'▶',name:{ar:'صناعة الفيديو',en:'Video Creation'},tag:{ar:'احكِ قصة بالصورة',en:'Tell stories through video'},desc:{ar:'تعلّم التصوير والمونتاج وبناء مقاطع جذابة.',en:'Learn filming, editing and creating engaging videos.'}}
];

const translations = {
  ar:{learn:'أكاديمية البرمجة',explore:'استكشف المجالات',workspace:'مساحة العمل',overview:'نظرة عامة',mySkills:'مهاراتي',tasks:'المهام',achievements:'الإنجازات',settings:'الإعدادات',smallSteps:'خطوات صغيرة، نتائج كبيرة.',tipText:'استمر اليوم، واشكر نفسك غدًا.',yourJourney:'رحلتك تبدأ من هنا',welcome:'أهلاً بعودتك،',welcomeSub:'كل إنجاز صغير يقرّبك من النسخة التي تطمح إليها.',addTask:'أضف مهمة',yourProgress:'تقدمك الحالي',currentLevel:'مستواك الحالي',level:'مستوى',rookie:'بداية رائعة. واصل التقدم!',rookieRank:'مبتدئ',earned:'مكتسبة',keepGoing:'أنت على الطريق الصحيح',totalXp:'إجمالي النقاط',yourHardWork:'ثمرة مجهودك',completedTasks:'مهام مكتملة',oneStep:'خطوة للأمام',activeSkills:'مهارات نشطة',buildYourself:'ابنِ مستقبلك',makeProgress:'اصنع تقدمك',todaysMissions:'مهامك القادمة',viewAll:'عرض الكل',noTasks:'لا توجد مهام بعد',noTasksSub:'أضف أول مهمة وابدأ رحلتك.',addFirstTask:'أضف أول مهمة',yourFocus:'تركيزك',skillJourney:'رحلة المهارات',exploreSkills:'استكشف المهارات',footerQuote:'اصنع نسختك القادمة، خطوة بخطوة.',levelUpYourself:'طوّر نفسك',skillsSub:'اختر مسارك، وابدأ ببناء مهارة جديدة.',chooseYourPath:'كل مهارة تبدأ بقرار.',choosePathSub:'أضف المهارات التي تريد تطويرها وتابع تقدمك فيها.',oneTaskAtTime:'مهمة تلو الأخرى',tasksTitle:'قائمة المهام',tasksSub:'حوّل أهدافك إلى خطوات واضحة وقابلة للإنجاز.',newTask:'مهمة جديدة',allTasks:'كل المهام',doneTasks:'مكتملة',remainingTasks:'متبقية',completionRate:'نسبة الإنجاز',all:'الكل',inProgress:'قيد التنفيذ',completed:'مكتملة',taskSpaceEmpty:'مساحتك جاهزة للإنجاز',taskSpaceSub:'أضف مهمة بسيطة، وستبدأ أولى نقاطك بالوصول.',milestones:'محطاتك المميزة',achievementsSub:'كل خطوة تستحق أن تحتفل بها.',unlocked:'إنجازات مفتوحة',hallOfFame:'قاعة الإنجازات',everyMilestone:'إنجازاتك تحكي قصتك.',achievementBannerSub:'استمر في التعلم، وستمتلئ هذه المساحة بانتصاراتك.',newMission:'مهمة جديدة',addYourMission:'أضف إنجازك القادم',taskName:'اسم المهمة',relatedSkill:'المهارة المرتبطة',taskReward:'ستحصل على 25 XP عند إكمال المهمة.',cancel:'إلغاء',createTask:'إنشاء المهمة',personalize:'خلّنا نتعرف عليك',namePrompt:'ما الاسم الذي تحب أن يظهر في رحلتك؟',letsGo:'لنبدأ الرحلة ←',welcomeToast:'أهلاً بك في LEVEL UP!',taskAdded:'تمت إضافة المهمة بنجاح.',taskDone:'رائع! حصلت على 25 XP.',taskUndone:'تمت إعادة المهمة إلى قائمتك.',skillAdded:'تمت إضافة المهارة إلى رحلتك.',skillRemoved:'تمت إزالة المهارة من رحلتك.',nameSaved:'تم تحديث اسمك.',resetConfirm:'هل تريد إعادة ضبط تقدمك بالكامل؟ لا يمكن التراجع عن ذلك.',resetDone:'تمت إعادة ضبط الرحلة.',noSkill:'بدون مهارة محددة',addSkill:'＋ أضف المهارة',removeSkill:'إزالة المهارة',active:'مضافة',chooseSkill:'اختر مهارة',tasksCount:'مهام',progress:'التقدم',xpToNext:'XP للمستوى التالي',maxLevel:'وصلت إلى مستوى مميز!',levelUp:'ارتقيت إلى مستوى جديد! ✨',taskEmpty:'لا توجد مهام في هذا القسم.',deleteTask:'حذف المهمة',taskDeleted:'تم حذف المهمة.',starterBadge:'البداية',taskBadge:'منجز',skillBadge:'مستكشف',xpBadge:'جامع النقاط',levelBadge:'متقدم',dedicationBadge:'مثابر',starterDesc:'أكمل أول مهمة لك.',taskDesc:'أكمل 5 مهام.',skillDesc:'أضف أول مهارة إلى رحلتك.',xpDesc:'اجمع 100 نقطة XP.',levelDesc:'وصل إلى المستوى 5.',dedicationDesc:'أكمل 10 مهام.',taskCountLabel:'مهمة',skillsCountLabel:'مهارات',footer:'اصنع نسختك القادمة، خطوة بخطوة.'},
  en:{learn:'Programming Academy',explore:'Explore fields',workspace:'WORKSPACE',overview:'Overview',mySkills:'My Skills',tasks:'Tasks',achievements:'Achievements',settings:'Settings',smallSteps:'Small steps, big results.',tipText:'Show up today. Thank yourself tomorrow.',yourJourney:'YOUR JOURNEY STARTS HERE',welcome:'Welcome back,',welcomeSub:'Every small win brings you closer to the person you want to become.',addTask:'Add task',yourProgress:'YOUR PROGRESS',currentLevel:'CURRENT LEVEL',level:'LEVEL',rookie:'A great start. Keep moving forward!',rookieRank:'Rookie',earned:'earned',keepGoing:'You are on the right track',totalXp:'Total XP',yourHardWork:'Your effort, counted',completedTasks:'Tasks completed',oneStep:'One step forward',activeSkills:'Active skills',buildYourself:'Build your future',makeProgress:'MAKE PROGRESS',todaysMissions:'Your next missions',viewAll:'View all',noTasks:'No tasks yet',noTasksSub:'Add your first task and begin your journey.',addFirstTask:'Add first task',yourFocus:'YOUR FOCUS',skillJourney:'Skill journey',exploreSkills:'Explore skills',footerQuote:'Build your next chapter, one step at a time.',levelUpYourself:'LEVEL UP YOURSELF',skillsSub:'Choose your path and start building a new skill.',chooseYourPath:'Every skill starts with a choice.',choosePathSub:'Add skills you want to develop and track your progress.',oneTaskAtTime:'ONE TASK AT A TIME',tasksTitle:'Task list',tasksSub:'Turn your goals into clear, achievable steps.',newTask:'New task',allTasks:'All tasks',doneTasks:'Completed',remainingTasks:'Remaining',completionRate:'Completion rate',all:'All',inProgress:'In progress',completed:'Completed',taskSpaceEmpty:'Your space is ready for progress',taskSpaceSub:'Add a small task and earn your first points.',milestones:'YOUR MILESTONES',achievementsSub:'Every step deserves a moment of celebration.',unlocked:'unlocked',hallOfFame:'HALL OF FAME',everyMilestone:'Your achievements tell your story.',achievementBannerSub:'Keep learning and fill this space with your wins.',newMission:'NEW MISSION',addYourMission:'Add your next achievement',taskName:'Task name',relatedSkill:'Related skill',taskReward:'Earn 25 XP when you complete this task.',cancel:'Cancel',createTask:'Create task',personalize:'Let’s get to know you',namePrompt:'What name should appear on your journey?',letsGo:'Let’s go ←',welcomeToast:'Welcome to LEVEL UP!',taskAdded:'Task added successfully.',taskDone:'Great work! You earned 25 XP.',taskUndone:'Task moved back to your list.',skillAdded:'Skill added to your journey.',skillRemoved:'Skill removed from your journey.',nameSaved:'Your name has been updated.',resetConfirm:'Reset all your progress? This cannot be undone.',resetDone:'Your journey has been reset.',noSkill:'No skill selected',addSkill:'＋ Add skill',removeSkill:'Remove skill',active:'Added',chooseSkill:'Choose a skill',tasksCount:'tasks',skillsCountLabel:'skills',progress:'Progress',xpToNext:'XP to next level',maxLevel:'You reached a remarkable level!',levelUp:'You reached a new level! ✨',taskEmpty:'No tasks in this section.',deleteTask:'Delete task',taskDeleted:'Task deleted.',starterBadge:'First Step',taskBadge:'Task Tamer',skillBadge:'Explorer',xpBadge:'Point Collector',levelBadge:'Rising Star',dedicationBadge:'Dedicated',starterDesc:'Complete your first task.',taskDesc:'Complete 5 tasks.',skillDesc:'Add your first skill.',xpDesc:'Earn 100 XP.',levelDesc:'Reach level 5.',dedicationDesc:'Complete 10 tasks.',taskCountLabel:'tasks',footer:'Build your next chapter, one step at a time.'}
};

const defaultState = () => ({name:'',xp:0,completedCount:0,skills:[],tasks:[],language:'ar'});
let state = loadState();
let currentView = 'dashboard';
let currentFilter = 'all';
let toastTimer;

function loadState(){
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? {...defaultState(),...JSON.parse(saved)} : defaultState(); }
  catch(error){ console.warn('Could not load saved progress:',error); return defaultState(); }
}
function saveState(){ try { localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); } catch(error){ showToast('تعذر حفظ التقدم على هذا المتصفح.'); console.error(error); } }
function t(key){ return (translations[state.language] && translations[state.language][key]) || translations.ar[key] || key; }
function skillName(id){ const skill=skillCatalog.find(item=>item.id===id); return skill ? skill.name[state.language] : t('noSkill'); }
function escapeHtml(value){ return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function levelInfo(){ const level=Math.floor(state.xp/XP_PER_LEVEL)+1; return {level,into:state.xp%XP_PER_LEVEL,remaining:XP_PER_LEVEL-(state.xp%XP_PER_LEVEL)}; }
function skillProgress(skillId){ const related=state.tasks.filter(task=>task.skillId===skillId); if(!related.length)return 0; return Math.round(related.filter(task=>task.done).length/related.length*100); }
function completedTasks(){return state.tasks.filter(task=>task.done).length;}
function achievements(){return [
  {id:'first',icon:'✦',title:t('starterBadge'),desc:t('starterDesc'),unlocked:completedTasks()>=1},
  {id:'five',icon:'✓',title:t('taskBadge'),desc:t('taskDesc'),unlocked:completedTasks()>=5},
  {id:'skill',icon:'◇',title:t('skillBadge'),desc:t('skillDesc'),unlocked:state.skills.length>=1},
  {id:'xp',icon:'✧',title:t('xpBadge'),desc:t('xpDesc'),unlocked:state.xp>=100},
  {id:'level',icon:'♛',title:t('levelBadge'),desc:t('levelDesc'),unlocked:levelInfo().level>=5},
  {id:'ten',icon:'♜',title:t('dedicationBadge'),desc:t('dedicationDesc'),unlocked:completedTasks()>=10}
];}
function setText(id,value){const el=document.getElementById(id);if(el)el.textContent=value;}
function applyLanguage(){
  const isEn=state.language==='en'; document.documentElement.lang=state.language; document.documentElement.dir=isEn?'ltr':'rtl'; document.body.classList.toggle('ltr',isEn);
  document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(translations[state.language][key])el.textContent=t(key);});
  document.getElementById('languageBtn').textContent=isEn?'AR':'EN';
  document.getElementById('taskTitle').placeholder=isEn?'e.g. Learn JavaScript basics':'مثلاً: تعلم أساسيات JavaScript';
  document.getElementById('playerNameInput').placeholder=isEn?'Your name':'اسمك';
  const today=new Intl.DateTimeFormat(isEn?'en-US':'ar-SA',{weekday:'long',day:'numeric',month:'long'}).format(new Date());setText('todayText',today);
  render();
}
function render(){
  const info=levelInfo(),done=completedTasks(),total=state.tasks.length,activeSkills=state.skills.length;
  const name=state.name|| (state.language==='en'?'Hero':'البطل');
  setText('welcomeName',name);setText('sidebarName',state.name|| (state.language==='en'?'New player':'لاعب جديد'));setText('avatarInitial',(state.name||'L').trim().charAt(0).toUpperCase());
  setText('sidebarLevel',`${t('level')} ${info.level} · ${info.level===1?t('rookieRank'):t('levelBadge')}`);
  setText('levelNumber',String(info.level).padStart(2,'0'));setText('emblemLevel',String(info.level).padStart(2,'0'));
  setText('xpCurrent',info.into);setText('xpRemaining',`${info.remaining} ${t('xpToNext')}`);document.getElementById('xpProgress').style.width=`${info.into}%`;
  setText('totalXpSmall',`${state.xp} TOTAL XP`);setText('rankLabel',info.level<5?'ROOKIE / I':info.level<10?'RISING / II':'ELITE / III');
  setText('statXp',`${state.xp} XP`);setText('statTasks',done);setText('statSkills',activeSkills);setText('skillCount',`${activeSkills} / ${skillCatalog.length}`);
  setText('skillsHeadingCount',`${activeSkills} ${t('skillsCountLabel')}`);
  setText('allTasksCount',total);setText('doneTasksCount',done);setText('remainingTasksCount',total-done);const rate=total?Math.round(done/total*100):0;setText('completionRate',`${rate}%`);document.getElementById('completionBar').style.width=`${rate}%`;
  setText('taskCountLabel',`${visibleTasks().length} ${t('taskCountLabel')}`);
  renderTaskList('dashboardTasks',state.tasks.filter(task=>!task.done).slice(0,4),true);
  document.getElementById('emptyDashboard').classList.toggle('hidden',state.tasks.some(task=>!task.done));
  renderTaskList('allTasksList',visibleTasks(),false);
  document.getElementById('emptyAllTasks').classList.toggle('hidden',visibleTasks().length!==0);
  renderDashboardSkills();renderSkillCatalog();renderAchievements();renderSkillSelect();
}
function visibleTasks(){return state.tasks.filter(task=>currentFilter==='all'||(currentFilter==='active'?!task.done:task.done));}
function renderTaskList(containerId,tasks,compact){
  const container=document.getElementById(containerId);if(!container)return;
  container.innerHTML=tasks.map(task=>`<div class="task-row ${task.done?'is-done':''}" data-task-row="${escapeHtml(task.id)}"><button class="task-check ${task.done?'done':''}" data-toggle-task="${escapeHtml(task.id)}" aria-label="${task.done?'Undo':'Complete'}">${task.done?'✓':''}</button><div class="task-copy"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(skillName(task.skillId))}</small></div><span class="task-reward">${task.done?'+25':'25'} XP</span>${compact?'':`<button class="icon-button delete-task" data-delete-task="${escapeHtml(task.id)}" title="${t('deleteTask')}" aria-label="${t('deleteTask')}">×</button>`}</div>`).join('');
}
function renderDashboardSkills(){
  const container=document.getElementById('dashboardSkills');
  if(!state.skills.length){container.innerHTML=`<div class="empty-state"><div class="empty-icon">◇</div><strong>${t('chooseYourPath')}</strong><p>${t('choosePathSub')}</p></div>`;return;}
  container.innerHTML=state.skills.slice(0,4).map(id=>{const item=skillCatalog.find(s=>s.id===id);const percent=skillProgress(id);return `<div class="skill-mini"><div class="skill-icon">${item.icon}</div><div class="skill-mini-copy"><strong>${item.name[state.language]}</strong><div class="mini-track"><i style="width:${percent}%"></i></div></div><span>${percent}%</span></div>`;}).join('');
}
function renderSkillCatalog(){
  const container=document.getElementById('skillCatalog');
  container.innerHTML=skillCatalog.map(item=>{const active=state.skills.includes(item.id);const percent=skillProgress(item.id);const count=state.tasks.filter(task=>task.skillId===item.id).length;return `<article class="skill-card"><div class="skill-card-top"><div class="skill-card-icon">${item.icon}</div><div><h3>${item.name[state.language]}</h3><p>${item.tag[state.language]}</p></div><span>${count} ${t('tasksCount')}</span></div><p class="skill-card-description">${item.desc[state.language]}</p><div class="skill-progress-label"><span>${t('progress')}</span><b>${percent}%</b></div><div class="skill-progress"><i style="width:${percent}%"></i></div><div class="skill-card-footer"><span class="skill-xp">✦ ${state.tasks.filter(task=>task.skillId===item.id&&task.done).length*XP_PER_TASK} XP</span><button class="skill-action ${active?'active':''}" data-toggle-skill="${item.id}">${active?t('removeSkill'):t('addSkill')}</button></div></article>`;}).join('');
}
function renderAchievements(){
  const items=achievements(),count=items.filter(item=>item.unlocked).length;setText('achievementCount',`${count} / ${items.length}`);
  document.getElementById('achievementGrid').innerHTML=items.map(item=>`<article class="achievement-card ${item.unlocked?'unlocked':''}"><span class="achievement-status">${item.unlocked?'✓ '+t('unlocked'):'🔒'}</span><div class="achievement-icon">${item.icon}</div><h3>${item.title}</h3><p>${item.desc}</p></article>`).join('');
}
function renderSkillSelect(){
  const select=document.getElementById('taskSkill');const old=select.value;
  select.innerHTML=`<option value="">${t('noSkill')}</option>`+skillCatalog.map(item=>`<option value="${item.id}">${item.name[state.language]}</option>`).join('');
  if(skillCatalog.some(item=>item.id===old))select.value=old;
}
function navigate(view){
  currentView=view;document.querySelectorAll('.view').forEach(el=>el.classList.toggle('active',el.id===`${view}View`));
  document.querySelectorAll('.nav-item[data-view]').forEach(el=>el.classList.toggle('active',el.dataset.view===view));
  const activeNav=document.querySelector(`.nav-item[data-view="${view}"] span:nth-child(2)`);setText('crumbTitle',activeNav?activeNav.textContent:t('overview'));
  document.getElementById('sidebar').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});
}
function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2500);}
function openTaskModal(){renderSkillSelect();document.getElementById('taskModal').classList.remove('hidden');setTimeout(()=>document.getElementById('taskTitle').focus(),50);}
function closeTaskModal(){document.getElementById('taskModal').classList.add('hidden');document.getElementById('taskForm').reset();}
function toggleTask(id){
  const task=state.tasks.find(item=>item.id===id);if(!task)return;const previousLevel=levelInfo().level;task.done=!task.done;
  if(task.done){state.xp+=XP_PER_TASK;showToast(t('taskDone'));}else{state.xp=Math.max(0,state.xp-XP_PER_TASK);showToast(t('taskUndone'));}
  state.completedCount=completedTasks();saveState();render();if(levelInfo().level>previousLevel)showToast(t('levelUp'));
}
function toggleSkill(id){
  if(state.skills.includes(id)){state.skills=state.skills.filter(item=>item!==id);showToast(t('skillRemoved'));}
  else{state.skills.push(id);showToast(t('skillAdded'));}
  saveState();render();
}

// Navigation and actions
document.querySelectorAll('.nav-item[data-view]').forEach(button=>button.addEventListener('click',()=>navigate(button.dataset.view)));
document.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>navigate(button.dataset.go)));
document.getElementById('addTaskTop').addEventListener('click',openTaskModal);
document.getElementById('addTaskPage').addEventListener('click',openTaskModal);
document.getElementById('emptyAddTask').addEventListener('click',openTaskModal);
document.getElementById('emptyAddTask2').addEventListener('click',openTaskModal);
document.getElementById('closeModal').addEventListener('click',closeTaskModal);
document.getElementById('cancelModal').addEventListener('click',closeTaskModal);
document.getElementById('taskModal').addEventListener('click',event=>{if(event.target.id==='taskModal')closeTaskModal();});
document.getElementById('taskForm').addEventListener('submit',event=>{
  event.preventDefault();const title=document.getElementById('taskTitle').value.trim();if(!title)return;
  state.tasks.unshift({id:`task_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,title,skillId:document.getElementById('taskSkill').value,done:false,createdAt:Date.now()});saveState();closeTaskModal();render();showToast(t('taskAdded'));
});
document.addEventListener('click',event=>{
  const taskButton=event.target.closest('[data-toggle-task]');if(taskButton){toggleTask(taskButton.dataset.toggleTask);return;}
  const skillButton=event.target.closest('[data-toggle-skill]');if(skillButton){toggleSkill(skillButton.dataset.toggleSkill);return;}
  const deleteButton=event.target.closest('[data-delete-task]');if(deleteButton){const id=deleteButton.dataset.deleteTask;const task=state.tasks.find(item=>item.id===id);if(task?.done)state.xp=Math.max(0,state.xp-XP_PER_TASK);state.tasks=state.tasks.filter(item=>item.id!==id);state.completedCount=completedTasks();saveState();render();showToast(t('taskDeleted'));}
});
document.getElementById('taskFilters').addEventListener('click',event=>{const button=event.target.closest('[data-filter]');if(!button)return;currentFilter=button.dataset.filter;document.querySelectorAll('.filter-tab').forEach(tab=>tab.classList.toggle('active',tab===button));render();});
document.getElementById('languageBtn').addEventListener('click',()=>{state.language=state.language==='ar'?'en':'ar';saveState();applyLanguage();});
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('settingsBtn').addEventListener('click',()=>{document.getElementById('playerNameInput').value=state.name;document.getElementById('nameModal').classList.remove('hidden');});
document.getElementById('nameForm').addEventListener('submit',event=>{event.preventDefault();const value=document.getElementById('playerNameInput').value.trim();if(!value)return;state.name=value;saveState();document.getElementById('nameModal').classList.add('hidden');render();showToast(t('nameSaved'));});
document.getElementById('resetBtn').addEventListener('click',()=>{if(!window.confirm(t('resetConfirm')))return;const language=state.language;state=defaultState();state.language=language;saveState();currentFilter='all';document.querySelectorAll('.filter-tab').forEach(tab=>tab.classList.toggle('active',tab.dataset.filter==='all'));render();navigate('dashboard');document.getElementById('nameModal').classList.remove('hidden');showToast(t('resetDone'));});

applyLanguage();
navigate('explore');
if(!state.name){document.getElementById('nameModal').classList.remove('hidden');}
