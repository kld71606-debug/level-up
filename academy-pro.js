'use strict';

/* LEVEL UP COSMIC ACADEMY — guided learning for 23 programming languages.
   Progress is local to this browser. Code examples are instructional; only selected
   languages can execute in the static browser lab. */
(() => {
  const root = document.getElementById('learnView');
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const KEY = 'levelUpAcademyPro_v1';
  const previous = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } })();
  const state = {
    language: previous.language || 'python',
    lesson: Number.isInteger(previous.lesson) ? previous.lesson : 0,
    completed: previous.completed && typeof previous.completed === 'object' ? previous.completed : {},
    practiced: previous.practiced && typeof previous.practiced === 'object' ? previous.practiced : {},
    passed: previous.passed && typeof previous.passed === 'object' ? previous.passed : {},
    projects: previous.projects && typeof previous.projects === 'object' ? previous.projects : {},
    notes: previous.notes && typeof previous.notes === 'object' ? previous.notes : {},
    solutions: previous.solutions && typeof previous.solutions === 'object' ? previous.solutions : {},
    reviewed: previous.reviewed && typeof previous.reviewed === 'object' ? previous.reviewed : {},
    filter: 'all', search: ''
  };
  const isEnglish = () => document.documentElement.lang === 'en';
  const tr = (ar, en) => isEnglish() ? en : ar;

  const courses = [
    {
      id:'python', name:'Python', icon:'🐍', group:'general', level:'مبتدئ', levelEn:'Beginner',
      summary:'لغة واضحة وسهلة القراءة، ممتازة لتعلّم التفكير البرمجي وبناء الأدوات وتحليل البيانات.',
      use:'الأتمتة، تحليل البيانات، الذكاء الاصطناعي، تطبيقات الويب والبرامج التعليمية.',
      runtime:'تُشغَّل غالباً بواسطة المفسّر Python. احفظ الملف بامتداد .py وشغّله من الطرفية بالأمر python file.py.',
      typing:'ديناميكية: لا تحتاج عادةً إلى كتابة نوع المتغير مسبقاً، لكن لكل قيمة نوع ويمكن فحصه.',
      distinct:'المسافات البادئة جزء من تركيب الكود. القوائم قابلة للتعديل، وtuple غير قابلة للتعديل، وdict تربط مفتاحاً بقيمة.',
      s:{output:'print("Hello, world!")',vars:'name = "Sara"\nage = 12\nscore = 95\nprint(name, age, score)',input:'name = input("What is your name? ")\nprint("Hello", name)',if:'score = 75\nif score >= 50:\n    print("Passed")\nelse:\n    print("Try again")',loop:'for number in range(1, 6):\n    print(number)',fn:'def add(a, b):\n    return a + b\n\nprint(add(4, 3))',data:'scores = [80, 95, 72]\nstudent = {"name": "Sara", "score": 95}\nprint(scores[0])\nprint(student["name"])',module:'import math\n\nprint(math.sqrt(81))',debug:'numbers = [2, 4, 6]\nassert sum(numbers) == 12\nprint("Test passed")',project:'tasks = []\ntasks.append("Learn variables")\ntasks.append("Practice loops")\nfor task in tasks:\n    print("-", task)'}
    },
    {
      id:'javascript', name:'JavaScript', icon:'🟨', group:'web', level:'مبتدئ', levelEn:'Beginner',
      summary:'لغة الويب الأساسية لإضافة التفاعل، وتعمل في المتصفح ويمكن استخدامها أيضاً في الخوادم.',
      use:'المواقع التفاعلية، تطبيقات الويب، الخوادم باستخدام Node.js، والألعاب البسيطة.',
      runtime:'في المتصفح افتح أدوات المطوّر Console. خارج المتصفح يمكن تشغيل ملفات JavaScript باستخدام Node.js.',
      typing:'ديناميكية. استخدم const للقيمة التي لن تعيد إسنادها وlet للمتغير الذي ستغيّر قيمته.',
      distinct:'الكائنات Objects تحفظ خصائص، والمصفوفات Arrays تحفظ عناصر مرتبة. JavaScript تستخدم event loop للتعامل مع المهام غير المتزامنة.',
      s:{output:'console.log("Hello, world!");',vars:'const name = "Sara";\nlet age = 12;\nlet score = 95;\nconsole.log(name, age, score);',input:'const name = prompt("What is your name?");\nconsole.log(`Hello, ${name}`);',if:'const score = 75;\nif (score >= 50) {\n  console.log("Passed");\n} else {\n  console.log("Try again");\n}',loop:'for (let number = 1; number <= 5; number++) {\n  console.log(number);\n}',fn:'function add(a, b) {\n  return a + b;\n}\nconsole.log(add(4, 3));',data:'const scores = [80, 95, 72];\nconst student = { name: "Sara", score: 95 };\nconsole.log(scores[0]);\nconsole.log(student.name);',module:'// math.js\nexport function add(a, b) { return a + b; }\n\n// app.js\nimport { add } from "./math.js";\nconsole.log(add(2, 3));',debug:'const total = [2, 4, 6].reduce((sum, n) => sum + n, 0);\nconsole.assert(total === 12, "Total should be 12");\nconsole.log("Test finished");',project:'const tasks = ["Learn variables", "Practice loops"];\ntasks.forEach((task, index) => {\n  console.log(`${index + 1}. ${task}`);\n});'}
    },
    {
      id:'java', name:'Java', icon:'☕', group:'general', level:'مبتدئ', levelEn:'Beginner',
      summary:'لغة قوية ذات أنواع ثابتة، وتعتمد على الأصناف وتعمل على Java Virtual Machine.',
      use:'تطبيقات المؤسسات، خدمات الخوادم، تطبيقات Android القديمة والأنظمة الكبيرة.',
      runtime:'تحتاج JDK. احفظ الملف باسم Main.java، ثم استخدم javac Main.java وبعدها java Main.',
      typing:'ثابتة: تعلن نوع المتغير مثل int أو String قبل استخدامه. هذا يساعد على اكتشاف أخطاء أنواع كثيرة مبكراً.',
      distinct:'كل تطبيق Java تقليدي يبدأ غالباً بدالة main داخل class. الكائنات والأصناف جزء مركزي من اللغة.',
      s:{output:'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, world!");\n  }\n}',vars:'public class Main {\n  public static void main(String[] args) {\n    String name = "Sara";\n    int age = 12;\n    double score = 95.5;\n    System.out.println(name + " " + age + " " + score);\n  }\n}',input:'import java.util.Scanner;\npublic class Main {\n  public static void main(String[] args) {\n    Scanner in = new Scanner(System.in);\n    System.out.print("Name: ");\n    String name = in.nextLine();\n    System.out.println("Hello " + name);\n  }\n}',if:'int score = 75;\nif (score >= 50) {\n  System.out.println("Passed");\n} else {\n  System.out.println("Try again");\n}',loop:'for (int number = 1; number <= 5; number++) {\n  System.out.println(number);\n}',fn:'static int add(int a, int b) {\n  return a + b;\n}\n// داخل main: System.out.println(add(4, 3));',data:'int[] scores = {80, 95, 72};\nSystem.out.println(scores[0]);\n// استخدم List عند الحاجة إلى مجموعة قابلة للتوسع.',module:'// قسم المشروع إلى packages وclasses.\npackage school;\n\npublic class Student {\n  private String name;\n  public Student(String name) { this.name = name; }\n}',debug:'int total = 2 + 4 + 6;\nif (total != 12) throw new AssertionError("Wrong total");\nSystem.out.println("Test passed");',project:'// ابدأ بصنف Task يحوي title وdone،\n// ثم صنف TaskList لإضافة المهام وعرضها.'}
    },
    {
      id:'c', name:'C', icon:'🔧', group:'systems', level:'متوسط', levelEn:'Intermediate',
      summary:'لغة أساسية قريبة من طريقة عمل الحاسوب، وتعلّمك الذاكرة والأنواع والتحكم بدقة.',
      use:'أنظمة التشغيل، البرامج المضمنة، المكتبات، الأدوات عالية الأداء.',
      runtime:'تحتاج مترجم C مثل GCC أو Clang. مثال: gcc main.c -o main ثم ./main.',
      typing:'ثابتة. يجب تحديد نوع البيانات، وتتعامل يدوياً مع المؤشرات والذاكرة في حالات كثيرة.',
      distinct:'المصفوفات والمؤشرات والسلاسل النصية وإنهاء النص بمحرف \\0 مفاهيم محورية في C.',
      s:{output:'#include <stdio.h>\nint main(void) {\n  printf("Hello, world!\\n");\n  return 0;\n}',vars:'#include <stdio.h>\nint main(void) {\n  char name[] = "Sara";\n  int age = 12;\n  double score = 95.5;\n  printf("%s %d %.1f\\n", name, age, score);\n  return 0;\n}',input:'#include <stdio.h>\nint main(void) {\n  int age;\n  printf("Age: ");\n  scanf("%d", &age);\n  printf("You are %d\\n", age);\n  return 0;\n}',if:'int score = 75;\nif (score >= 50) {\n  printf("Passed\\n");\n} else {\n  printf("Try again\\n");\n}',loop:'for (int number = 1; number <= 5; number++) {\n  printf("%d\\n", number);\n}',fn:'int add(int a, int b) {\n  return a + b;\n}\n// داخل main: printf("%d\\n", add(4, 3));',data:'int scores[] = {80, 95, 72};\nint count = sizeof(scores) / sizeof(scores[0]);\nprintf("First: %d, count: %d\\n", scores[0], count);',module:'// ضع التصريحات في header.h\n// والتنفيذ في source.c ثم اربط الملفين عند البناء.\n#include "school.h"',debug:'int total = 2 + 4 + 6;\nif (total != 12) {\n  fprintf(stderr, "Test failed\\n");\n  return 1;\n}',project:'// أنشئ struct Task يحتوي نص المهمة وحالتها،\n// واستخدم مصفوفة ودوالاً لإضافة المهام وعرضها.'}
    },
    {
      id:'cpp', name:'C++', icon:'➕', group:'systems', level:'متوسط', levelEn:'Intermediate',
      summary:'لغة متعددة الاستخدامات تجمع الأداء مع البرمجة الكائنية والمكتبات القياسية الغنية.',
      use:'الألعاب والمحركات، البرامج عالية الأداء، الأنظمة والتطبيقات المكتبية.',
      runtime:'تحتاج مترجم C++ مثل g++. مثال: g++ main.cpp -std=c++20 -o app ثم ./app.',
      typing:'ثابتة، وتوفر أدوات مثل auto والقوالب Templates. إدارة الذاكرة ممكنة يدوياً أو عبر smart pointers.',
      distinct:'تعلّم std::string وstd::vector وreferences وclasses قبل الدخول في المؤشرات المتقدمة.',
      s:{output:'#include <iostream>\nint main() {\n  std::cout << "Hello, world!\\n";\n}',vars:'#include <iostream>\n#include <string>\nint main() {\n  std::string name = "Sara";\n  int age = 12;\n  double score = 95.5;\n  std::cout << name << " " << age << " " << score;\n}',input:'#include <iostream>\n#include <string>\nint main() {\n  std::string name;\n  std::cout << "Name: ";\n  std::getline(std::cin, name);\n  std::cout << "Hello " << name;\n}',if:'int score = 75;\nif (score >= 50) {\n  std::cout << "Passed\\n";\n} else {\n  std::cout << "Try again\\n";\n}',loop:'for (int number = 1; number <= 5; ++number) {\n  std::cout << number << "\\n";\n}',fn:'int add(int a, int b) { return a + b; }\n// داخل main: std::cout << add(4, 3);',data:'#include <vector>\nstd::vector<int> scores = {80, 95, 72};\nstd::cout << scores.at(0);',module:'// قسّم المشروع إلى ملفات .h و.cpp،\n// واستخدم namespace لتجميع الأسماء ذات الصلة.',debug:'int total = 2 + 4 + 6;\nif (total != 12) throw std::runtime_error("Test failed");',project:'// أنشئ class Task وvector<Task>،\n// ثم أضف دوال addTask وlistTasks وcompleteTask.'}
    },
    {
      id:'csharp', name:'C#', icon:'🟪', group:'general', level:'مبتدئ', levelEn:'Beginner',
      summary:'لغة حديثة من Microsoft تعمل على .NET وتدعم تطبيقات الويب والألعاب وسطح المكتب.',
      use:'Unity، تطبيقات .NET، خدمات الويب، وأدوات Windows.',
      runtime:'ثبّت .NET SDK. أنشئ مشروعاً بـ dotnet new console ثم شغّله بـ dotnet run.',
      typing:'ثابتة مع استنتاج نوع محلي باستخدام var. الأنواع والمراجع وnullable من أساسيات اللغة.',
      distinct:'تعتمد على classes وrecords وinterfaces وLINQ. في Unity تستخدم C# لكتابة سلوك كائنات اللعبة.',
      s:{output:'Console.WriteLine("Hello, world!");',vars:'string name = "Sara";\nint age = 12;\ndouble score = 95.5;\nConsole.WriteLine($"{name} {age} {score}");',input:'Console.Write("Name: ");\nstring? name = Console.ReadLine();\nConsole.WriteLine($"Hello {name}");',if:'int score = 75;\nif (score >= 50) {\n  Console.WriteLine("Passed");\n} else {\n  Console.WriteLine("Try again");\n}',loop:'for (int number = 1; number <= 5; number++) {\n  Console.WriteLine(number);\n}',fn:'static int Add(int a, int b) {\n  return a + b;\n}\nConsole.WriteLine(Add(4, 3));',data:'int[] scores = { 80, 95, 72 };\nvar highScores = scores.Where(score => score >= 90);',module:'// ضع الأنواع في namespaces،\n// وافصل مسؤوليات التطبيق إلى classes وservices.',debug:'int total = new[] { 2, 4, 6 }.Sum();\nSystem.Diagnostics.Debug.Assert(total == 12);',project:'// أنشئ class Task مع Title وIsDone،\n// ثم اكتب TaskService لإدارة قائمة المهام.'}
    },
    {
      id:'go', name:'Go', icon:'🐹', group:'systems', level:'متوسط', levelEn:'Intermediate',
      summary:'لغة بسيطة من Google تركز على سرعة البناء والتزامن وسهولة نشر البرامج.',
      use:'خدمات الشبكات، أدوات المطورين، الخدمات السحابية والبرامج الخلفية.',
      runtime:'ثبّت Go. أنشئ main.go ثم نفّذ go run main.go. أنشئ وحدة بمساعدة go mod init.',
      typing:'ثابتة مع استنتاج النوع في التصريح المختصر باستخدام :=.',
      distinct:'تعتمد على packages وstructs وinterfaces، وتستخدم goroutines وchannels للتزامن.',
      s:{output:'package main\nimport "fmt"\nfunc main() {\n  fmt.Println("Hello, world!")\n}',vars:'package main\nimport "fmt"\nfunc main() {\n  name := "Sara"\n  age := 12\n  score := 95.5\n  fmt.Println(name, age, score)\n}',input:'package main\nimport "fmt"\nfunc main() {\n  var name string\n  fmt.Print("Name: ")\n  fmt.Scanln(&name)\n  fmt.Println("Hello", name)\n}',if:'score := 75\nif score >= 50 {\n  fmt.Println("Passed")\n} else {\n  fmt.Println("Try again")\n}',loop:'for number := 1; number <= 5; number++ {\n  fmt.Println(number)\n}',fn:'func add(a int, b int) int {\n  return a + b\n}\n// fmt.Println(add(4, 3))',data:'scores := []int{80, 95, 72}\nstudent := map[string]int{"score": 95}\nfmt.Println(scores[0], student["score"])',module:'// أنشئ package مستقلة ثم استوردها\n// باستخدام مسار الوحدة في ملفات Go.',debug:'total := 2 + 4 + 6\nif total != 12 {\n  panic("test failed")\n}',project:'// أنشئ struct Task وslice من المهام،\n// ثم اكتب دوالاً للإضافة والإكمال والطباعة.'}
    },
    {
      id:'rust', name:'Rust', icon:'🦀', group:'systems', level:'متقدم', levelEn:'Advanced',
      summary:'لغة أنظمة تجمع الأداء مع ضمانات أمان الذاكرة عبر الملكية والاستعارة.',
      use:'أدوات الأنظمة، خدمات سريعة، WebAssembly وبرامج تحتاج موثوقية عالية.',
      runtime:'ثبّت Rust عبر rustup. أنشئ مشروعاً بـ cargo new app ثم شغّله بـ cargo run.',
      typing:'ثابتة وقوية. المترجم يستنتج أنواعاً كثيرة، ونظام الملكية يتحقق من قواعد الذاكرة وقت الترجمة.',
      distinct:'افهم ownership ثم borrowing وreferences وResult/Option. لا تتجاوز رسائل المترجم؛ هي جزء مهم من التعلم.',
      s:{output:'fn main() {\n    println!("Hello, world!");\n}',vars:'fn main() {\n    let name = "Sara";\n    let age: u8 = 12;\n    let score: f64 = 95.5;\n    println!("{name} {age} {score}");\n}',input:'use std::io;\nfn main() {\n    let mut name = String::new();\n    println!("Name:");\n    io::stdin().read_line(&mut name).expect("read failed");\n    println!("Hello {}", name.trim());\n}',if:'fn main() {\n    let score = 75;\n    if score >= 50 { println!("Passed"); }\n    else { println!("Try again"); }\n}',loop:'fn main() {\n    for number in 1..=5 { println!("{number}"); }\n}',fn:'fn add(a: i32, b: i32) -> i32 { a + b }\nfn main() { println!("{}", add(4, 3)); }',data:'fn main() {\n    let scores = vec![80, 95, 72];\n    println!("{}", scores[0]);\n}',module:'// نظّم الكود في modules باستخدام mod،\n// واستورد العناصر المطلوبة باستخدام use.',debug:'fn main() {\n    let total = 2 + 4 + 6;\n    assert_eq!(total, 12);\n}',project:'// أنشئ struct Task، واستخدم Vec<Task>،\n// ثم طبّق ownership بوعي عند نقل القيم أو استعارتها.'}
    },
    {
      id:'swift', name:'Swift', icon:'🍃', group:'mobile', level:'متوسط', levelEn:'Intermediate',
      summary:'لغة Apple الحديثة مع أنواع آمنة وصياغة واضحة لتطبيقات أجهزتها.',
      use:'تطبيقات iPhone وiPad وMac وApple Watch، باستخدام SwiftUI أو UIKit.',
      runtime:'على Mac استخدم Xcode أو Swift toolchain. ملفات Swift يمكن تشغيلها بأمر swift main.swift.',
      typing:'ثابتة مع استنتاج النوع. استخدم let للقيمة الثابتة وvar للقيمة القابلة للتغيير.',
      distinct:'Optionals تمثل احتمال غياب القيمة، وstruct شائع لبناء أنواع البيانات، وenum قوي التعبير.',
      s:{output:'print("Hello, world!")',vars:'let name = "Sara"\nvar age = 12\nlet score: Double = 95.5\nprint(name, age, score)',input:'print("Name:")\nif let name = readLine() {\n    print("Hello, \\(name)")\n}',if:'let score = 75\nif score >= 50 {\n    print("Passed")\n} else {\n    print("Try again")\n}',loop:'for number in 1...5 {\n    print(number)\n}',fn:'func add(_ a: Int, _ b: Int) -> Int {\n    return a + b\n}\nprint(add(4, 3))',data:'let scores = [80, 95, 72]\nlet student = ["name": "Sara", "score": "95"]\nprint(scores[0])',module:'// قسّم التطبيق إلى modules وfiles،\n// واجعل الأنواع والمسؤوليات واضحة.',debug:'let total = [2, 4, 6].reduce(0, +)\nassert(total == 12)',project:'// أنشئ struct Task وenum TaskStatus،\n// ثم اعرض قائمة مهام بواجهة SwiftUI.'}
    },
    {
      id:'kotlin', name:'Kotlin', icon:'🟣', group:'mobile', level:'متوسط', levelEn:'Intermediate',
      summary:'لغة حديثة موجزة تعمل على JVM وتدعم Android والأنظمة متعددة المنصات.',
      use:'تطبيقات Android، الخوادم، وأدوات Kotlin Multiplatform.',
      runtime:'ثبّت IntelliJ IDEA أو Android Studio. يمكن تشغيل مشروع Kotlin من Gradle أو Kotlin command line.',
      typing:'ثابتة مع استنتاج النوع. val للقراءة فقط وvar للقيمة القابلة للتغيير، والأنواع nullable واضحة.',
      distinct:'تعلم null safety وdata classes وwhen وcoroutines. لا تتعامل مع null كأنه قيمة عادية.',
      s:{output:'fun main() {\n    println("Hello, world!")\n}',vars:'fun main() {\n    val name = "Sara"\n    var age = 12\n    val score = 95.5\n    println("$name $age $score")\n}',input:'fun main() {\n    print("Name: ")\n    val name = readLine() ?: "Guest"\n    println("Hello $name")\n}',if:'val score = 75\nif (score >= 50) {\n    println("Passed")\n} else {\n    println("Try again")\n}',loop:'for (number in 1..5) {\n    println(number)\n}',fn:'fun add(a: Int, b: Int): Int = a + b\nfun main() { println(add(4, 3)) }',data:'val scores = listOf(80, 95, 72)\ndata class Student(val name: String, val score: Int)\nprintln(scores[0])',module:'// نظّم المشروع في packages،\n// واستخدم Gradle لإدارة البناء والاعتماديات.',debug:'val total = listOf(2, 4, 6).sum()\ncheck(total == 12)',project:'// أنشئ data class Task ثم شاشة Android\n// تعرض المهام وتسمح بإضافة مهمة وتغيير حالتها.'}
    },
    {
      id:'php', name:'PHP', icon:'🐘', group:'web', level:'مبتدئ', levelEn:'Beginner',
      summary:'لغة تعمل غالباً على الخادم وتولّد صفحات الويب وتتعامل مع قواعد البيانات.',
      use:'مواقع الويب، أنظمة إدارة المحتوى، واجهات الخادم وWordPress.',
      runtime:'ثبّت PHP. شغّل ملفاً عبر php index.php أو استخدم خادم التطوير php -S localhost:8000.',
      typing:'ديناميكية مع إمكان التصريح بأنواع المعاملات والنتائج والخصائص.',
      distinct:'تبدأ المتغيرات بعلامة $. تعلّم arrays وassociative arrays وPDO والاستعلامات المحضّرة لحماية قواعد البيانات.',
      s:{output:'<?php\necho "Hello, world!";\n?>',vars:'<?php\n$name = "Sara";\n$age = 12;\n$score = 95.5;\necho "$name $age $score";\n?>',input:'<?php\n$name = trim(readline("Name: "));\necho "Hello $name";\n?>',if:'<?php\n$score = 75;\nif ($score >= 50) {\n  echo "Passed";\n} else {\n  echo "Try again";\n}\n?>',loop:'<?php\nfor ($number = 1; $number <= 5; $number++) {\n  echo $number . "\\n";\n}\n?>',fn:'<?php\nfunction add(int $a, int $b): int {\n  return $a + $b;\n}\necho add(4, 3);\n?>',data:'<?php\n$scores = [80, 95, 72];\n$student = ["name" => "Sara", "score" => 95];\necho $scores[0] . $student["name"];\n?>',module:'// نظّم الدوال والأصناف في ملفات،\n// واستخدم Composer وNamespaces للمشاريع.',debug:'<?php\n$total = array_sum([2, 4, 6]);\nassert($total === 12);\necho "Test passed";\n?>',project:'<?php\n$tasks = ["Learn variables", "Practice loops"];\nforeach ($tasks as $task) { echo "- $task\\n"; }\n?>'}
    },
    {
      id:'ruby', name:'Ruby', icon:'💎', group:'general', level:'مبتدئ', levelEn:'Beginner',
      summary:'لغة ذات صياغة مقروءة تركز على إنتاجية المبرمج وتستخدم في الويب والأتمتة.',
      use:'تطوير الويب باستخدام Rails، أدوات الأتمتة، والبرامج النصية.',
      runtime:'ثبّت Ruby، احفظ الملف main.rb، ثم شغّله بالأمر ruby main.rb.',
      typing:'ديناميكية وكائنية؛ كل قيمة في Ruby كائن، وتُستخدم symbols كثيراً كمفاتيح.',
      distinct:'الكتل blocks وEnumerable وHash وArray من أهم أدوات اللغة. Ruby تعتمد على أسلوب readable code.',
      s:{output:'puts "Hello, world!"',vars:'name = "Sara"\nage = 12\nscore = 95.5\nputs "#{name} #{age} #{score}"',input:'print "Name: "\nname = gets.chomp\nputs "Hello #{name}"',if:'score = 75\nif score >= 50\n  puts "Passed"\nelse\n  puts "Try again"\nend',loop:'(1..5).each do |number|\n  puts number\nend',fn:'def add(a, b)\n  a + b\nend\nputs add(4, 3)',data:'scores = [80, 95, 72]\nstudent = { name: "Sara", score: 95 }\nputs scores[0]\nputs student[:name]',module:'module School\n  class Student\n  end\nend\n# استخدم require لتحميل الملفات.',debug:'total = [2, 4, 6].sum\nraise "Wrong total" unless total == 12\nputs "Test passed"',project:'tasks = ["Learn variables", "Practice loops"]\ntasks.each_with_index do |task, index|\n  puts "#{index + 1}. #{task}"\nend'}
    },
    {
      id:'typescript', name:'TypeScript', icon:'🔷', group:'web', level:'متوسط', levelEn:'Intermediate',
      summary:'امتداد لـ JavaScript يضيف نظام أنواع يساعد على بناء مشاريع كبيرة أكثر وضوحاً.',
      use:'تطبيقات الويب الكبيرة، الواجهات الأمامية والخوادم باستخدام Node.js.',
      runtime:'يحتاج إلى تحويل TypeScript إلى JavaScript باستخدام TypeScript compiler أو أداة بناء مثل Vite.',
      typing:'ثابتة وقت التطوير مع استنتاج الأنواع، لكنها لا تضيف فحصاً تلقائياً لكل بيانات وقت التشغيل.',
      distinct:'تعلّم type وinterface وunion وgenerics. الأنواع تختفي بعد التحويل إلى JavaScript.',
      s:{output:'const message: string = "Hello, world!";\nconsole.log(message);',vars:'const name: string = "Sara";\nlet age: number = 12;\nconst score: number = 95.5;\nconsole.log(name, age, score);',input:'const name = window.prompt("What is your name?") ?? "Guest";\nconsole.log(`Hello ${name}`);',if:'const score: number = 75;\nif (score >= 50) {\n  console.log("Passed");\n} else {\n  console.log("Try again");\n}',loop:'for (let number = 1; number <= 5; number++) {\n  console.log(number);\n}',fn:'function add(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(add(4, 3));',data:'type Student = { name: string; score: number };\nconst scores: number[] = [80, 95, 72];\nconst student: Student = { name: "Sara", score: 95 };',module:'// استخدم export وimport لتنظيم الأنواع والدوال\nexport interface Task { title: string; done: boolean; }',debug:'const total = [2, 4, 6].reduce((sum, n) => sum + n, 0);\nif (total !== 12) throw new Error("Test failed");',project:'type Task = { title: string; done: boolean };\nconst tasks: Task[] = [{ title: "Learn types", done: false }];\nconsole.log(tasks);'}
    },
    {
      id:'sql', name:'SQL', icon:'🗄️', group:'data', level:'مبتدئ', levelEn:'Beginner',
      summary:'لغة استعلامات للتعامل مع البيانات المنظمة داخل قواعد البيانات العلائقية.',
      use:'تخزين بيانات التطبيقات، التقارير، التحليل، وإدارة قواعد البيانات.',
      runtime:'تدرّب باستخدام SQLite أو PostgreSQL. تختلف بعض الأوامر بين أنظمة قواعد البيانات؛ سنشير إلى ذلك عند الحاجة.',
      typing:'ليست لغة عامة لتطبيقات المستخدم؛ هي لغة استعلام وتصريح للتعامل مع الجداول والعلاقات.',
      distinct:'فكّر في البيانات كجداول: صفوف وأعمدة ومفاتيح. تعلّم SELECT ثم WHERE ثم JOIN والتجميع قبل التعديلات.',
      s:{output:'SELECT \'Hello, world!\' AS message;',vars:'-- القيم والأسماء تظهر داخل الاستعلامات\nSELECT \'Sara\' AS name, 12 AS age, 95.5 AS score;',input:'-- المعامل ? قيمة يمررها التطبيق بأمان\nSELECT name, score\nFROM students\nWHERE score >= ?;',if:'SELECT name,\n  CASE WHEN score >= 50 THEN \'Passed\'\n       ELSE \'Try again\' END AS result\nFROM students;',loop:'-- SQL غالباً تعالج مجموعة صفوف دفعة واحدة\nSELECT name, score\nFROM students\nORDER BY score DESC;',fn:'-- دوال التجميع المدمجة\nSELECT COUNT(*) AS student_count, AVG(score) AS average_score\nFROM students;',data:'CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  score REAL\n);\nSELECT * FROM students;',module:'-- قسّم منطق قاعدة البيانات إلى views\nCREATE VIEW passing_students AS\nSELECT name, score FROM students WHERE score >= 50;',debug:'-- ابدأ باستعلام SELECT للتحقق من الصفوف\nSELECT COUNT(*) FROM students;\n-- راجع عدد الصفوف قبل UPDATE أو DELETE.',project:'-- مشروع: قاعدة بيانات مكتبة\n-- أنشئ books وmembers وloans، ثم اكتب استعلامات للبحث والتقارير.'}
    },
    {
      id:'r', name:'R', icon:'📊', group:'data', level:'متوسط', levelEn:'Intermediate',
      summary:'لغة وبيئة لتحليل البيانات والإحصاء والرسوم البيانية.',
      use:'الإحصاء، البحث العلمي، تحليل البيانات، والتصورات البيانية.',
      runtime:'ثبّت R وRStudio. شغّل الأوامر في Console أو احفظها في ملف .R.',
      typing:'ديناميكية. المتجهات هي وحدة أساسية، وتطبَّق عمليات كثيرة عليها دفعة واحدة.',
      distinct:'تعلّم vectors وdata frames وfactors وNA، ثم حزم tidyverse عند التوسع في تحليل البيانات.',
      s:{output:'print("Hello, world!")',vars:'name <- "Sara"\nage <- 12\nscore <- 95.5\nprint(c(name, age, score))',input:'name <- readline("Name: ")\ncat("Hello", name, "\\n")',if:'score <- 75\nif (score >= 50) {\n  print("Passed")\n} else {\n  print("Try again")\n}',loop:'for (number in 1:5) {\n  print(number)\n}',fn:'add <- function(a, b) {\n  return(a + b)\n}\nprint(add(4, 3))',data:'scores <- c(80, 95, 72)\nstudents <- data.frame(name = c("Sara", "Ali"), score = c(95, 82))\nprint(mean(scores))',module:'# ثبّت الحزم بـ install.packages()\n# ثم حمّلها بـ library()\nlibrary(stats)',debug:'scores <- c(2, 4, 6)\nstopifnot(sum(scores) == 12)\nmessage("Test passed")',project:'scores <- data.frame(name=c("Sara","Ali","Noor"), score=c(95,82,91))\nprint(summary(scores))\nbarplot(scores$score, names.arg=scores$name)'}
    },
    {
      id:'matlab', name:'MATLAB', icon:'📐', group:'data', level:'متوسط', levelEn:'Intermediate',
      summary:'بيئة ولغة للحسابات العددية والمصفوفات والمحاكاة والرسوم العلمية.',
      use:'الهندسة، الرياضيات التطبيقية، معالجة الإشارات، والمحاكاة.',
      runtime:'تحتاج MATLAB أو GNU Octave لبعض الأكواد المتوافقة. احفظ السكربت بامتداد .m.',
      typing:'ديناميكية، لكن شكل المصفوفة وحجمها مهمان جداً في العمليات العددية.',
      distinct:'المصفوفات أساسية؛ الفهرسة تبدأ من 1، وتعلّم الفرق بين * و.* وبين عمليات المصفوفات وعنصر-بعنصر.',
      s:{output:'disp("Hello, world!")',vars:'name = "Sara";\nage = 12;\nscore = 95.5;\ndisp([age, score])',input:'name = input("Name: ", "s");\nfprintf("Hello %s\\n", name);',if:'score = 75;\nif score >= 50\n    disp("Passed")\nelse\n    disp("Try again")\nend',loop:'for number = 1:5\n    disp(number)\nend',fn:'function result = addNumbers(a, b)\n    result = a + b;\nend\n% استدعها من نافذة الأوامر: addNumbers(4, 3)',data:'scores = [80 95 72];\nfirstScore = scores(1);\nstudents = table(["Sara"; "Ali"], [95; 82], ...\n    "VariableNames", {"Name", "Score"});',module:'% نظّم العمل في scripts وfunctions،\n% واستخدم folders لإدارة الملفات والدوال.',debug:'scores = [2 4 6];\nassert(sum(scores) == 12, "Wrong total");\ndisp("Test passed")',project:'% مشروع: حلّل بيانات درجات\nscores = [80 95 72 88 91];\nfprintf("Average: %.2f\\n", mean(scores));\nhistogram(scores)'}
    },
    {
      id:'dart', name:'Dart', icon:'🎯', group:'mobile', level:'متوسط', levelEn:'Intermediate',
      summary:'لغة حديثة من Google تشغّل تطبيقات Flutter على عدة منصات.',
      use:'تطبيقات Android وiOS والويب وسطح المكتب باستخدام Flutter.',
      runtime:'ثبّت Dart SDK أو Flutter SDK. أنشئ مشروعاً بـ flutter create ثم استخدم flutter run.',
      typing:'ثابتة مع استنتاج النوع. null safety جزء أساسي من تصميم اللغة.',
      distinct:'تعلم Future وasync/await وList وMap ثم Widgets وState عند الانتقال إلى Flutter.',
      s:{output:'void main() {\n  print("Hello, world!");\n}',vars:'void main() {\n  String name = "Sara";\n  int age = 12;\n  double score = 95.5;\n  print("$name $age $score");\n}',input:'import "dart:io";\nvoid main() {\n  stdout.write("Name: ");\n  final name = stdin.readLineSync() ?? "Guest";\n  print("Hello $name");\n}',if:'void main() {\n  int score = 75;\n  if (score >= 50) {\n    print("Passed");\n  } else {\n    print("Try again");\n  }\n}',loop:'void main() {\n  for (int number = 1; number <= 5; number++) {\n    print(number);\n  }\n}',fn:'int add(int a, int b) => a + b;\nvoid main() { print(add(4, 3)); }',data:'final scores = <int>[80, 95, 72];\nfinal student = <String, int>{"score": 95};\nprint(scores[0]);',module:'// نظّم الملفات في lib/،\n// واستوردها باستخدام import.',debug:'final total = [2, 4, 6].reduce((a, b) => a + b);\nassert(total == 12);',project:'// مشروع Flutter: تطبيق مهام\n// أنشئ Task model وListView وزر إضافة وتحديث حالة المهمة.'}
    },
    {
      id:'scala', name:'Scala', icon:'🔴', group:'general', level:'متقدم', levelEn:'Advanced',
      summary:'لغة تجمع البرمجة الكائنية والوظيفية وتعمل غالباً على JVM.',
      use:'معالجة البيانات، الأنظمة الخلفية، Apache Spark والبرمجيات المتزامنة.',
      runtime:'استخدم Scala CLI أو sbt. يمكن إنشاء مشروع وإدارته باستخدام sbt ثم تشغيله بـ sbt run.',
      typing:'ثابتة مع استنتاج قوي للأنواع. تدعم immutable collections وتشجع على تقليل الحالة المتغيرة.',
      distinct:'تعلم val وcase class وOption وmatch وmap/filter ثم أساسيات البرمجة الوظيفية.',
      s:{output:'@main def hello(): Unit =\n  println("Hello, world!")',vars:'@main def main(): Unit = {\n  val name = "Sara"\n  val age = 12\n  val score = 95.5\n  println(s"$name $age $score")\n}',input:'@main def main(): Unit = {\n  print("Name: ")\n  val name = scala.io.StdIn.readLine()\n  println(s"Hello $name")\n}',if:'val score = 75\nval result = if score >= 50 then "Passed" else "Try again"\nprintln(result)',loop:'for number <- 1 to 5 do\n  println(number)',fn:'def add(a: Int, b: Int): Int = a + b\nprintln(add(4, 3))',data:'case class Student(name: String, score: Int)\nval scores = List(80, 95, 72)\nval students = List(Student("Sara", 95))',module:'// قسّم المشروع إلى packages وobjects،\n// واجمع الأنواع في ملفات واضحة.',debug:'val total = List(2, 4, 6).sum\nassert(total == 12)',project:'// أنشئ case class Task، واستخدم List،\n// ثم اكتب دوالاً نقية لإضافة المهام وترشيح المكتمل.'}
    },
    {
      id:'haskell', name:'Haskell', icon:'λ', group:'general', level:'متقدم', levelEn:'Advanced',
      summary:'لغة وظيفية نقية تركز على الدوال والتعبيرات والأنواع والاستدلال الرياضي.',
      use:'تعلم البرمجة الوظيفية، أدوات التحليل، النمذجة وبعض الأنظمة المتخصصة.',
      runtime:'ثبّت GHC وCabal أو Stack. يمكن تجربة الأوامر عبر GHCi ثم حفظها في ملفات .hs.',
      typing:'ثابتة ساكنة مع استنتاج أنواع قوي. الدوال نقية افتراضياً ولا تغيّر الحالة الخارجية.',
      distinct:'تعلم recursion وpattern matching وmap وfilter وMaybe وEither. تنفيذ الإدخال والإخراج يتم داخل IO.',
      s:{output:'main :: IO ()\nmain = putStrLn "Hello, world!"',vars:'name :: String\nname = "Sara"\nage :: Int\nage = 12\nscore :: Double\nscore = 95.5\n\nmain = print (name, age, score)',input:'main :: IO ()\nmain = do\n  putStrLn "Name:"\n  name <- getLine\n  putStrLn ("Hello " ++ name)',if:'passed :: Int -> Bool\npassed score = if score >= 50 then True else False\n\nmain = print (passed 75)',loop:'main :: IO ()\nmain = mapM_ print [1..5]',fn:'add :: Int -> Int -> Int\nadd a b = a + b\n\nmain = print (add 4 3)',data:'scores :: [Int]\nscores = [80, 95, 72]\n\nmain = print (head scores)',module:'-- ابدأ الملف باسم module،\n-- ثم صدّر الدوال المطلوبة واستورد الوحدات الأخرى.',debug:'main :: IO ()\nmain = do\n  let total = sum [2, 4, 6]\n  if total == 12 then putStrLn "Test passed" else error "Wrong total"',project:'-- مشروع: قيّم نتائج الطلاب بدوال نقية\n-- تحسب المتوسط وتختار الناجحين باستخدام filter.'}
    },
    {
      id:'lua', name:'Lua', icon:'🌙', group:'games', level:'مبتدئ', levelEn:'Beginner',
      summary:'لغة نصية خفيفة وسهلة الدمج مع البرامج ومحركات الألعاب.',
      use:'ألعاب، برمجة Roblox باستخدام Luau، تخصيص البرامج والأتمتة.',
      runtime:'ثبّت Lua لتشغيل الملفات محلياً. في Roblox Studio استخدم Luau داخل Script أو LocalScript حسب المهمة.',
      typing:'ديناميكية. Lua تستخدم جداول tables لبناء القوائم والقواميس وتمثيل كثير من البنى.',
      distinct:'الفهرسة الافتراضية للقوائم تبدأ من 1. في Roblox توجد خدمات وأحداث وكائنات خاصة ببيئة المحرك.',
      s:{output:'print("Hello, world!")',vars:'local name = "Sara"\nlocal age = 12\nlocal score = 95.5\nprint(name, age, score)',input:'io.write("Name: ")\nlocal name = io.read("*l")\nprint("Hello " .. name)',if:'local score = 75\nif score >= 50 then\n  print("Passed")\nelse\n  print("Try again")\nend',loop:'for number = 1, 5 do\n  print(number)\nend',fn:'local function add(a, b)\n  return a + b\nend\nprint(add(4, 3))',data:'local scores = {80, 95, 72}\nlocal student = {name = "Sara", score = 95}\nprint(scores[1], student.name)',module:'-- في Lua استخدم require لتحميل module،\n-- وفي Roblox استخدم ModuleScript وrequire.',debug:'local total = 2 + 4 + 6\nassert(total == 12, "Wrong total")\nprint("Test passed")',project:'-- مشروع Roblox: عدّاد عملات\n-- استمع لحدث جمع العملة، حدّث قيمة النقاط، واعرضها في الواجهة.'}
    },
    {
      id:'assembly', name:'Assembly', icon:'⚙️', group:'systems', level:'متقدم', levelEn:'Advanced',
      summary:'لغة منخفضة المستوى تتعامل مع تعليمات المعالج والسجلات والذاكرة مباشرةً.',
      use:'فهم المعالجات، الأنظمة المضمنة، تحليل البرامج، وبعض أجزاء أنظمة التشغيل.',
      runtime:'تختلف حسب معمارية المعالج ونظام التشغيل والمجمّع. هذا المثال يستخدم NASM على x86-64 بنظام Linux.',
      typing:'لا يوجد نظام أنواع مرتفع مثل اللغات الأخرى. تتعامل مع أحجام بيانات وسجلات وعناوين ذاكرة.',
      distinct:'تعلّم السجلات مثل RAX وRBX، تعليمات النقل والجمع والمقارنة والقفز. كل مثال يجب أن يحدد المعمارية والاتفاقية.',
      s:{output:'; NASM x86-64 Linux\nsection .data\n  msg db "Hello, world!", 10\n  len equ $-msg\nsection .text\n  global _start\n_start:\n  mov rax, 1\n  mov rdi, 1\n  mov rsi, msg\n  mov rdx, len\n  syscall\n  mov rax, 60\n  xor rdi, rdi\n  syscall',vars:'; القيم توضع في سجلات أو مواقع ذاكرة\nmov rax, 12\nmov rbx, 30\nadd rax, rbx     ; RAX = 42',input:'; الإدخال في Assembly يعتمد على نظام التشغيل\n; وواجهات النظام، لذلك لا يوجد أمر موحد مثل input().\n; ادرس أولاً كيف تمرر العنوان والحجم إلى syscall.',if:'cmp rax, 50\njl below_fifty\n; ينفذ هنا إذا كانت RAX >= 50\njmp done\nbelow_fifty:\n; ينفذ هنا إذا كانت RAX < 50\ndone:',loop:'mov rcx, 5\nrepeat:\n  ; ضع التعليمات المراد تكرارها هنا\n  loop repeat',fn:'; الإجراء يستخدم label واتفاقية استدعاء\nadd_two:\n  mov rax, rdi\n  add rax, rsi\n  ret',data:'section .data\n  values dq 80, 95, 72\n; dq يحجز قيماً بحجم 8 بايت\nmov rax, [values]',module:'; قسّم المصدر إلى sections وملفات object،\n; ثم اربطها linker وفق صيغة التنفيذ ونظام التشغيل.',debug:'; افحص السجلات ومواقع الذاكرة عبر debugger مثل GDB\n; تحقق من قيمة RAX بعد كل تعليمة حسابية.',project:'; مشروع تعليمي: اجمع عناصر مصفوفة صغيرة\n; وتابع كيف تتغير السجلات ومؤشر الذاكرة خطوة بخطوة.'}
    },
    {
      id:'cobol', name:'COBOL', icon:'📁', group:'systems', level:'متوسط', levelEn:'Intermediate',
      summary:'لغة أعمال قديمة وراسخة، مصممة لمعالجة السجلات والبيانات التجارية.',
      use:'أنظمة المؤسسات والمال والتأمين ومعالجة الملفات والسجلات الكبيرة.',
      runtime:'تحتاج مترجم COBOL مثل GnuCOBOL. احفظ المصدر بامتداد .cob ثم استخدم cobc للترجمة والتشغيل.',
      typing:'تعريف البيانات صريح عبر DATA DIVISION وPICTURE clauses لتحديد شكل وقيمة الحقول.',
      distinct:'قسّم البرنامج إلى IDENTIFICATION وENVIRONMENT وDATA وPROCEDURE DIVISION. أسماء الأقسام مهمة.',
      s:{output:'IDENTIFICATION DIVISION.\nPROGRAM-ID. HELLO.\nPROCEDURE DIVISION.\n    DISPLAY "Hello, world!"\n    STOP RUN.',vars:'IDENTIFICATION DIVISION.\nPROGRAM-ID. VARIABLES.\nDATA DIVISION.\nWORKING-STORAGE SECTION.\n01 STUDENT-NAME PIC X(20) VALUE "Sara".\n01 STUDENT-AGE  PIC 99 VALUE 12.\nPROCEDURE DIVISION.\n    DISPLAY STUDENT-NAME STUDENT-AGE\n    STOP RUN.',input:'IDENTIFICATION DIVISION.\nPROGRAM-ID. INPUT-DEMO.\nDATA DIVISION.\nWORKING-STORAGE SECTION.\n01 STUDENT-NAME PIC X(20).\nPROCEDURE DIVISION.\n    DISPLAY "Name: "\n    ACCEPT STUDENT-NAME\n    DISPLAY "Hello " STUDENT-NAME\n    STOP RUN.',if:'IDENTIFICATION DIVISION.\nPROGRAM-ID. SCORE-CHECK.\nDATA DIVISION.\nWORKING-STORAGE SECTION.\n01 SCORE PIC 999 VALUE 75.\nPROCEDURE DIVISION.\n    IF SCORE >= 50\n        DISPLAY "PASSED"\n    ELSE\n        DISPLAY "TRY AGAIN"\n    END-IF\n    STOP RUN.',loop:'PERFORM VARYING WS-NUMBER FROM 1 BY 1\n    UNTIL WS-NUMBER > 5\n    DISPLAY WS-NUMBER\nEND-PERFORM',fn:'*> قسّم العمل إلى paragraphs\nADD-SCORES.\n    COMPUTE WS-TOTAL = WS-A + WS-B\n    .\n*> استدعها باستخدام PERFORM ADD-SCORES',data:'01 STUDENT-RECORD.\n   05 STUDENT-NAME PIC X(20).\n   05 STUDENT-SCORE PIC 999.\n*> سجلات منظمة وOCCURS لإنشاء جدول.',module:'*> نظّم الملفات باستخدام COPY books\n*> وافصل تعريفات السجلات عن منطق المعالجة.',debug:'*> اعرض القيم الوسيطة باستخدام DISPLAY\n*> واختبر حالات الحدود مثل الصفر والقيمة القصوى.',project:'*> مشروع: تقرير درجات\n*> اقرأ سجلات الطلاب، احسب المتوسط، واعرض الناجحين.'}
    },
    {
      id:'fortran', name:'Fortran', icon:'🔬', group:'data', level:'متوسط', levelEn:'Intermediate',
      summary:'لغة علمية قوية للحسابات العددية والمحاكاة والمصفوفات.',
      use:'الأبحاث العلمية، النمذجة، الفيزياء، المناخ والحوسبة عالية الأداء.',
      runtime:'استخدم مترجم gfortran. احفظ الملف بامتداد .f90 ثم نفّذ gfortran main.f90 -o app.',
      typing:'ثابتة. يجب تعريف المتغيرات في البرنامج، وتفيد implicit none في منع الأخطاء الناتجة عن أسماء غير مقصودة.',
      distinct:'المصفوفات متعددة الأبعاد وعملياتها مهمة. تعلّم الفرق بين program وsubroutine وfunction وmodule.',
      s:{output:'program hello\n  print *, "Hello, world!"\nend program hello',vars:'program variables\n  implicit none\n  character(len=20) :: name = "Sara"\n  integer :: age = 12\n  real :: score = 95.5\n  print *, name, age, score\nend program variables',input:'program input_demo\n  implicit none\n  character(len=40) :: name\n  print *, "Name:"\n  read *, name\n  print *, "Hello ", trim(name)\nend program input_demo',if:'if (score >= 50) then\n  print *, "Passed"\nelse\n  print *, "Try again"\nend if',loop:'do number = 1, 5\n  print *, number\nend do',fn:'integer function add(a, b)\n  implicit none\n  integer, intent(in) :: a, b\n  add = a + b\nend function add',data:'integer :: scores(3) = [80, 95, 72]\nprint *, scores(1)\nprint *, sum(scores)',module:'module school_types\n  implicit none\n  type :: student\n    character(len=20) :: name\n    integer :: score\n  end type student\nend module school_types',debug:'integer :: values(3) = [2, 4, 6]\nif (sum(values) /= 12) error stop "Test failed"',project:'! مشروع: احسب إحصاءات درجات\n! أدخل مجموعة قيم ثم احسب المتوسط وأعلى وأقل درجة.'}
    }
  ];

  if (!courses.some(course => course.id === state.language)) state.language = 'python';
  state.lesson = Math.max(0, Math.min(11, Number.isInteger(state.lesson) ? state.lesson : 0));

  const topics = [
    {id:'start',title:['كيف تعمل اللغة وأول برنامج','How the language runs'],goal:['فهم بيئة تشغيل اللغة وكتابة أول برنامج يعمل.','Understand the runtime and write a first working program.'],concept:['البرنامج سلسلة تعليمات يقرأها المترجم أو المفسّر وينفّذها. قبل حفظ أي كود، اعرف أين ستكتبه وكيف تشغّله وكيف ترى النتيجة.','A program is a sequence of instructions processed by a compiler or interpreter. Learn where to write it, how to run it, and where to see its output.'],key:'output',quiz:['ما أول شيء يجب التأكد منه عند بدء التعلم؟','What should you verify first when starting?'],choices:[['أن بيئة اللغة تعمل وأنك تستطيع تشغيل مثال صغير','أن تكتب مشروعاً ضخماً مباشرة','أن تحفظ كل الأوامر'],['That the language environment works and a small example runs','That you write a huge project immediately','That you memorize every command']],answer:0,why:['تشغيل مثال صغير يؤكد أن إعداد البيئة صحيح ويعطيك دورة واضحة: كتابة ثم تشغيل ثم ملاحظة النتيجة.','A small working example confirms setup and teaches the write-run-observe cycle.']},
    {id:'syntax',title:['قواعد الكتابة والتعليقات','Syntax and comments'],goal:['تمييز الكلمات المحجوزة وبنية الجمل وكتابة تعليقات مفيدة.','Recognize keywords, statement structure, and useful comments.'],concept:['لكل لغة قواعد تحدد كيف تكتب التعليمة وأين تضع الأقواس أو النقط والفواصل. التعليق يشرح سبب القرار ولا ينفّذ كجزء من البرنامج. اقرأ رسالة الخطأ وحدد السطر الذي تشير إليه.','Every language has syntax rules for statements, braces, punctuation, and blocks. Comments explain decisions; they are not executed. Read error messages and inspect the indicated line.'],key:'output',quiz:['ما وظيفة التعليق في الكود؟','What is a code comment for?'],choices:[['شرح الكود للمبرمج دون تنفيذه','تسريع المعالج','تخزين كلمة مرور'],['Explain code to the programmer without executing it','Speed up the processor','Store a password']],answer:0,why:['التعليقات توثق التفكير والقرارات، لكنها لا تغيّر نتيجة تنفيذ البرنامج.','Comments document reasoning and decisions but do not change program execution.']},
    {id:'variables',title:['المتغيرات وأنواع البيانات','Variables and data types'],goal:['تخزين قيم واختيار نوع مناسب لكل قيمة.','Store values and choose an appropriate type.'],concept:['المتغير اسم يشير إلى قيمة نحتاجها لاحقاً. قد تكون القيمة عدداً صحيحاً أو عشرياً أو نصاً أو قيمة منطقية. النوع يحدد العمليات المناسبة على القيمة؛ مثلاً لا تجمع نصاً ورقماً كما تجمع رقمين.','A variable names a value used later. Values may be integers, decimals, text, or booleans. Types determine valid operations; text and numbers are not interchangeable.'],key:'vars',quiz:['لماذا نهتم بنوع البيانات؟','Why do data types matter?'],choices:[['لأن النوع يحدد العمليات المناسبة على القيمة','لأنه يحدد لون لوحة المفاتيح','لأنه يمنع الحاجة إلى أسماء متغيرات'],['A type determines which operations make sense for a value','It determines keyboard color','It removes the need for variable names']],answer:0,why:['النوع يساعد اللغة على تفسير القيمة واختيار العمليات الصحيحة، وقد يكشف أخطاء قبل تشغيل البرنامج.','A type helps the language interpret values and choose valid operations, sometimes catching mistakes early.']},
    {id:'input',title:['الإدخال والإخراج','Input and output'],goal:['قراءة معلومات من المستخدم وعرض نتيجة مفهومة.','Read user data and display a useful result.'],concept:['الإخراج يعرض معلومة، والإدخال يستقبل قيمة من مصدر مثل لوحة المفاتيح أو ملف أو طلب شبكة. لا تفترض أن الإدخال صحيح؛ تحقّق من شكله وحدوده قبل استخدامه.','Output presents information; input receives it from a keyboard, file, or network request. Never assume input is valid—check its format and limits before using it.'],key:'input',quiz:['لماذا نتحقق من المدخلات؟','Why validate input?'],choices:[['لمنع القيم غير المتوقعة من إفساد النتائج','لجعل البرنامج أطول','لإخفاء النتيجة'],['To prevent unexpected values from breaking results','To make the program longer','To hide the output']],answer:0,why:['قد يكتب المستخدم نصاً مكان رقم أو يترك الحقل فارغاً؛ التحقق يجعل البرنامج أكثر موثوقية.','A user may enter text instead of a number or leave a field empty; validation makes software more reliable.']},
    {id:'operators',title:['العمليات والتعبيرات','Operators and expressions'],goal:['استخدام العمليات الحسابية والمقارنات والمنطق.','Use arithmetic, comparison, and logical operators.'],concept:['التعبير يجمع قيماً وعوامل لإنتاج نتيجة. من العمليات: الجمع والطرح والضرب والقسمة، والمقارنة مثل أكبر من، والمنطق مثل AND وOR. استخدم الأقواس عندما تريد توضيح ترتيب الحساب.','An expression combines values and operators to produce a result. Operators include arithmetic, comparisons, and logic such as AND and OR. Use parentheses to make evaluation order clear.'],key:'vars',quiz:['ماذا تنتج المقارنة score >= 50؟','What does the comparison score >= 50 produce?'],choices:[['قيمة منطقية: صحيحة أو خاطئة','نصاً دائماً','قائمة أرقام'],['A boolean value: true or false','Always a string','A list of numbers']],answer:0,why:['المقارنة تختبر علاقة بين قيمتين وترجع نتيجة منطقية يمكن استخدامها في شرط.','A comparison tests two values and returns a boolean that can be used in a condition.']},
    {id:'conditions',title:['الشروط واتخاذ القرار','Conditions and decisions'],goal:['جعل البرنامج يختار مساراً حسب تحقق شرط.','Make the program choose a path based on a condition.'],concept:['تسمح if بتنفيذ مجموعة أوامر عندما يكون الشرط صحيحاً، ويمكن استخدام else للمسار الآخر. اكتب شروطاً واضحة، وفكّر في الحالات الحدية مثل صفر أو قيمة فارغة أو الحد الفاصل.','An if statement runs instructions when a condition is true; else handles the alternative. Write clear conditions and consider edge cases such as zero, empty values, and boundary values.'],key:'if',quiz:['متى ينفذ البرنامج الفرع داخل if؟','When does the if branch run?'],choices:[['عندما يكون الشرط صحيحاً','عند كل تشغيل مهما كانت النتيجة','فقط عند إغلاق البرنامج'],['When the condition is true','On every run regardless of the result','Only when the program closes']],answer:0,why:['تقيّم اللغة الشرط أولاً، ثم تختار تنفيذ الفرع المناسب بناءً على النتيجة.','The language evaluates the condition first, then selects the matching branch.']},
    {id:'loops',title:['الحلقات والتكرار','Loops and repetition'],goal:['تكرار الأوامر دون نسخها يدوياً.','Repeat instructions without copying them manually.'],concept:['استخدم حلقة عندما تحتاج معالجة عناصر كثيرة أو تكرار خطوة. for مناسبة غالباً لعدد أو مجموعة معروفة، وwhile تستمر ما دام الشرط صحيحاً. تأكد من أن شرط الإيقاف سيتحقق حتى لا تنشأ حلقة لا نهائية.','Use loops to process many items or repeat a step. A for loop often handles a known range or collection; while continues while a condition is true. Ensure the stopping condition can be reached.'],key:'loop',quiz:['ما الخطر عند نسيان تحديث شرط حلقة while؟','What can happen if a while-loop condition never changes?'],choices:[['قد تستمر الحلقة بلا نهاية','سيُحذف الملف','يتحول الرقم إلى نص'],['The loop may run forever','The file will be deleted','A number becomes text']],answer:0,why:['إذا ظل الشرط صحيحاً ولم تتغير الحالة التي تؤثر فيه، فلن تصل الحلقة إلى نقطة التوقف.','If the condition remains true and nothing changes it, the loop may never stop.']},
    {id:'functions',title:['الدوال وتقسيم المسؤوليات','Functions and decomposition'],goal:['كتابة دوال صغيرة تستقبل مدخلات وتعيد نتائج.','Write small functions that accept inputs and return results.'],concept:['الدالة اسم لمهمة محددة. تستقبل معاملات، تنفذ عملاً، وقد تعيد نتيجة. قسّم المشكلة إلى دوال قصيرة ذات أسماء واضحة، واجعل كل دالة مسؤولة عن شيء واحد قدر الإمكان.','A function names a specific task. It accepts parameters, performs work, and may return a result. Break problems into short, clearly named functions with one responsibility where possible.'],key:'fn',quiz:['ما فائدة return في الدالة؟','What is the purpose of return in a function?'],choices:[['إرجاع نتيجة إلى المكان الذي استدعى الدالة','إيقاف الحاسوب','حذف المتغيرات'],['Send a result back to the caller','Shut down the computer','Delete variables']],answer:0,why:['return يرسل قيمة ناتجة إلى الكود الذي استدعى الدالة، ويمكن للكود استخدامها لاحقاً.','return sends a value back to the caller so the calling code can use it.']},
    {id:'collections',title:['القوائم والمجموعات وهياكل البيانات','Collections and data structures'],goal:['اختيار بنية مناسبة لتجميع البيانات والوصول إليها.','Choose a suitable structure for grouped data and access.'],concept:['لا تخزن كل قيمة في متغير منفصل. استخدم مصفوفة أو قائمة للترتيب، وخريطة أو قاموساً للبحث بمفتاح، ومجموعة Set للقيم غير المكررة. اختر البنية بحسب طريقة استخدام البيانات.','Do not store every value in a separate variable. Use arrays/lists for ordered items, maps/dictionaries for key-based lookup, and sets for unique values. Choose based on how data is used.'],key:'data',quiz:['أي بنية مناسبة للبحث عن درجة طالب باستخدام اسمه؟','Which structure suits finding a student score by name?'],choices:[['خريطة أو قاموس يربط الاسم بالدرجة','متغير منطقي واحد','حلقة تكرار فقط'],['A map or dictionary from name to score','A single boolean variable','A loop by itself']],answer:0,why:['الخريطة تحفظ أزواج مفتاح وقيمة، لذلك يمكن استخدام الاسم مفتاحاً للعثور على الدرجة.','A map stores key-value pairs, so a name can be used to find a score.']},
    {id:'modularity',title:['تنظيم الملفات والمكتبات','Modules, packages, and libraries'],goal:['تقسيم البرنامج إلى أجزاء منظمة قابلة لإعادة الاستخدام.','Organize a program into reusable parts.'],concept:['عندما يكبر المشروع، لا تضع كل شيء في ملف واحد. اجمع الوظائف ذات العلاقة في وحدات أو حزم، واستخدم المكتبات بدلاً من إعادة اختراع وظائف معروفة. وثّق الاعتماديات وكيفية تشغيل المشروع.','As a project grows, do not keep everything in one file. Group related functions into modules or packages and use libraries instead of reinventing common features. Document dependencies and how to run the project.'],key:'module',quiz:['ما الفائدة من تقسيم المشروع إلى وحدات؟','Why divide a project into modules?'],choices:[['تنظيم المسؤوليات وإعادة استخدام الكود','جعل كل الملفات متطابقة','إخفاء جميع الأخطاء'],['Separate responsibilities and reuse code','Make every file identical','Hide all errors']],answer:0,why:['الوحدات تقلل الترابط وتساعدك على اختبار جزء وتعديله دون التأثير على المشروع كله.','Modules reduce coupling and let you test or change one part without rewriting the whole project.']},
    {id:'debugging',title:['الأخطاء وتصحيحها','Errors and debugging'],goal:['قراءة رسائل الخطأ وتتبع سبب المشكلة بدلاً من التخمين.','Read error messages and trace causes instead of guessing.'],concept:['الأخطاء قد تكون نحوية تمنع تشغيل البرنامج، أو وقت تشغيل، أو منطقية تجعل النتيجة خاطئة. اقرأ أول رسالة خطأ، وحدد السطر، وجرّب أصغر مثال يعيد المشكلة. أضف نقاط فحص للقيم الوسيطة.','Errors may be syntax errors, runtime failures, or logic bugs that produce wrong results. Read the first error, inspect its line, and create the smallest example that reproduces it. Check intermediate values.'],key:'debug',quiz:['ما أفضل بداية عند ظهور خطأ؟','What is a good first step when an error appears?'],choices:[['اقرأ الرسالة وحدد السطر ثم أعد المشكلة بأصغر مثال','غيّر أسطراً عشوائية','احذف المشروع'],['Read the message, inspect the line, and reproduce it minimally','Change random lines','Delete the project']],answer:0,why:['الرسالة والسطر والسياق تساعدك على تحديد السبب بدل تغيير أجزاء لا علاقة لها بالمشكلة.','The message, line, and context help identify the cause instead of changing unrelated code.']},
    {id:'testing',title:['الاختبار والمشروع النهائي','Testing and your first complete project'],goal:['اختبار الحالات المختلفة وبناء مشروع صغير من البداية للنهاية.','Test different cases and build a small end-to-end project.'],concept:['لا يكفي أن يعمل البرنامج مع مثال واحد. اختبر حالة عادية، وحالة حدية، ومدخلاً غير صحيح. اكتب قائمة بالمتطلبات، ابنِ ميزة واحدة في كل مرة، ثم اختبرها قبل الانتقال للميزة التالية.','One successful example is not enough. Test a normal case, an edge case, and invalid input. List requirements, build one feature at a time, and test it before moving on.'],key:'project',quiz:['ما المجموعة الأفضل من حالات الاختبار لبرنامج يحسب المتوسط؟','Which test set is best for a program that calculates an average?'],choices:[['قائمة عادية، قائمة فارغة، وقيم حدية أو غير صالحة','قيمة واحدة فقط دائماً','لا حاجة للاختبار'],['A normal list, an empty list, and boundary or invalid values','Only one value every time','No tests are needed']],answer:0,why:['الحالات المختلفة تكشف أخطاء لا تظهر عند تجربة إدخال واحد فقط.','Different cases reveal bugs that a single input may not expose.']}
  ];

  const groups = [
    {id:'all',ar:'كل اللغات',en:'All languages'},
    {id:'web',ar:'تطوير الويب',en:'Web'},
    {id:'general',ar:'برمجة عامة',en:'General'},
    {id:'systems',ar:'الأنظمة والأداء',en:'Systems'},
    {id:'mobile',ar:'تطبيقات الجوال',en:'Mobile'},
    {id:'data',ar:'البيانات والعلوم',en:'Data & Science'},
    {id:'games',ar:'الألعاب',en:'Games'}
  ];
  const projects = {
    python:[['مبتدئ','مدير مهام في الطرفية','أضف مهمة، اعرض المهام، علّم المهمة كمكتملة، واحفظها في ملف.'],['متوسط','محلل درجات','اقرأ درجات من ملف، احسب المتوسط وأعلى درجة، ثم اعرض تقريراً منظماً.'],['متقدم','واجهة API صغيرة','أنشئ خدمة تستقبل طلبات، تتحقق من البيانات، وتعيد نتائج بصيغة JSON.']],
    javascript:[['مبتدئ','قائمة مهام تفاعلية','أضف المهام واحذفها وغيّر حالتها، ثم احفظ البيانات في localStorage.'],['متوسط','لوحة بيانات','اقرأ JSON، صفِّ النتائج، واعرض ملخصات تتحدث عند تغيير الخيارات.'],['متقدم','تطبيق ويب متعدد الصفحات','قسّم التطبيق إلى وحدات، وتعامل مع أخطاء الشبكة وحالات التحميل.']],
    java:[['مبتدئ','سجل الطلاب','أنشئ صنف Student، خزّن مجموعة طلاب، واعرض بيانات كل طالب.'],['متوسط','نظام مكتبة','استخدم classes وArrayList والبحث والاستعارة مع فصل مسؤوليات الأصناف.'],['متقدم','خدمة REST بسيطة','صمم طبقات واضحة للخدمة والبيانات واكتب اختبارات للوحدات.']],
    c:[['مبتدئ','حاسبة طرفية','اقرأ رقمين، نفّذ العمليات، وتحقق من القسمة على صفر.'],['متوسط','سجل أجهزة','استخدم struct ومصفوفة ودوالاً للبحث والتعديل والحفظ في ملف.'],['متقدم','أداة تحليل ملف ثنائي','اقرأ بيانات موثقة الحدود وتعامل مع أخطاء القراءة والذاكرة.']],
    cpp:[['مبتدئ','لعبة تخمين رقم','استخدم الحلقات والشروط وولّد رقماً عشوائياً مع عداد محاولات.'],['متوسط','نظام مكتبة','استخدم classes وvector وواجهات واضحة لإدارة الكتب والأعضاء.'],['متقدم','محرك بحث صغير','استخدم STL وخوارزميات الفرز والبحث واختبر الأداء.']],
    csharp:[['مبتدئ','مدير مهام طرفي','استخدم List وmethods لإضافة المهام وعرضها وتغيير حالتها.'],['متوسط','لعبة صغيرة في Unity','اكتب سلوك اللاعب والتصادم والنقاط باستخدام Scripts.'],['متقدم','خدمة ASP.NET Core','أنشئ API مع نماذج تحقق ومعالجة أخطاء واختبارات.']],
    go:[['مبتدئ','أداة سطر أوامر','اقرأ مدخلات المستخدم وحوّلها إلى نتيجة مع معالجة أخطاء.'],['متوسط','خادم مهام HTTP','أنشئ routes وstructs وتعامل مع JSON والطلبات.'],['متقدم','عامل مهام متزامن','استخدم goroutines وchannels وحدد كيف تنهي العمل بأمان.']],
    rust:[['مبتدئ','محول وحدات','اكتب دوالاً نقية واستخدم match للتحقق من وحدة الإدخال.'],['متوسط','ماسح ملفات','اقرأ ملفات مجلد، تعامل مع Result، وأبلغ عن الملفات التي تحقق شرطاً.'],['متقدم','أداة CLI منظمة','قسّم المشروع إلى crates/modules واكتب اختبارات وتوثيقاً.']],
    swift:[['مبتدئ','قائمة إنجازات','أنشئ نموذج بيانات لمهمة واعرض مجموعة مهام بسيطة.'],['متوسط','متعقب عادات SwiftUI','أنشئ شاشات وحالة قابلة للتحديث واحفظ البيانات محلياً.'],['متقدم','تطبيق متعدد الشاشات','افصل النموذج عن العرض وأضف معالجة أخطاء واختبارات.']],
    kotlin:[['مبتدئ','محول درجات','اكتب دوالاً تحوّل الدرجة إلى وصف باستخدام when.'],['متوسط','تطبيق مهام Android','ابنِ شاشة قائمة ونموذج إضافة وحالة قابلة للتحديث.'],['متقدم','تطبيق متعدد الطبقات','استخدم coroutines وRepository ونماذج بيانات واختبارات.']],
    php:[['مبتدئ','صفحة ملف شخصي','اعرض بيانات ثابتة ثم افصل القالب عن المعالجة.'],['متوسط','موقع كتب CRUD','أنشئ عمليات إنشاء وقراءة وتحديث وحذف باستخدام PDO واستعلامات محضّرة.'],['متقدم','نظام دخول آمن','افهم الجلسات وتجزئة كلمات المرور والتحقق من الصلاحيات.']],
    ruby:[['مبتدئ','دفتر يوميات طرفي','أضف ملاحظات واعرضها وابحث عنها في قائمة.'],['متوسط','مدونة صغيرة','أنشئ نماذج ومسارات وصفحات باستخدام Rails.'],['متقدم','واجهة خدمة واختبارات','قسّم المنطق إلى classes/services واكتب اختبارات تلقائية.']],
    typescript:[['مبتدئ','مدير قائمة typed','عرّف type للمهمة واكتب دوال إضافة وتحديث آمنة النوع.'],['متوسط','لوحة Kanban','أنشئ أعمدة وبطاقات مع state وأنواع واضحة للبيانات.'],['متقدم','تطبيق واجهات API','اكتب أنواع الاستجابات وتحقق من البيانات القادمة وقت التشغيل.']],
    dart:[['مبتدئ','محول درجات','استخدم الدوال والأنواع والشروط لعرض تقدير مفهوم.'],['متوسط','تطبيق عادات Flutter','أنشئ Widgets وحالة لإضافة عادة وتسجيل إنجازها.'],['متقدم','تطبيق متعدد الصفحات','أضف تنقلاً وإدارة حالة وقراءة بيانات غير متزامنة.']],
    scala:[['مبتدئ','محلل سجلات','اقرأ سجلات وحوّلها إلى بيانات منظمة باستخدام map وfilter.'],['متوسط','محلل بيانات وظيفي','استخدم case classes والمجموعات غير القابلة للتغيير لإنتاج تقرير.'],['متقدم','خط معالجة بيانات','قسّم المعالجة إلى مراحل نقية واختبر كل مرحلة.']],
    haskell:[['مبتدئ','حاسبة نقية','اكتب دوالاً للحساب والتحقق دون تغيير حالة خارجية.'],['متوسط','محلل نصوص','استخدم recursion وmap وfilter لمعالجة الكلمات والأسطر.'],['متقدم','مقيّم تعبيرات','صمم نوع بيانات للتعبيرات واستخدم pattern matching لتقييمها.']],
    sql:[['مبتدئ','قاعدة بيانات مكتبة','أنشئ جداول الكتب والأعضاء والاستعارات مع مفاتيح أساسية وخارجية.'],['متوسط','تقارير المكتبة','استخدم JOIN وGROUP BY لحساب الكتب الأكثر استعارة والأعضاء النشطين.'],['متقدم','تحليل جودة البيانات','ابحث عن التكرارات والقيم المفقودة واكتب استعلامات تحقق قبل التحديثات.']],
    lua:[['مبتدئ','عداد نقاط','أنشئ متغير نقاط وزده عند جمع عنصر في تمرين مستقل.'],['متوسط','لعبة جمع العملات في Roblox','استخدم الأحداث والخدمات وواجهة اللاعب مع فصل كود الخادم عن العميل.'],['متقدم','نظام مهام داخل اللعبة','صمم ModuleScripts لإدارة المهام والمكافآت وحالة اللاعب.']],
    assembly:[['مبتدئ','تتبع السجلات','نفّذ عمليات نقل وجمع ومقارنة، وسجّل تغير السجلات بعد كل تعليمة.'],['متوسط','جمع مصفوفة','مر على مجموعة قيم باستخدام عنوان وعداد واجمعها في سجل.'],['متقدم','دراسة استدعاء دالة','افحص المكدس واتفاقية الاستدعاء والعودة إلى الدالة خطوة بخطوة.']],
    cobol:[['مبتدئ','سجل موظف','عرّف حقول موظف باستخدام PICTURE واعرض تقريراً بسيطاً.'],['متوسط','معالجة ملف رواتب','اقرأ سجلات، احسب الإجمالي، واطبع تقريراً مع التحقق من الحقول.'],['متقدم','تقارير مجمعة','صمم معالجة دفعات مع تقسيم القراءة والحساب والطباعة إلى فقرات.']],
    fortran:[['مبتدئ','حاسبة علمية','اكتب دوالاً للعمليات الحسابية واختبر الحالات المختلفة.'],['متوسط','تحليل مصفوفة','اقرأ مصفوفة واحسب المتوسط والقيم العظمى والصغرى.'],['متقدم','محاكاة عددية صغيرة','قسّم الحساب إلى وحدات وقارن النتائج مع حالة معروفة.']],
    matlab:[['مبتدئ','حاسبة مصفوفات','أنشئ مصفوفات ونفّذ عليها عمليات حسابية ورسم النتائج.'],['متوسط','تحليل بيانات','اقرأ ملف بيانات ونظفه واحسب إحصاءات وارسم مخططاً مناسباً.'],['متقدم','محاكاة نظام','أنشئ نموذجاً عددياً وادرس أثر تغيير المعاملات.']],
    r:[['مبتدئ','ملخص درجات','أنشئ data frame واحسب المتوسط والوسيط.'],['متوسط','تقرير بصري','نظف البيانات وارسم مخططات تشرح التوزيع والعلاقات.'],['متقدم','تحليل استكشافي','اكتب خطوات قابلة لإعادة التشغيل مع توثيق الافتراضات والنتائج.']]
  };
  const defaultProjects = [
    ['مبتدئ','برنامج إدارة عناصر','أنشئ عناصر، اعرضها، وابحث عنها ثم أضف إمكانية تعديلها أو حذفها.'],
    ['متوسط','محلل بيانات صغير','اقرأ مجموعة بيانات، نظّفها، احسب ملخصات، واكتب النتائج بوضوح.'],
    ['متقدم','تطبيق متكامل','قسّم البرنامج إلى وحدات، أضف معالجة أخطاء واختبارات، واكتب تعليمات التشغيل.']
  ];
  const glossary = [
    ['Algorithm','الخوارزمية','خطوات مرتبة لحل مشكلة.'],['Variable','المتغير','اسم يشير إلى قيمة يمكن قراءتها أو تغييرها وفق قواعد اللغة.'],['Data type','نوع البيانات','تصنيف القيمة مثل عدد أو نص أو قيمة منطقية.'],['Condition','الشرط','اختبار يحدد أي مسار سينفذ.'],['Loop','الحلقة','بنية تكرر التعليمات وفق عدد أو شرط.'],['Function','الدالة','جزء مسمى ينفذ مهمة ويمكن استدعاؤه.'],['Parameter','المعامل','اسم يستقبل قيمة عند تعريف الدالة.'],['Argument','وسيط الاستدعاء','القيمة الفعلية التي تمررها للدالة.'],['Array / List','مصفوفة / قائمة','مجموعة عناصر مرتبة يمكن الوصول إليها بفهرس.'],['Object','كائن','بنية تجمع بيانات وسلوكاً أو خصائص، حسب اللغة.'],['Compiler','المترجم','أداة تحول المصدر إلى صيغة أخرى أو برنامج قابل للتنفيذ.'],['Runtime','بيئة التشغيل','البيئة التي يعمل فيها البرنامج وتوفر خدماته.'],['Bug','خطأ برمجي','مشكلة تجعل البرنامج يتصرف بشكل غير مقصود.'],['Debugging','تصحيح الأخطاء','عملية العثور على سبب المشكلة وإصلاحه.'],['Test','اختبار','تحقق من أن جزءاً من البرنامج يعطي النتيجة المتوقعة.']
  ];

  const langNow = () => courses.find(c => c.id === state.language) || courses[0];
  const doneCount = () => Object.values(state.completed).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
  const allLessons = courses.length * topics.length;
  const completedFor = (id) => Array.isArray(state.completed[id]) ? state.completed[id] : [];
  const passedFor = (id) => Array.isArray(state.passed[id]) ? state.passed[id] : [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('Could not save academy progress', e); } };
  const isDone = (index, id=state.language) => completedFor(id).includes(index);
  const percent = (id) => Math.round(completedFor(id).length / topics.length * 100);
  const lessonSample = (course, topic) => course.s[topic.key] || course.s.output;
  const lessonKey = (courseId, lessonIndex) => `${courseId}_${lessonIndex}`;
  const reviewItems = [
    ['explain', 'أستطيع شرح الفكرة بكلماتي دون نسخ الشرح.'],
    ['predict', 'توقعت نتيجة المثال وفسّرت سببها.'],
    ['modify', 'كتبت تعديلاً بنفسي وفهمت أثره.']
  ];
  const practiceReady = () => {
    const key = lessonKey(state.language, state.lesson);
    const solution = String(state.solutions[key] || '').trim();
    const checks = Array.isArray(state.reviewed[key]) ? state.reviewed[key] : [];
    return solution.length >= 12 && reviewItems.every(([id]) => checks.includes(id));
  };
  const teachingGuide = (topic) => ({
    start: {
      analogy: 'تخيّل أنك تعطي روبوتاً تعليمات للوصول إلى غرفة. يحتاج الروبوت إلى تعليمات دقيقة وأداة تنفذها ومكان ترى فيه النتيجة.',
      steps: ['اختر بيئة اللغة المناسبة.', 'أنشئ ملفاً بالامتداد الصحيح.', 'اكتب أصغر برنامج ممكن.', 'شغّله واقرأ الناتج أو رسالة الخطأ.'],
      pitfall: 'الخلط بين كتابة الكود وتشغيله. حفظ الملف لا يعني أن البرنامج قد نُفّذ.',
      challenge: 'اكتب برنامجاً يعرض اسمك ورسالة ترحيب، ثم غيّر الرسالة وشغّل البرنامج مرة أخرى.'
    },
    syntax: {
      analogy: 'قواعد اللغة تشبه قواعد المرور: الكلمات هي التعليمات، وعلامات الترقيم تحدد أين تبدأ الكتل وأين تنتهي.',
      steps: ['لاحظ الكلمات المحجوزة.', 'حدد طريقة فتح وإغلاق الكتل.', 'تعرف على علامات نهاية الجملة.', 'اقرأ رسالة الخطأ وحدد السطر الذي تشير إليه.'],
      pitfall: 'نسخ صياغة من لغة أخرى. الأقواس والفواصل والمسافات تختلف من لغة إلى أخرى.',
      challenge: 'أضف تعليقاً يشرح هدف المثال، ثم قسّم سطراً طويلاً إلى أسطر أو كتل أوضح.'
    },
    variables: {
      analogy: 'المتغير مثل صندوق له اسم. تضع داخله قيمة وتعود إليها لاحقاً بدلاً من تكرار القيمة في كل مكان.',
      steps: ['اختر اسماً يشرح المعنى.', 'حدد نوع القيمة أو دع اللغة تستنتجه.', 'أعط المتغير قيمة أولية.', 'استخدم القيمة في عملية أو اطبعها.'],
      pitfall: 'اختيار نوع غير مناسب أو الاعتقاد أن كل اللغات تتعامل مع الأنواع بالطريقة نفسها.',
      challenge: 'أنشئ متغيراً للاسم وآخر للعمر وآخر لدرجة اختبار، ثم اعرضها في جملة مفهومة.'
    },
    input: {
      analogy: 'الإدخال هو سؤال تسأله للبرنامج، والإخراج هو الرد الذي يقدمه لك بعد معالجة الإجابة.',
      steps: ['حدد ما الذي يحتاج البرنامج إلى معرفته.', 'اقرأ القيمة من المصدر.', 'تحقق من أنها موجودة وبالشكل الصحيح.', 'اعرض النتيجة المناسبة.'],
      pitfall: 'اعتبار كل إدخال صحيحاً. المستخدم قد يترك الحقل فارغاً أو يدخل نصاً بدلاً من رقم.',
      challenge: 'اطلب من المستخدم قيمة، ثم تحقق من أنها صالحة قبل استخدامها في عملية حسابية.'
    },
    operators: {
      analogy: 'العوامل مثل أدوات الرياضيات والمنطق. كل عامل يأخذ قيمة أو أكثر وينتج قيمة جديدة.',
      steps: ['حدد القيم الداخلة في التعبير.', 'حدد العملية الحسابية أو المقارنة.', 'انتبه لترتيب تنفيذ العمليات.', 'اختبر النتيجة بحساب يدوي.'],
      pitfall: 'الخلط بين = للإسناد و== للمقارنة في اللغات التي تستخدم كليهما، أو نسيان أولوية العمليات.',
      challenge: 'احسب مجموع ثلاث قيم، ثم أنشئ مقارنة تحدد هل المجموع أكبر من حد تختاره.'
    },
    conditions: {
      analogy: 'الشرط مثل مفترق طريق: إذا تحقق الشرط يسلك البرنامج طريقاً، وإذا لم يتحقق يسلك طريقاً آخر.',
      steps: ['اكتب سؤالاً يمكن أن تكون إجابته صحيحة أو خاطئة.', 'حدد ما يحدث عند تحقق الشرط.', 'حدد البديل عند عدم تحققه.', 'اختبر القيمة الحدية والقيم القريبة منها.'],
      pitfall: 'نسيان حالة الحد الفاصل؛ جرّب القيمة نفسها عند الحد وليس أقل منها وأكبر منها فقط.',
      challenge: 'اكتب برنامجاً يصنف الدرجة إلى ناجح أو يحتاج إلى مراجعة، واختبر 49 و50 و51.'
    },
    loops: {
      analogy: 'الحلقة مثل تعليمات تكرار مهمة يومية. بدلاً من كتابة المهمة خمس مرات، تكتب قاعدة واحدة تحدد متى تتكرر.',
      steps: ['حدد نقطة البداية.', 'حدد شرط التوقف.', 'حدد ما الذي يتغير في كل دورة.', 'تتبع أول دورة وآخر دورة.'],
      pitfall: 'حلقة لا تنتهي لأن قيمة التقدم لا تتغير أو لأن شرط التوقف مكتوب بشكل خاطئ.',
      challenge: 'اطبع الأرقام من 1 إلى 10، ثم عدّل الحلقة لتطبع الأعداد الزوجية فقط.'
    },
    functions: {
      analogy: 'الدالة آلة صغيرة لها اسم ومدخلات، تنفذ مهمة محددة وقد تعيد نتيجة يمكنك استخدامها لاحقاً.',
      steps: ['اختر مهمة واحدة واضحة.', 'حدد المدخلات التي تحتاجها.', 'اكتب خطوات المهمة داخل الدالة.', 'أعد النتيجة عند الحاجة ثم اختبر أكثر من حالة.'],
      pitfall: 'خلط الطباعة بإرجاع القيمة. عرض النتيجة للمستخدم ليس دائماً مثل إرجاعها إلى الجزء الذي استدعى الدالة.',
      challenge: 'اكتب دالة تستقبل رقمين وتعيد الأكبر منهما، ثم اختبرها بأرقام مختلفة.'
    },
    collections: {
      analogy: 'بنية البيانات مثل رف منظم: بدلاً من حفظ كل عنصر في متغير منفصل، تجمع العناصر بطريقة تسهّل الوصول إليها.',
      steps: ['حدد هل تحتاج ترتيباً أم مفاتيح أم قيماً فريدة.', 'اختر البنية المناسبة في لغتك.', 'أضف عناصر.', 'اقرأ عنصراً وعدّله أو ابحث عنه.'],
      pitfall: 'افتراض أن الفهرسة تبدأ من الصفر في كل اللغات؛ Lua وMATLAB وFortran تبدأ غالباً من الواحد في الاستخدام المعتاد.',
      challenge: 'أنشئ مجموعة من خمس درجات، ثم اعرض أول درجة وأعلى درجة ومتوسط الدرجات.'
    },
    modularity: {
      analogy: 'المشروع الكبير مثل سفينة فضائية: تقسيمها إلى أنظمة صغيرة يجعل فحص كل جزء وإصلاحه أسهل.',
      steps: ['حدد مسؤوليات البرنامج.', 'افصل البيانات عن الواجهة والمنطق قدر الإمكان.', 'ضع الدوال المرتبطة في وحدة واحدة.', 'وثّق طريقة استخدام كل وحدة.'],
      pitfall: 'إنشاء ملفات كثيرة دون حدود واضحة للمسؤوليات؛ التقسيم الجيد يقلل التعقيد ولا يزيده.',
      challenge: 'خذ مثالاً من درس سابق وحدد دالة واحدة يمكن نقلها إلى ملف أو وحدة مستقلة.'
    },
    debugging: {
      analogy: 'تصحيح الأخطاء مثل التحقيق العلمي: لا تخمّن السبب، بل اجمع دليلاً من المدخلات والقيم الوسيطة ورسائل الخطأ.',
      steps: ['أعد إنتاج المشكلة.', 'حدد النتيجة المتوقعة والفعلية.', 'افحص القيم قبل السطر الذي يفشل.', 'غيّر سبباً واحداً ثم أعد الاختبار.'],
      pitfall: 'تغيير عدة أسطر مرة واحدة؛ عندها يصعب معرفة أي تغيير أصلح المشكلة أو سبب مشكلة جديدة.',
      challenge: 'ضع خطأً بسيطاً في المثال مثل قيمة غير صحيحة، ثم اكتشفه باستخدام الطباعة أو أداة التصحيح.'
    },
    testing: {
      analogy: 'الاختبار مثل قائمة فحص قبل إطلاق مركبة: لا يكفي أن تعمل مرة واحدة؛ يجب أن تعمل في الحالات المتوقعة والحدية.',
      steps: ['اكتب ما يجب أن يفعله البرنامج.', 'حدد مدخلاً ونتيجة متوقعة.', 'اختبر حالة عادية وحالة حدية ومدخلاً غير صالح.', 'سجّل النتائج وأصلح السبب.'],
      pitfall: 'اختبار الحالة السهلة فقط. الأخطاء تظهر كثيراً عند القيم الفارغة والصفر والحد الأعلى.',
      challenge: 'اكتب ثلاث حالات اختبار لدالة الجمع أو التصنيف، مع النتيجة المتوقعة لكل حالة.'
    }
  })[topic.id] || {
    analogy: 'حوّل الفكرة إلى خطوات صغيرة يمكن تنفيذها ومراجعتها.',
    steps: ['حدد المطلوب.', 'حدد البيانات.', 'اكتب خطوات الحل.', 'اختبر النتيجة.'],
    pitfall: 'الانتقال إلى كتابة الكود قبل فهم المطلوب.',
    challenge: 'اكتب مثالاً صغيراً يوضح المفهوم ثم اشرح لماذا يعمل.'
  };

  function shell() {
    root.innerHTML = `
      <div class="pro-academy">
        <div class="pro-heading">
          <div><div class="eyebrow"><span class="eyebrow-line"></span><span>LEVEL UP // COSMIC ACADEMY</span></div><h1>${tr('أكاديمية البرمجة','Programming Academy')}</h1><p class="subtitle">${tr('منهج منظم يعلّمك التفكير البرمجي، أساسيات كل لغة، والتطبيق بمشاريع حقيقية.','A structured curriculum for computational thinking, language fundamentals, and real projects.')}</p></div>
          <div class="pro-global-progress"><strong id="proTotalDone">0</strong><span>${tr('درس مكتمل من أصل','lessons completed out of')} ${allLessons}</span><div class="pro-progress-track"><i id="proTotalBar"></i></div></div>
        </div>
        <div class="pro-banner"><div><span class="pro-banner-kicker">${tr('تعلم على مراحل','LEARN STEP BY STEP')}</span><h2>${tr('مهمتك القادمة: افهم كيف يفكر الحاسوب.','YOUR NEXT MISSION: THINK LIKE A COMPUTER.')}</h2><p>${tr('من أول متغير إلى مشروعك الأول: دروس تشرح الفكرة، تفكك الكود، تعطيك تحدياً، ثم تختبر فهمك. لا تحفظ الأوامر فقط؛ تعلّم لماذا تعمل.','From your first variable to your first project: understand the idea, read the code, solve a challenge, and check your understanding. Learn why it works, not just what to type.')}</p></div><div class="pro-banner-badge"><b>23</b><span>${tr('كوكباً تعليمياً','learning worlds')}</span></div></div>
        <div class="pro-stats"><article><span>${tr('المسارات','PATHS')}</span><strong>23</strong><small>${tr('لغة وتقنية','languages and tools')}</small></article><article><span>${tr('دروس المنهج','CURRICULUM')}</span><strong>${allLessons}</strong><small>${tr('درساً منظماً','structured lessons')}</small></article><article><span>${tr('دروسك المكتملة','COMPLETED')}</span><strong id="proStatDone">0</strong><small>${tr('محفوظة على هذا الجهاز','saved on this device')}</small></article><article><span>${tr('المسار الحالي','CURRENT PATH')}</span><strong id="proStatCurrent">Python</strong><small id="proStatCurrentPct">0% ${tr('مكتمل','complete')}</small></article></div>
        <div class="pro-layout">
          <aside class="pro-catalog panel">
            <div class="pro-catalog-title"><div><span class="section-kicker">${tr('اختر لغة','CHOOSE A LANGUAGE')}</span><h2>${tr('المسارات التعليمية','Learning paths')}</h2></div><span class="panel-count">23</span></div>
            <label class="pro-search"><span>⌕</span><input id="proSearch" type="search" placeholder="${tr('ابحث عن لغة...','Search languages...')}"></label>
            <div class="pro-filters" id="proFilters">${groups.map(g=>`<button class="${g.id==='all'?'active':''}" data-group="${g.id}">${isEnglish()?g.en:g.ar}</button>`).join('')}</div>
            <div class="pro-language-list" id="proLanguageList"></div>
            <div class="pro-catalog-note">ⓘ ${tr('لا تبدأ بكل اللغات معاً. ابدأ بمسار واحد وأنهِ أساسياته قبل الانتقال.','Do not start every language at once. Pick one path and finish its foundations first.')}</div>
          </aside>
          <div class="pro-main-column">
            <section class="pro-course-card panel" id="proCourseHeader"></section>
            <div class="pro-tabs" id="proTabs"><button class="active" data-tab="lessons">${tr('المنهج والدروس','Curriculum')}</button><button data-tab="projects">${tr('المشاريع','Projects')}</button><button data-tab="glossary">${tr('قاموس البرمجة','Glossary')}</button><button data-tab="roadmap">${tr('خارطة التعلم','Learning map')}</button></div>
            <section id="proLessonsTab" class="pro-content-grid"><div class="pro-outline panel"><div class="pro-section-heading"><div><span class="section-kicker">${tr('خطتك التعليمية','YOUR LEARNING PLAN')}</span><h2>${tr('منهج المسار','Course curriculum')}</h2></div><span class="panel-count" id="proLessonCount">12</span></div><div id="proLessonList" class="pro-lesson-list"></div></div><div class="pro-lesson-detail panel" id="proLessonDetail"></div></section>
            <section id="proProjectsTab" class="pro-extra-tab hidden"><div id="proProjects"></div></section>
            <section id="proGlossaryTab" class="pro-extra-tab hidden"><div id="proGlossary"></div></section>
            <section id="proRoadmapTab" class="pro-extra-tab hidden"><div id="proRoadmap"></div></section>
            <div class="pro-runtime-note" id="proRuntimeNote"></div>
          </div>
        </div>
      </div>`;
    bindEvents();
  }

  function renderProgress() {
    const done = doneCount();
    $('proTotalDone').textContent = done;
    $('proStatDone').textContent = done;
    $('proTotalBar').style.width = `${Math.round(done / allLessons * 100)}%`;
    $('proStatCurrent').textContent = langNow().name;
    $('proStatCurrentPct').textContent = `${percent(state.language)}% ${tr('مكتمل','complete')}`;
  }
  function renderCatalog() {
    const query = state.search.trim().toLowerCase();
    const filtered = courses.filter(c => (state.filter === 'all' || c.group === state.filter) && (!query || c.name.toLowerCase().includes(query) || c.summary.toLowerCase().includes(query)));
    $('proLanguageList').innerHTML = filtered.map(c => {
      const active = c.id === state.language;
      return `<button class="pro-language-item ${active?'active':''}" data-course="${c.id}"><span class="pro-language-icon">${c.icon}</span><span class="pro-language-copy"><strong>${esc(c.name)}</strong><small>${esc(isEnglish()?c.levelEn:c.level)} · ${percent(c.id)}% ${tr('مكتمل','done')}</small><i><b style="width:${percent(c.id)}%"></b></i></span><span class="pro-language-status">${completedFor(c.id).length===topics.length?'✓':active?'●':'›'}</span></button>`;
    }).join('') || `<div class="pro-no-results">${tr('لا توجد لغة مطابقة للبحث.','No matching language found.')}</div>`;
  }
  function renderHeader() {
    const c = langNow();
    $('proCourseHeader').innerHTML = `<div class="pro-course-top"><div class="pro-course-ident"><span class="pro-course-icon">${c.icon}</span><div><span class="section-kicker">${tr('المسار المحدد','SELECTED PATH')}</span><h2>${esc(c.name)}</h2><p>${esc(c.summary)}</p></div></div><span class="pro-level-pill">${isEnglish()?c.levelEn:c.level}</span></div><div class="pro-course-meta"><div><span>${tr('ماذا ستبني بها؟','WHAT IT IS USED FOR')}</span><p>${esc(c.use)}</p></div><div><span>${tr('طبيعة اللغة','LANGUAGE MODEL')}</span><p>${esc(c.typing)}</p></div></div><div class="pro-course-progress"><div><span>${tr('إنجاز المسار','PATH PROGRESS')}</span><b>${completedFor(c.id).length} / ${topics.length}</b></div><div class="pro-progress-track"><i style="width:${percent(c.id)}%"></i></div></div><div class="pro-special-note"><b>${tr('ما يميز هذه اللغة:','LANGUAGE FOCUS:')}</b> ${esc(c.distinct)}</div>`;
    $('proRuntimeNote').innerHTML = `<b>${tr('بيئة التشغيل:','RUNNING THE LANGUAGE:')}</b> ${esc(c.runtime)}<br><span>${tr('المختبر اختياري للتجربة؛ الدروس والتمارين والمشاريع هي أساس التعلم. بعض اللغات لا تعمل داخل صفحة GitHub Pages وتحتاج تثبيت بيئتها أو مترجمها على جهازك.','The code lab is optional practice; lessons, exercises, and projects are the core. Some languages cannot run inside GitHub Pages and require their own local runtime or compiler.')}</span>`;
  }
  function renderLessons() {
    $('proLessonCount').textContent = `${completedFor(state.language).length} / ${topics.length}`;
    $('proLessonList').innerHTML = topics.map((topic, index) => {
      const done = isDone(index), selected = index === state.lesson;
      return `<button class="pro-lesson-row ${selected?'selected':''} ${done?'done':''}" data-lesson-index="${index}"><span class="pro-lesson-number">${done?'✓':String(index+1).padStart(2,'0')}</span><span class="pro-lesson-name"><strong>${isEnglish()?topic.title[1]:topic.title[0]}</strong><small>${isEnglish()?topic.goal[1]:topic.goal[0]}</small></span><span class="pro-lesson-arrow">›</span></button>`;
    }).join('');
    renderLessonDetail();
  }
  function renderLessonDetail() {
    const c = langNow(), topic = topics[state.lesson];
    const passed = passedFor(c.id).includes(state.lesson), done = isDone(state.lesson);
    const practiced = Array.isArray(state.practiced[c.id]) && state.practiced[c.id].includes(state.lesson);
    const code = lessonSample(c, topic);
    const note = c.id === 'sql' && topic.id === 'loops' ? tr('ملاحظة خاصة: SQL تعالج مجموعات من الصفوف غالباً باستعلام واحد، ولا تستخدم حلقات بالطريقة المعتادة في لغات التطبيقات.','Special note: SQL usually works on sets of rows in a query rather than ordinary application-style loops.')
      : c.id === 'assembly' ? tr('تذكّر أن أمثلة Assembly مرتبطة بمعمارية x86-64 وبيئة Linux، وليست صياغة عامة لكل المعالجات.','Remember that these Assembly examples target x86-64 on Linux; assembly syntax differs by processor and platform.')
      : c.id === 'haskell' ? tr('هذه اللغة وظيفية نقية؛ تعلّم فصل الحسابات النقية عن الإدخال والإخراج الذي يستخدم IO.','Haskell is purely functional; learn to separate pure computation from IO effects.')
      : c.id === 'lua' ? tr('عند الانتقال إلى Roblox استخدم Luau ووثائق Roblox؛ بعض واجهات Lua القياسية لا تعمل بالطريقة نفسها داخل المحرك.','For Roblox, use Luau and Roblox documentation; some standard Lua APIs differ inside the engine.') : '';
    const whyLines = {
      start:tr('شغّل المثال وعدّل النص بنفسك. لاحظ أين تظهر النتيجة.','Run the example and change the text yourself. Observe where the result appears.'),
      syntax:tr('جرّب إضافة تعليق وغيّر ترتيب قوس أو فاصلة في نسخة تجريبية لتلاحظ كيف يحدد التركيب معنى الكود.','Add a comment, then change a bracket or comma in a disposable copy to see how syntax affects meaning.'),
      variables:tr('غيّر قيمة متغير واحد ثم أعد تشغيل البرنامج. اسأل نفسك: هل تحتاج هذه القيمة إلى عدد أم نص؟','Change one variable and run again. Ask yourself whether the value should be a number or text.'),
      input:tr('جرّب إدخال قيمة طبيعية ثم قيمة فارغة أو غير متوقعة. فكّر كيف ينبغي أن يتعامل معها البرنامج.','Try a normal input, then an empty or unexpected one. Decide how the program should handle it.'),
      operators:tr('احسب التعبير على الورق أولاً، ثم شغّله. أضف أقواساً لتوضيح ترتيب العمليات.','Evaluate the expression on paper first, then run it. Add parentheses to make precedence clear.'),
      conditions:tr('جرّب قيمة أقل من 50، ثم 50 بالضبط، ثم أكبر من 50. هذه حالات حدودية مهمة.','Try a value below 50, exactly 50, and above 50. These boundary cases matter.'),
      loops:tr('عدّل البداية والنهاية. جرّب أن تجعل الحلقة تنفذ ثلاث مرات بدلاً من خمس.','Change the start and end. Make the loop run three times instead of five.'),
      functions:tr('غيّر الدالة لتستقبل رقماً ثالثاً أو لتتعامل مع قيمة مختلفة. لا تنسَ اختبارها.','Extend the function to accept a third number or handle another value. Remember to test it.'),
      collections:tr('أضف عنصراً جديداً، ثم جرّب الوصول إليه. لاحظ هل الفهرس يبدأ من صفر أم واحد في هذه اللغة.','Add an item and access it. Notice whether indexing starts at zero or one in this language.'),
      modularity:tr('تخيل أن المشروع صار 20 ملفاً. حدد أين تضع منطق البيانات وأين تضع واجهة المستخدم.','Imagine the project grows to 20 files. Decide where data logic belongs and where the user interface belongs.'),
      debugging:tr('غيّر نتيجة متوقعة عمداً، ثم استخدم رسالة واضحة أو assertion لمعرفة أين فشل التوقع.','Intentionally change an expected result, then use a clear message or assertion to find the failed assumption.'),
      testing:tr('اكتب ثلاث حالات اختبار قبل البرمجة: حالة عادية، حالة حدية، ومدخل غير صالح.','Write three test cases before coding: a normal case, an edge case, and invalid input.')
    }[topic.id];
    const quizChoices = topic.choices[isEnglish()?1:0];
    const quizOrder = [0,1,2].map(offset => (offset + state.lesson) % 3);
    const explainer = lessonExplanation(c, topic);
    $('proLessonDetail').innerHTML = `<div class="pro-detail-top"><div><span class="section-kicker">${tr('الدرس','LESSON')} ${String(state.lesson+1).padStart(2,'0')} / 12</span><h2>${isEnglish()?topic.title[1]:topic.title[0]}</h2><p>${isEnglish()?topic.goal[1]:topic.goal[0]}</p></div><span class="pro-detail-state ${done?'done':''}">${done?tr('مكتمل','Completed'):tr('قيد التعلم','In progress')}</span></div><div class="pro-objective"><b>${tr('هدف الدرس','LEARNING GOAL')}</b><p>${isEnglish()?topic.goal[1]:topic.goal[0]}</p></div><div class="pro-explain-block"><h3>${tr('افهم الفكرة','Understand the idea')}</h3><p>${isEnglish()?topic.concept[1]:topic.concept[0]}</p><p>${esc(explainer)}</p>${note?`<div class="pro-language-tip"><b>${tr('انتبه:','NOTE:')}</b> ${note}</div>`:''}</div><div class="pro-example-block"><div class="pro-block-heading"><div><span class="section-kicker">${tr('مثال بلغة','EXAMPLE IN')} ${esc(c.name)}</span><h3>${tr('اقرأ المثال وافهمه','Read and understand the example')}</h3></div><button class="pro-copy-code" data-copy-code="${esc(topic.key)}">${tr('نسخ الكود','Copy code')}</button></div><pre class="pro-code-sample" dir="ltr"><code>${esc(code)}</code></pre><p class="pro-code-caption">${isEnglish()?'This is a learning example. Read it line by line, predict the result, then run it in the language’s own environment.':'هذا مثال تعليمي. اقرأه سطراً سطراً، وتوقع النتيجة، ثم شغّله في بيئة اللغة نفسها.'}</p><div class="pro-code-walkthrough"><b>${tr('كيف تقرأ المثال؟','HOW TO READ THE EXAMPLE')}</b><p>${codeWalkthrough(topic)}</p></div></div><div class="cosmic-deep-dive"><article><span>01 · ${tr('من الحياة إلى الكود','REAL WORLD')}</span><h3>${tr('تخيّلها بهذه الطريقة','Imagine it this way')}</h3><p>${esc(teachingGuide(topic).analogy)}</p></article><article><span>02 · ${tr('طريقة التفكير','THINKING STEPS')}</span><h3>${tr('حلّها خطوة خطوة','Solve it step by step')}</h3><ol>${teachingGuide(topic).steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></article><article><span>03 · ${tr('انتبه للخطأ','COMMON TRAP')}</span><h3>${tr('خطأ يقع فيه المبتدئون','A common beginner mistake')}</h3><p>${esc(teachingGuide(topic).pitfall)}</p></article></div><div class="pro-exercise"><div class="pro-exercise-heading"><span>✦</span><div><h3>${tr('تطبيقك بنفسك','Your own exercise')}</h3><small>${tr('لا تنسخ المثال كما هو؛ غيّره لتثبت أنك فهمته.','Do not just copy the example; modify it to prove you understand.')}</small></div></div><p>${isEnglish()?topic.goal[1]:topic.goal[0]}</p><div class="pro-exercise-task"><b>${tr('مهمتك الآن','YOUR MISSION')}</b><br>${esc(teachingGuide(topic).challenge)}<br><br><b>${tr('تلميح','HINT')}</b><br>${whyLines}</div><label>${tr('اكتب محاولتك البرمجية هنا','Write your code attempt here')}<textarea class="pro-notes cosmic-solution" id="proLessonSolution" rows="7" dir="auto" placeholder="${tr('اكتب الكود الذي حاولت بناءه. لا بأس إن لم يكتمل؛ المهم أن تشرح فكرتك وتراجعها.','Write the code you tried to build. It does not need to be finished; explain your idea and review it.')}"></textarea></label><div class="cosmic-self-review"><b>${tr('محطة التأكد من الفهم','UNDERSTANDING CHECKPOINT')}</b><p>${tr('علّم على كل عبارة بعد أن تنفذها فعلاً. هذا تقييم ذاتي، وليس فحصاً آلياً لصحة الكود.','Tick each item only after you have actually done it. This is a self-review, not an automatic code correctness test.')}</p>${reviewItems.map(([id,label])=>`<label><input type="checkbox" data-review="${id}" ${(Array.isArray(state.reviewed[lessonKey(c.id,state.lesson)])&&state.reviewed[lessonKey(c.id,state.lesson)].includes(id))?'checked':''}><span>${isEnglish()?({explain:'I can explain the idea in my own words.',predict:'I predicted the example output and explained why.',modify:'I wrote a change myself and understood its effect.'}[id]):label}</span></label>`).join('')}</div><p class="cosmic-save-hint">${tr('يُحفظ ما تكتبه على هذا الجهاز فقط. لن يرفع الموقع الحلول إلى خادم.','Your writing is saved on this device only. It is not uploaded to a server.')}</p></div><div class="pro-quiz"><div class="pro-quiz-title"><span>?</span><div><h3>${tr('اختبر فهمك','Check your understanding')}</h3><small>${tr('أجب لتتأكد من فهم المفهوم قبل اعتماد الدرس.','Answer to check your understanding before completing the lesson.')}</small></div></div><p>${isEnglish()?topic.quiz[1]:topic.quiz[0]}</p><div class="pro-quiz-choices">${quizOrder.map((originalIndex,displayIndex)=>`<button class="pro-quiz-option" data-choice="${originalIndex}"><b>${String.fromCharCode(65+displayIndex)}</b><span>${esc(quizChoices[originalIndex])}</span></button>`).join('')}</div><div class="pro-quiz-feedback" id="proQuizFeedback"></div><button class="pro-check-answer" id="proCheckAnswer">${tr('تحقق من الإجابة','Check answer')}</button></div><div class="pro-lesson-footer"><button class="pro-prev" id="proPrev" ${state.lesson===0?'disabled':''}>${tr('الدرس السابق','Previous lesson')}</button><div><button class="pro-complete" id="proComplete" ${(passed&&practiceReady())||done?'':'disabled'}>${done?tr('✓ تم إكمال الدرس','✓ Lesson completed'):tr('اعتماد الدرس كمكتمل','Mark lesson complete')}</button><button class="pro-next" id="proNext">${state.lesson===topics.length-1?tr('عرض المشاريع','View projects'):tr('الدرس التالي','Next lesson')} ←</button></div></div>`;
    const solutionEl = $('proLessonSolution');
    if (solutionEl) solutionEl.value = state.solutions?.[lessonKey(c.id,state.lesson)] || '';
    const noteEl = $('proLessonNotes');
    if (noteEl) noteEl.value = state.notes?.[`${c.id}_${state.lesson}`] || '';
    if (passed) showQuizFeedback(true, true);
  }
  function codeWalkthrough(topic) {
    const lines = {
      start:tr('ابدأ بتحديد التعليمة التي تعرض النتيجة. النص بين علامات الاقتباس قيمة نصية، وأمر الإخراج يرسلها إلى نافذة النتائج.','Find the instruction that displays the result. The quoted text is a string value, and the output command sends it to the result window.'),
      syntax:tr('لاحظ الكلمات المحجوزة وعلامات نهاية الجمل وحدود الكتل. هذه التفاصيل تختلف بين اللغات؛ لا تنقل أقواس لغة إلى لغة أخرى دون فهم قواعدها.','Notice reserved words, statement endings, and block boundaries. These details differ by language; do not transfer punctuation from one language to another without checking its rules.'),
      variables:tr('يتم إنشاء اسم للبيانات ثم إسناد قيمة إليه. قارن نوع كل قيمة: نص، عدد صحيح، أو عدد عشري. اطبع القيم لتتأكد مما خزّنته.','A name is created and assigned a value. Compare the type of each value: text, integer, or decimal. Display the values to confirm what was stored.'),
      input:tr('اقرأ القيمة أولاً، ثم عالجها أو تحقق منها، وبعدها اعرض النتيجة. بعض اللغات تعيد الإدخال كنص حتى لو كتبت رقماً.','Read the value first, process or validate it, then display the result. Some languages return input as text even when the user types a number.'),
      operators:tr('حدد القيم التي تدخل في التعبير، ثم حدد العملية التي تربطها. المقارنة تعطي true أو false؛ أما العملية الحسابية فتعطي قيمة رقمية.','Identify the values in the expression and the operator joining them. A comparison returns true or false; arithmetic returns a numeric value.'),
      conditions:tr('يتم تقييم الشرط أولاً. إذا تحقق، ينفذ البرنامج الفرع الأول؛ وإذا لم يتحقق ينتقل إلى else. جرّب القيمة الفاصلة نفسها لاكتشاف أخطاء المقارنة.','The condition is evaluated first. If true, the first branch runs; otherwise execution moves to else. Test the exact boundary value to catch comparison mistakes.'),
      loops:tr('حدد من أين يبدأ التكرار، وما الشرط الذي يسمح باستمراره، وما الذي يغيّر العداد أو الحالة. هذه الأجزاء الثلاثة تمنع كثيراً من أخطاء الحلقات.','Identify where repetition starts, the condition that continues it, and what changes the counter or state. These three parts prevent many loop bugs.'),
      functions:tr('تعريف الدالة يحدد اسمها ومدخلاتها. return يعيد النتيجة عند وجوده. استدعاء الدالة يمرر القيم الفعلية ويبدأ تنفيذ مهمتها.','The function definition specifies its name and inputs. return sends a result when present. Calling the function passes actual values and starts its work.'),
      collections:tr('لاحظ كيف تُجمع عدة قيم في بنية واحدة، ثم كيف تصل إلى عنصر باستخدام فهرس أو مفتاح. لا تفترض أن طريقة الفهرسة متطابقة في كل اللغات.','Notice how multiple values are grouped in one structure, then accessed by an index or key. Do not assume indexing works the same in every language.'),
      modularity:tr('الفكرة هي نقل الجزء ذي المسؤولية الواضحة إلى وحدة يمكن استيرادها أو استدعاؤها. هذا يقلل تكرار الكود ويسهّل الاختبار.','The idea is to place a clearly responsible part in a module that can be imported or called. This reduces duplication and makes testing easier.'),
      debugging:tr('الاختبار أو assertion يقارن النتيجة الفعلية بما تتوقعه. إذا لم تتطابقا، توقف عند هذه النقطة وافحص القيم الوسيطة.','A test or assertion compares the actual result with the expected result. If they differ, stop there and inspect intermediate values.'),
      testing:tr('ابدأ بمتطلب واضح، ثم نفّذ جزءاً صغيراً واختبره. سجّل نتيجة كل حالة اختبار، وأصلح السبب قبل إضافة ميزة جديدة.','Start with a clear requirement, implement a small part, and test it. Record each test result and fix the cause before adding another feature.')
    };
    return lines[topic.id] || '';
  }

