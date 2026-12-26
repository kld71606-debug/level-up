# LEVEL UP — Programming Academy

LEVEL UP is a responsive Arabic/English programming learning platform. It includes **23 learning paths** with a structured 12-lesson curriculum per path, language-specific explanations and examples, knowledge checks, project roadmaps, a programming glossary, and browser-local progress tracking.

## Included learning paths

Python, JavaScript, Java, C, C++, C#, Go, Rust, Swift, Kotlin, PHP, Ruby, TypeScript, SQL, R, MATLAB, Dart, Scala, Haskell, Lua, Assembly, COBOL, and Fortran.

## Learning structure

Each learning path follows the same educational progression, adapted to the language:

1. Runtime, setup, and first program
2. Syntax and comments
3. Variables and data types
4. Input and output
5. Operators and expressions
6. Conditions and decisions
7. Loops and repetition
8. Functions and decomposition
9. Collections and data structures
10. Modules, packages, and libraries
11. Errors and debugging
12. Testing and project planning

Lessons include a learning objective, concept explanation, language-specific note, real syntax example, a task to complete yourself, and a knowledge-check question. A lesson can be marked complete after answering its quiz correctly and confirming that you attempted its exercise. Projects have checklists saved locally.

## Run locally in VS Code

1. Extract the ZIP file.
2. Open the `level-up` folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.
4. Select **أكاديمية البرمجة / Programming Academy** from the sidebar.

No `npm install` or build process is required.

## Important: where code runs

The main focus of this edition is teaching, not an in-browser compiler. Code examples are language-specific and intended to be read and run in the appropriate environment. Install the relevant toolchain for each language: Python, Node.js for JavaScript, JDK for Java, GCC/Clang for C/C++, .NET for C#, Go, Rust, Xcode/Swift, Android Studio/Kotlin, PHP, Ruby, TypeScript compiler or a web build tool, SQLite/PostgreSQL for SQL, R/RStudio, MATLAB or Octave where compatible, Dart/Flutter, Scala CLI or sbt, GHC for Haskell, Lua or Roblox Studio for Luau, NASM plus a matching x86-64 environment for the Assembly examples, GnuCOBOL, or gfortran.

Some examples are teaching fragments rather than complete applications and are labelled by the language/runtime they assume. Assembly examples specifically target NASM x86-64 on Linux. Lua examples are standard Lua; Roblox uses Luau and Roblox APIs. SQL syntax may vary slightly between database products.

## Publish with GitHub Pages

1. Create a **Public** repository on GitHub.
2. Upload all files in this folder to the repository root: `index.html`, `styles.css`, `app.js`, `academy-pro.css`, `academy-pro.js`, and `README.md`.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. The site will appear at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Progress and privacy

Lesson completion, quiz passes, project checklists, and lesson notes are stored in `localStorage` in the current browser. They are not uploaded to a server and do not automatically sync between devices. Do not enter passwords, API keys, or other secrets in lesson notes.

## Project files

- `index.html` — app structure and navigation
- `styles.css` — main dashboard styling
- `app.js` — dashboard tasks, XP, achievements, and language toggle
- `academy-pro.css` — advanced academy styling
- `academy-pro.js` — 23 curricula, lessons, quizzes, projects, glossary, and progress tracking
