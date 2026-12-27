/* LEVEL UP COSMOS · Primary grades and semester selector */
(() => {
'use strict';
const p=(ar,en)=>[ar,en];
const labels={1:['أول ابتدائي','Grade 1'],2:['ثاني ابتدائي','Grade 2'],4:['رابع ابتدائي','Grade 4'],5:['خامس ابتدائي','Grade 5'],6:['سادس ابتدائي','Grade 6']};
const subjects={
1:['لغتي','الرياضيات','العلوم','الدراسات الإسلامية','اللغة الإنجليزية','المهارات الحياتية والأسرية','التربية الفنية','التربية البدنية'],
2:['لغتي','الرياضيات','العلوم','الدراسات الإسلامية','اللغة الإنجليزية','المهارات الحياتية والأسرية','التربية الفنية','التربية البدنية'],
4:['لغتي الجميلة','الرياضيات','العلوم','الدراسات الإسلامية','التجويد','الدراسات الاجتماعية','المهارات الرقمية','اللغة الإنجليزية','التربية الفنية','المهارات الحياتية والأسرية','التربية البدنية'],
5:['لغتي الجميلة','الرياضيات','العلوم','الدراسات الإسلامية','التجويد','تلاوة القرآن الكريم','الدراسات الاجتماعية','المهارات الرقمية','اللغة الإنجليزية','التربية الفنية','المهارات الحياتية والأسرية','التربية البدنية'],
6:['لغتي الجميلة','الرياضيات','العلوم','الدراسات الإسلامية','التجويد','تلاوة القرآن الكريم','الدراسات الاجتماعية','المهارات الرقمية','اللغة الإنجليزية','التربية الفنية','المهارات الحياتية والأسرية','التربية البدنية']
};
const catalogs={1:'https://wraq2.com/2026/10/saudi-grade1-books.html',2:'https://wraq2.com/2026/10/saudi-grade2-books.html',4:'https://wraq2.com/2026/10/saudi-grade4-books.html',5:'https://wraq2.com/2026/10/saudi-grade5-books.html',6:'https://wraq2.com/2026/10/saudi-grade6-books.html'};
const fields=window.LEVEL_UP_FIELDS||[];
const oldSix=fields.find(x=>x.id==='grade-six');
if(oldSix) fields.splice(fields.indexOf(oldSix),1);
function lesson(subject){
return {title:p('مقدمة في '+subject,'Introduction to '+subject),objective:p('التعرف على فكرة أساسية والاستعداد لدراسة المادة.','Recognize a core idea and prepare for the subject.'),explain:p('ابدأ بقراءة عنوان الدرس والصور والكلمات المهمة في كتابك. دوّن ما تعرفه، ثم اسأل عن النقاط التي تحتاج إلى توضيح. هذا محتوى تمهيدي وسيتم توسيعه وفق الكتاب المدرسي المعتمد.','Start with the title, pictures and key words in your textbook. Note what you know and ask about anything unclear. This is introductory content and will be expanded against the approved textbook.'),example:p('اختر عنواناً من الكتاب، ثم اذكر ما تتوقع أن تتعلمه.','Choose a textbook heading and say what you expect to learn.'),task:p('افتح الكتاب واكتب فكرة واحدة من عنوان أحد الدروس.','Open the textbook and write one idea suggested by a lesson title.'),question:p('ما أفضل بداية لدراسة درس جديد؟','What is a good first step when studying a new lesson?'),options:[p('قراءة العنوان وفهم الفكرة','Read the title and identify the idea'),p('تجاهل الشرح','Ignore the explanation'),p('اختيار إجابة عشوائية','Choose randomly')],answer:0,why:p('العنوان يساعدك على معرفة موضوع الدرس.','The title helps you identify the lesson topic.')};
}
[1,2,4,5,6].forEach(grade=>[1,2].forEach(term=>{
let courses;
if(grade===6&&term===1&&oldSix) courses=oldSix.courses;
else courses=subjects[grade].map((name,i)=>({id:'primary-g'+grade+'-t'+term+'-s'+i,title:p(name,name),subtitle:p('مادة دراسية · الفصل '+(term===1?'الأول':'الثاني')+' · محتوى تمهيدي','School subject · Semester '+term+' · Introductory content'),level:p(labels[grade][0]+' · الفصل '+(term===1?'الأول':'الثاني'),labels[grade][1]+' · Semester '+term),lessons:[lesson(name)]}));
fields.push({id:'primary-grade-'+grade+'-term-'+term,grade:String(grade),term:String(term),icon:'🎓',group:'academic',tone:grade===6?'violet':'blue',title:p(labels[grade][0]+' · الفصل '+(term===1?'الأول':'الثاني'),labels[grade][1]+' · Semester '+term),tag:p('المنهج السعودي · 1448هـ','Saudi curriculum · 1448 AH'),desc:p('اختر المادة لبدء التعلم. محتوى تمهيدي، مع قائمة لاستعراض الكتب وملفات PDF.','Choose a subject to begin. Introductory content with a catalogue of textbooks and PDF links.'),pdfCatalogUrl:term===1?catalogs[grade]:'https://ien.edu.sa/',courses});
}));
window.LEVEL_UP_FIELDS=fields;
window.LEVEL_UP_PRIMARY_FILTER={grade:'',term:'1'};
const gradeSelect=document.getElementById('primaryGradeSelect');
const termSelect=document.getElementById('primaryTermSelect');
const hint=document.getElementById('primaryPickerHint');
function apply(){
const grade=gradeSelect?.value||'',term=termSelect?.value||'1';
window.LEVEL_UP_PRIMARY_FILTER={grade,term};
if(hint) hint.textContent=grade?'تم اختيار '+labels[grade][0]+' · الفصل الدراسي '+(term==='1'?'الأول':'الثاني')+'. اختر المادة لعرض المحتوى.':'اختر الصف والفصل لعرض المواد الدراسية.';
const search=document.getElementById('universeSearch');if(search)search.value='';
document.querySelectorAll('#universeFilters button').forEach(b=>b.classList.toggle('active',b.dataset.universeFilter==='all'));
document.getElementById('universeCatalog')?.classList.remove('hidden');
document.getElementById('universeCategoryPage')?.classList.add('hidden');
document.getElementById('universeCoursePage')?.classList.add('hidden');
document.querySelector('.universe-toolbar')?.classList.remove('hidden');
document.querySelector('#universeFilters [data-universe-filter="all"]')?.click();
}
gradeSelect?.addEventListener('change',apply);
termSelect?.addEventListener('change',apply);
})();