function lessonExplanation(c, topic) {
    const notes = {
      python:{start:'Python تقرأ الملف وتنفّذ التعليمات بالترتيب. المسافات البادئة تحدد حدود الكتل.',variables:'أسماء المتغيرات حساسة لحالة الأحرف. استخدم أسماء تصف المعنى مثل total بدلاً من x عندما يكون ذلك أوضح.',input:'input() يعيد نصاً دائماً؛ حوّل النص إلى int أو float قبل إجراء حساب رقمي.',collections:'list مرتبة وقابلة للتعديل، tuple مرتبة غير قابلة للتعديل، dict تربط المفاتيح بالقيم، وset تحفظ قيماً فريدة.'},
      javascript:{start:'JavaScript تنفذ في محرك مثل V8 أو محرك المتصفح. الكود في المتصفح يستطيع التفاعل مع الصفحة عبر DOM.',variables:'const يمنع إعادة إسناد الاسم لكنه لا يجعل محتوى object أو array غير قابل للتعديل.',input:'prompt مثال تعليمي للمتصفح. في تطبيقات حقيقية قد تأتي البيانات من نموذج HTML أو واجهة API.',collections:'Array للقوائم، Object للخصائص، وMap عندما تحتاج مفاتيح من أنواع مختلفة.'},
      java:{start:'يترجم javac المصدر إلى bytecode تشغله JVM. لذلك تحتاج JDK للبناء وJVM للتشغيل.',variables:'int للأعداد الصحيحة وdouble للعشرية وboolean للمنطق وString للنصوص.',input:'Scanner أداة تعليمية شائعة لقراءة المدخلات من الطرفية.',collections:'المصفوفة طولها ثابت، بينما ArrayList تتسع عند إضافة عناصر.'},
      c:{start:'المترجم يحوّل المصدر إلى ملف تنفيذي. ملف الرأس stdio.h يعلن دوال الإدخال والإخراج.',variables:'اختر النوع والحجم المناسبين. استخدم %d مع int و%f مع float و%s مع النصوص في printf.',input:'scanf يحتاج عنوان المتغير باستخدام & في حالات مثل int. تحقق من قيمة الإرجاع عند كتابة برامج أكثر موثوقية.',collections:'المصفوفة تخزن عناصر متجاورة من النوع نفسه؛ C لا تحفظ طولها تلقائياً داخل المصفوفة.'},
      cpp:{start:'C++ تُترجم إلى برنامج تنفيذي. ابدأ بالمكتبات القياسية قبل كتابة هياكل بياناتك بنفسك.',variables:'افهم الفرق بين القيمة والمرجع، واستخدم const عندما لا تنوي تغيير القيمة.',input:'std::getline تقرأ السطر كاملاً، بينما cin >> تقرأ حتى المسافة.',collections:'std::vector خيار افتراضي مناسب لكثير من القوائم الديناميكية، وstd::string للنصوص.'},
      csharp:{start:'.NET SDK يوفر أدوات البناء والتشغيل وإدارة المشاريع. dotnet run يبني ويشغّل مشروعك.',variables:'الأنواع مثل int وdouble وstring واضحة، وvar يستنتج النوع من القيمة ولا يحوله إلى نوع ديناميكي.',input:'Console.ReadLine تعيد string أو null؛ حوّلها مع int.TryParse عند قراءة رقم من المستخدم.',collections:'استخدم List<T> لقائمة قابلة للتوسع وDictionary<TKey,TValue> للبحث بالمفتاح.'},
      go:{start:'go run يبني ويشغّل الملف مباشرة للتجربة. المشاريع الأكبر تستخدم go.mod لإدارة الوحدة والاعتماديات.',variables:':= تصريح مختصر داخل الدوال، أما var فيمكن استخدامه مع تصريح واضح.',input:'fmt.Scan مناسب للأمثلة البسيطة؛ استخدم bufio.Scanner لقراءة أسطر أطول.',collections:'slice مرنة وتشير إلى جزء من مصفوفة، وmap تربط مفتاحاً بقيمة.'},
      rust:{start:'Cargo يدير المشاريع والحزم والاختبارات. ابدأ بمشروع cargo بدلاً من ملف منفصل في التعلم الطويل.',variables:'let ثابت الإسناد افتراضياً، وmut يسمح بالتغيير. النوع غالباً يستنتجه المترجم.',input:'read_line يضيف النص إلى String قابلة للتغيير ويعيد Result؛ يجب التعامل مع احتمال فشل القراءة.',collections:'Vec قائمة قابلة للنمو. المراجع والاستعارة تحدد كيف تتشارك أجزاء البرنامج الوصول إلى البيانات.'},
      swift:{start:'Swift يمكن تجربتها عبر سطر الأوامر، أما تطبيقات Apple فتُبنى عادةً في Xcode.',variables:'let ثابت وvar متغير. Swift تستنتج النوع غالباً لكن يمكنك كتابته صراحة.',input:'readLine يعيد String اختيارية؛ if let يتحقق من وجودها قبل استخدامها.',collections:'Array وDictionary وSet هياكل أساسية. القيمة الاختيارية Optional قد تكون nil.'},
      kotlin:{start:'Kotlin/JVM تُترجم إلى bytecode، وتُستخدم مع Gradle في كثير من المشاريع.',variables:'val لا يسمح بإعادة الإسناد وvar يسمح. String? تعني أن القيمة قد تكون null.',input:'readLine قد تعيد null؛ عامل ?: يحدد قيمة بديلة عند غياب الإدخال.',collections:'listOf تنشئ قائمة للقراءة فقط من خلال الواجهة، وmutableListOf لقائمة قابلة للتغيير.'},
      php:{start:'PHP تعمل غالباً على الخادم وتنتج HTML أو JSON. خادم التطوير مفيد أثناء التعلم.',variables:'تبدأ أسماء المتغيرات بعلامة $. النصوص يمكن أن تستخدم اقتباساً مفرداً أو مزدوجاً بقواعد مختلفة.',input:'readline مناسب لبرامج الطرفية. بيانات الويب تأتي من طلب HTTP ويجب التحقق منها.',collections:'المصفوفة في PHP يمكن أن تكون قائمة رقمية أو خريطة مفاتيح وقيم.'},
      ruby:{start:'Ruby تشغّل السكربت من خلال مفسرها. Rails إطار عمل منفصل مبني باستخدام Ruby.',variables:'لا تكتب نوع المتغير مسبقاً. أسماء المتغيرات المحلية غالباً تبدأ بحرف صغير أو underscore.',input:'gets تقرأ السطر مع محرف نهاية السطر، وchomp يزيل محرف نهاية السطر.',collections:'Array لقائمة مرتبة وHash للأزواج key/value، وEnumerable يوفر عمليات مثل map وselect.'},
      typescript:{start:'المترجم tsc يفحص الأنواع ثم يحول TypeScript إلى JavaScript. المتصفح لا ينفذ الأنواع مباشرة.',variables:'النوع يساعد أثناء التطوير، لكنه لا يتحقق تلقائياً من البيانات القادمة من الإنترنت عند التشغيل.',input:'نوع prompt هو string أو null؛ تحقق من null وحوّل القيمة وتحقق منها قبل الحساب.',collections:'استخدم type أو interface لوصف شكل الكائن، وT[] أو Array<T> لتمثيل قائمة عناصر.'},
      sql:{start:'أنت لا تشغّل برنامجاً تقليدياً، بل ترسل استعلاماً إلى نظام إدارة قاعدة بيانات مثل SQLite أو PostgreSQL.',variables:'الاستعلام يستخدم قيماً وأسماء أعمدة ومعاملات. لا تدمج نص المستخدم مباشرة في SQL؛ استخدم parameterized queries.',input:'التطبيق يرسل قيمة المعامل إلى قاعدة البيانات. علامة المعامل تختلف بحسب النظام والمكتبة.',collections:'الجدول مجموعة صفوف وأعمدة. العلاقات بين الجداول تُعبّر بالمفاتيح الأساسية والخارجية.'},
      r:{start:'R تنفّذ الأوامر في Console ويمكن حفظها في سكربت لإعادة التحليل نفسه.',variables:'السهم <- شائع للإسناد. الكائن قد يكون متجهاً يحتوي أكثر من قيمة.',input:'readline يقرأ نصاً؛ حوّله إلى رقم مع as.numeric عند الحاجة وتحقق من NA.',collections:'vector لنوع متجانس غالباً، list قد تجمع أنواعاً مختلفة، وdata.frame جدول أعمدة.'},
      matlab:{start:'MATLAB بيئة تفاعلية للحسابات العددية. كل سكربت .m يمكن تشغيله من Current Folder أو الطرفية.',variables:'المصفوفات أساسية في MATLAB. استخدم ; لمنع عرض النتيجة تلقائياً في نافذة الأوامر.',input:'input مع الخيار s يقرأ النص. دون s يحاول قراءة تعبير عددي.',collections:'المصفوفات تبدأ فهرستها من 1. استخدم الأقواس الدائرية للوصول إلى عنصر.'},
      dart:{start:'Dart يمكن تشغيلها كبرنامج طرفية، وFlutter يستخدم Dart لبناء واجهات متعددة المنصات.',variables:'النوع ثابت، وfinal يمنع إعادة الإسناد بعد أول قيمة، وconst للقيم المعروفة وقت الترجمة.',input:'stdin.readLineSync يعيد String?؛ عامل ?? يوفر قيمة بديلة عند null.',collections:'List وMap وSet هي المجموعات الرئيسية؛ توجد نسخ قابلة وغير قابلة للتعديل.'},
      scala:{start:'Scala 3 تستخدم غالباً sbt أو Scala CLI لإدارة البناء والتشغيل.',variables:'val هو الاختيار المعتاد للقيم غير المتغيرة، وvar للحالات التي تحتاج تعديلها.',input:'StdIn.readLine يقرأ من الطرفية. في تطبيقات JVM توجد خيارات أخرى للتعامل مع الملفات والواجهات.',collections:'List وVector وMap مجموعات شائعة؛ ابدأ بالمجموعات غير القابلة للتعديل.'},
      haskell:{start:'GHC يترجم Haskell، وGHCi بيئة تفاعلية لتجربة التعبيرات مباشرة.',variables:'التعريفات تربط اسماً بتعبير، والقيم غير قابلة للتغيير. الأنواع يمكن استنتاجها.',input:'العملية getLine لها أثر IO، لذلك تستخدم داخل do block مع main.',collections:'القوائم متجانسة النوع. عالجها عادةً باستخدام recursion أو map أو filter أو fold.'},
      lua:{start:'Lua مفسرة وخفيفة. Roblox تستخدم Luau، وهي مشتقة ومتوافقة جزئياً مع Lua مع إضافات وقيود محرك اللعبة.',variables:'استخدم local للمتغيرات المحلية حتى لا تنشئ متغيرات عامة دون قصد.',input:'io.read مناسب لتطبيقات الطرفية، لكنه ليس أسلوب إدخال Roblox؛ في Roblox تتعامل مع أحداث وواجهات.',collections:'table تمثل القائمة والقاموس. فهرسة القوائم التقليدية تبدأ غالباً من 1.'},
      assembly:{start:'Assembly مرتبطة بمعمارية المعالج والمجمّع ونظام التشغيل. لا يوجد ملف واحد يعمل على كل الأجهزة.',variables:'السجلات صغيرة وسريعة، لكن سعتها ثابتة. انتبه إلى الفرق بين القيمة الموجودة في السجل والعنوان الموجود في الذاكرة.',input:'الإدخال يتطلب استدعاء نظام أو واجهة بيئة التشغيل. تعلّم اتفاقية الاستدعاء قبل بناء برنامج تفاعلي.',collections:'المصفوفة منطقة ذاكرة متجاورة؛ تستخدم العناوين والإزاحات للوصول إلى عناصرها.'},
      cobol:{start:'COBOL يصف البرنامج بأقسام واضحة، ثم ينفذ الإجراءات في PROCEDURE DIVISION.',variables:'PICTURE تحدد نوع الحقل وشكله وعدد خاناته. راجع حجم الحقل قبل إجراء حسابات مالية.',input:'ACCEPT يقرأ قيمة من بيئة التشغيل أو الجهاز، بينما DISPLAY يعرض نتيجة.',collections:'OCCURS يعرّف جدولاً من عناصر متكررة، والسجلات تجمع حقولاً تحت مستوى واحد.'},
      fortran:{start:'gfortran يحول المصدر إلى برنامج. استخدم Fortran 90 أو أحدث للتعلم بصياغة حديثة.',variables:'implicit none يجبرك على تعريف المتغيرات، ويمنع إنشاء متغير غير مقصود بسبب خطأ إملائي.',input:'READ يقرأ القيم من وحدة الإدخال. تأكد من أن نوع البيانات وشكل الإدخال متطابقان.',collections:'المصفوفات قوية في Fortran ويمكن أن تكون متعددة الأبعاد. الفهرسة الافتراضية تبدأ من 1.'}
    };
    const entry = notes[c.id]?.[topic.id];
    return entry || tr('اربط المفهوم بقواعد هذه اللغة وأنواعها وأدواتها. اقرأ المثال، وتأكد من فهم سبب استخدام كل تعليمة قبل الانتقال.','Relate this concept to the language rules, types, and tools. Read the example and understand why each instruction is used before moving on.');
  }
  function showQuizFeedback(correct, restore=false) {
    const feedback = $('proQuizFeedback'); if (!feedback) return;
    const topic = topics[state.lesson];
    feedback.className = `pro-quiz-feedback visible ${correct?'correct':'wrong'}`;
    feedback.textContent = correct
      ? `${tr('إجابة صحيحة.','Correct.')} ${isEnglish()?topic.why[1]:topic.why[0]}`
      : tr('ليست الإجابة الصحيحة. اقرأ الشرح وحاول مرة أخرى.','That is not correct. Review the lesson and try again.');
    if (correct) { $('proComplete').disabled = !practiceReady(); }
  }
  function completeCurrent() {
    const c = langNow();
    if (!passedFor(c.id).includes(state.lesson)) return;
    if (!practiceReady()) return;
    const list = completedFor(c.id);
    if (!list.includes(state.lesson)) list.push(state.lesson);
    state.completed[c.id] = list;
    save(); renderProgress(); renderCatalog(); renderHeader(); renderLessons();
  }
  function selectCourse(id) {
    if (!courses.some(c => c.id === id)) return;
    state.language = id; state.lesson = 0; save(); renderAll();
  }
  function selectLesson(index) {
    if (!Number.isInteger(index) || index < 0 || index >= topics.length) return;
    state.lesson = index; save(); renderLessons();
    $('proLessonDetail').scrollIntoView({behavior:'smooth', block:'start'});
  }
  function switchTab(name) {
    document.querySelectorAll('#proTabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));
    $('proLessonsTab').classList.toggle('hidden',name!=='lessons');
    $('proProjectsTab').classList.toggle('hidden',name!=='projects');
    $('proGlossaryTab').classList.toggle('hidden',name!=='glossary');
    $('proRoadmapTab').classList.toggle('hidden',name!=='roadmap');
    if(name==='projects') renderProjects();
    if(name==='glossary') renderGlossary();
    if(name==='roadmap') renderRoadmap();
  }
  function renderProjects() {
    const c = langNow(); const list = projects[c.id] || defaultProjects;
    $('proProjects').innerHTML = `<div class="pro-extra-heading"><div><span class="section-kicker">${tr('من الفكرة إلى برنامج يعمل','FROM IDEA TO WORKING SOFTWARE')}</span><h2>${tr('مشاريع تبني بها خبرتك','Projects that build your skills')}</h2><p>${tr('لا تنسخ الحل النهائي. قسّم المشروع إلى خطوات، واكتب كل جزء بنفسك، ثم اختبره.','Do not copy a finished solution. Break the project into steps, write each part yourself, then test it.')}</p></div></div><div class="pro-project-grid">${list.map((p,i)=>{const id=`${c.id}_${i}`,checked=Array.isArray(state.projects[id])?state.projects[id]:[];const steps=[tr('اكتب المتطلبات وحدد المدخلات والمخرجات.','Write requirements and identify inputs and outputs.'),tr('قسّم العمل إلى وظائف أو وحدات صغيرة.','Break the work into small functions or modules.'),tr('اكتب النسخة الأولى وشغّلها.','Write the first version and run it.'),tr('اختبر الحالات العادية والحدية وأصلح الأخطاء.','Test normal and edge cases, then fix bugs.')];return `<article class="pro-project-card"><div class="pro-project-top"><span>${tr(p[0]==='مبتدئ'?'مبتدئ':p[0]==='متوسط'?'متوسط':'متقدم',p[0]==='مبتدئ'?'Beginner':p[0]==='متوسط'?'Intermediate':'Advanced')}</span><b>${i+1}/3</b></div><h3>${esc(p[1])}</h3><p>${esc(p[2])}</p><div class="pro-project-steps">${steps.map((step,j)=>`<label><input type="checkbox" data-project="${id}" data-step="${j}" ${checked.includes(j)?'checked':''}><span>${step}</span></label>`).join('')}</div><div class="pro-project-progress"><i style="width:${checked.length/steps.length*100}%"></i></div><small>${checked.length}/4 ${tr('خطوات مكتملة','steps complete')}</small></article>`;}).join('')}</div><div class="pro-project-advice">${tr('نصيحة: اكتب وصف المشروع بنفسك في ملف README، وأضف لقطات شاشة أو أمثلة تشغيل. المشروع الجيد يشرح المشكلة والحل وطريقة التجربة.','Tip: Write your own README, add screenshots or run examples, and explain the problem, solution, and how to try it.')}</div>`;
  }
  function renderRoadmap() {
    const stations = [
      ['🚀','المحطة 01','التفكير الحاسوبي','حل المشكلة قبل كتابة الكود: افهم المطلوب، قسّمه، حدّد المدخلات والمخرجات، ثم اكتب خطوات الحل.','لا تبدأ بالسطر الأول من الكود. ابدأ بسؤال: ما المشكلة التي أحاول حلها؟','python'],
      ['🛰️','المحطة 02','قواعد اللغة والبيانات','تعلّم كيف تكتب التعليمة، وتخزّن قيمة، وتختار النوع المناسب، وتقرأ البيانات وتعرضها.','اسم واضح ونوع مناسب يجعلان الكود أسهل في القراءة والتصحيح.','javascript'],
      ['🌌','المحطة 03','التحكم في سير البرنامج','استخدم الشروط لاتخاذ القرار، والحلقات لتكرار العمل، وتعلّم كيف تتجنب الحلقات غير المنتهية.','ارسم مسار التنفيذ على ورقة قبل أن تجرب الحالات المعقدة.','python'],
      ['🧬','المحطة 04','الدوال وهياكل البيانات','قسّم الحل إلى وظائف صغيرة، واجمع القيم داخل قوائم أو خرائط أو هياكل مناسبة للغة.','كل دالة جيدة لها مسؤولية مفهومة ومدخلات ومخرجات واضحة.','java'],
      ['🔭','المحطة 05','هندسة البرمجيات والاختبار','تعلم تقسيم الملفات، قراءة الأخطاء، اختبار الحالات الطبيعية والحدية، وتوثيق ما بنيته.','المبرمج المحترف لا يكتفي بأن يعمل البرنامج مرة؛ يتأكد من سلوكه في حالات مختلفة.','cpp'],
      ['🪐','المحطة 06','بناء مشروع ونشره','حوّل المعرفة إلى مشروع قابل للاستخدام، نظّم مستودع Git، اكتب README، وانشر نسخة يمكن للآخرين تجربتها.','اختر مشروعاً صغيراً ينهيه المستخدم، ثم وسّعه تدريجياً.','javascript']
    ];
    $('proRoadmap').innerHTML = `<div class="cosmic-roadmap-head"><span class="section-kicker">THE FLIGHT PLAN · 0 → BUILDER</span><h2>${tr('خارطة رحلتك من الصفر إلى بناء المشاريع','Your route from zero to building projects')}</h2><p>${tr('البرمجة ليست حفظ 23 لغة. إنها طريقة تفكير ثم أدوات مختلفة. اتبع هذه المحطات بالترتيب، واختر لغة واحدة كبداية.','Programming is not memorizing 23 languages. It is a way of thinking, then different tools. Follow these stations in order and choose one language to begin.')}</p></div><div class="cosmic-roadmap-grid">${stations.map((st,i)=>`<article class="cosmic-station"><div class="cosmic-station-top"><span>${st[0]}</span><small>${st[1]}</small></div><h3>${st[2]}</h3><p>${st[3]}</p><div class="cosmic-station-note">${st[4]}</div><button data-roadmap-course="${st[5]}">${tr('افتح المسار المقترح','Open suggested path')} <b>↗</b></button></article>`).join('')}</div><div class="cosmic-roadmap-footer"><b>✦ ${tr('قاعدة الأكاديمية','ACADEMY RULE')}</b><p>${tr('أنهِ المفهوم، اكتب محاولتك، راجعها، ثم اختبر فهمك. لا توجد شهادة سريعة أو وعد بالاحتراف بمجرد إنهاء الدروس؛ المهارة تأتي من التدريب والمشاريع والتغذية الراجعة.','Understand the concept, write your attempt, review it, then test your knowledge. There is no instant certificate or promise of mastery just for finishing lessons; skill comes from practice, projects, and feedback.')}</p></div>`;
  }

  function renderGlossary() {
    $('proGlossary').innerHTML = `<div class="pro-extra-heading"><div><span class="section-kicker">${tr('مصطلحات ستقابلها دائماً','TERMS YOU WILL SEE OFTEN')}</span><h2>${tr('قاموس البرمجة','Programming glossary')}</h2><p>${tr('احفظ المعنى من خلال استخدام المصطلح في درس ومشروع، لا بمجرد حفظ ترجمته.','Learn terms by using them in lessons and projects, not by memorizing translations alone.')}</p></div></div><div class="pro-glossary-grid">${glossary.map(g=>`<article><b>${g[0]}</b><strong>${isEnglish()?g[0]:g[1]}</strong><p>${isEnglish()?g[0]+': a core programming term.':g[2]}</p></article>`).join('')}</div>`;
  }
  function renderAll() {
    $('proSearch').value = state.search;
    document.querySelectorAll('#proFilters button').forEach(b=>b.classList.toggle('active',b.dataset.group===state.filter));
    renderProgress(); renderCatalog(); renderHeader(); renderLessons();
    switchTab('lessons');
  }
  function bindEvents() {
    $('proSearch').addEventListener('input',e=>{state.search=e.target.value;renderCatalog();});
    $('proFilters').addEventListener('click',e=>{const b=e.target.closest('[data-group]');if(!b)return;state.filter=b.dataset.group;document.querySelectorAll('#proFilters button').forEach(x=>x.classList.toggle('active',x===b));renderCatalog();});
    $('proLanguageList').addEventListener('click',e=>{const b=e.target.closest('[data-course]');if(b)selectCourse(b.dataset.course);});
    $('proLessonList').addEventListener('click',e=>{const b=e.target.closest('[data-lesson-index]');if(b)selectLesson(Number(b.dataset.lessonIndex));});
    $('proTabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)switchTab(b.dataset.tab);});
    $('proRoadmapTab').addEventListener('click',e=>{const b=e.target.closest('[data-roadmap-course]');if(!b)return;selectCourse(b.dataset.roadmapCourse);switchTab('lessons');document.getElementById('proCourseHeader')?.scrollIntoView({behavior:'smooth',block:'start'});});
    $('proLessonDetail').addEventListener('click',e=>{
      const choice=e.target.closest('[data-choice]');
      if(choice){document.querySelectorAll('.pro-quiz-option').forEach(b=>b.classList.toggle('chosen',b===choice));return;}
      const copy=e.target.closest('[data-copy-code]');
      if(copy){const topic=topics[state.lesson];const code=lessonSample(langNow(),topic);navigator.clipboard?.writeText(code).then(()=>{copy.textContent=tr('تم النسخ ✓','Copied ✓');}).catch(()=>{copy.textContent=tr('حدد الكود وانسخه','Select and copy');});return;}
      if(e.target.closest('#proCheckAnswer')){const selected=document.querySelector('.pro-quiz-option.chosen');if(!selected){$('proQuizFeedback').className='pro-quiz-feedback visible wrong';$('proQuizFeedback').textContent=tr('اختر إجابة أولاً.','Choose an answer first.');return;}const correct=Number(selected.dataset.choice)===topics[state.lesson].answer;if(correct){const list=passedFor(state.language);if(!list.includes(state.lesson))list.push(state.lesson);state.passed[state.language]=list;save();}showQuizFeedback(correct);return;}
      if(e.target.closest('#proComplete')){completeCurrent();return;}
      if(e.target.closest('#proPrev')){selectLesson(Math.max(0,state.lesson-1));return;}
      if(e.target.closest('#proNext')){if(state.lesson===topics.length-1){switchTab('projects');$('proProjectsTab').scrollIntoView({behavior:'smooth',block:'start'});}else selectLesson(state.lesson+1);return;}
    });
    $('proLessonDetail').addEventListener('input',e=>{
      if(e.target.id==='proLessonNotes'){state.notes=state.notes||{};state.notes[`${state.language}_${state.lesson}`]=e.target.value;save();}
      if(e.target.id==='proLessonSolution'){state.solutions=state.solutions||{};state.solutions[lessonKey(state.language,state.lesson)]=e.target.value;save();const passed=passedFor(state.language).includes(state.lesson);$('proComplete').disabled=!(passed&&practiceReady());}
    });
    $('proLessonDetail').addEventListener('change',e=>{
      const review=e.target.closest('[data-review]');
      if(review){const key=lessonKey(state.language,state.lesson);const list=Array.isArray(state.reviewed[key])?state.reviewed[key]:[];state.reviewed[key]=review.checked?[...new Set([...list,review.dataset.review])]:list.filter(x=>x!==review.dataset.review);save();const passed=passedFor(state.language).includes(state.lesson);$('proComplete').disabled=!(passed&&practiceReady());}
    });
    $('proProjectsTab').addEventListener('change',e=>{const box=e.target.closest('[data-project]');if(!box)return;const id=box.dataset.project;const step=Number(box.dataset.step);const list=Array.isArray(state.projects[id])?state.projects[id]:[];state.projects[id]=box.checked?[...new Set([...list,step])]:list.filter(x=>x!==step);save();renderProjects();});
  }
  const observer = new MutationObserver(()=>{if(root.querySelector('.pro-academy')){const currentTab=document.querySelector('#proTabs button.active')?.dataset.tab||'lessons';shell();renderAll();switchTab(currentTab);}});
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  shell(); renderAll();
})();
