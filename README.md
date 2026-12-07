Business Lab
A daily learning app for VCE Business Management Units 3 and 4, built at Ballarat Clarendon College.

Open the app: https://YOUR-USERNAME.github.io/business-lab/

What it covers
47 lessons covering all of Units 3 and 4, in study-design order:

Unit 3 AOS 1: Business foundations (Lessons 1–8)
Unit 3 AOS 2: Human resource management (Lessons 9–22)
Unit 3 AOS 3: Operations management (Lessons 23–31)
Unit 4 AOS 1: Reviewing performance – the need for change (Lessons 32–38)
Unit 4 AOS 2: Implementing change (Lessons 39–47)
Command terms (describe, explain, compare, evaluate, etc.) are taught within the lessons, as each one becomes relevant.

How it works
Each lesson takes about 15 minutes. It teaches a concept, then checks understanding with multiple-choice, single-word, sorting and short written questions.
A wrong answer comes back later in the same lesson.
A lesson is mastered at 80% on first attempts, which unlocks the next lesson.
Mastered questions return in a daily review (up to 20 items), spaced out over the following weeks.
Extra practice draws only from mastered lessons.
Written answers are self-checked against a model answer and do not count towards mastery.
Progress and privacy
Progress is saved only on the student's own device, in the browser. There are no accounts and no data is sent anywhere. Clearing browser data, or using a different device or browser, starts afresh. "Reset my progress" on the home screen clears it deliberately.

The app works offline once it has been opened, and can be added to a phone's home screen.

Files
File	Purpose
index.html	Page that loads the app
style.css	Layout and appearance
lessons.js	All lesson content
app.js	App engine (lessons, mastery, review)
sw.js	Offline support and updates
manifest.json, icon-192.png, icon-512.png	Home-screen installation
Updating
Edit or replace lessons.js and/or app.js.
Increase CONTENT_VERSION in lessons.js.
Change CACHE in sw.js to match, e.g. business-lab-v1.1.0.
Upload the changed files. GitHub replaces files with the same name.
Students' progress is kept across updates, as long as the storage key in app.js (businesslab_v1) and existing lesson and question IDs stay the same.

Notes
Questions and explanations are original. They are informed by the VCE Business Management Study Design and VCAA examination reports, and do not reproduce VCAA material. This app is not produced or endorsed by the VCAA.

Current version: 1.0.0
