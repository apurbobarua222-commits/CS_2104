/* CS 2104 Prep: lessons part 2 — software engineering, Git, containers, databases and Flask, data science and ML. */
(function (CS) {
  'use strict';
  const R = String.raw;
  const topic = CS._topic;

  Object.assign(CS.MIS, {
    'req-vague': { t: 'Accepting a requirement that cannot be tested', fix: 'A testable requirement names a measurable condition: "checkout in 30 seconds or fewer across 95% of orders".', alt: '"Easy", "pleasant", "fast and modern" cannot fail a test, so they are not testable requirements.' },
    'brooks': { t: 'Thinking more people always means faster delivery', fix: 'Brooks\'s Law: adding people to a late project makes it later (ramp-up time and more communication paths).', alt: 'Nine people cannot make a baby in one month; new people must first be taught by the people already behind.' },
    'cohesion-coupling': { t: 'Mixing up cohesion and coupling', fix: 'High cohesion: a class contains only what belongs to its one purpose. Tight coupling: classes depend heavily on each other (bad).', alt: 'Cohesion is about what is INSIDE one class; coupling is about the strings BETWEEN classes.' },
    'test-level': { t: 'Mixing up the levels of testing', fix: 'Unit: one piece alone. Integration: pieces that each passed now work together. Regression: re-test what the change could affect. Acceptance: does it meet the user\'s needs?', alt: 'Zoom levels: unit is a single brick, integration is the wall, acceptance is the house the customer moves into.' },
    'refactor-behavior': { t: 'Calling a behavior change "refactoring"', fix: 'By definition refactoring changes internal structure and preserves observable behavior.', alt: 'If a user could notice the difference, it is not refactoring; it is a change (or a bug).' },
    'maint-type': { t: 'Mixing up the kinds of maintenance', fix: 'Corrective: fix a bug. Adaptive: adapt to a changed environment (new OS, API). Perfective: improve or add features. Preventive: restructure before it becomes a problem.', alt: 'Ask what triggered the change: a bug (corrective), the world around it (adaptive), a wish (perfective), or a future risk (preventive).' },
    'rollback': { t: 'Debugging under pressure instead of rolling back', fix: 'If a fresh deploy lines up with the problem, roll it back first, then find the root cause without time pressure.', alt: 'Stop the bleeding first, then diagnose.' },
    'devops-tool': { t: 'Defining DevOps as a tool or a job title', fix: 'DevOps is a cultural and organizational movement bringing development and operations together; CI/CD and cloud tooling support it.', alt: 'A pipeline is something DevOps teams use, not what DevOps is.' },
    'debug-first': { t: 'Starting a debug session in the wrong place', fix: 'Start at what changed most recently and log the actual values that reach the failing code.', alt: 'Bugs that appear right after a change are almost always caused by that change.' },
    'inclusive': { t: 'Mixing up permanent, temporary and situational limitations', fix: 'Permanent: e.g. one arm. Temporary: e.g. a broken arm. Situational: e.g. holding a baby in one arm.', alt: 'Ask whether the limitation goes away when the situation changes. If yes, situational.' },
    'commit-a-new': { t: 'Thinking git commit -a adds new files', fix: '-a stages modified and deleted files that are ALREADY TRACKED. New (untracked) files need git add first.', alt: 'Git only auto-stages files it already knows about; a brand-new file is a stranger.' },
    'stage-commit': { t: 'Forgetting that only staged changes are committed', fix: 'git add puts changes in the staging area; git commit records exactly what is staged.', alt: 'Staging is packing the box; committing is sealing it. Anything left on the table is not shipped.' },
    'push-pull': { t: 'Mixing up push and pull', fix: 'git pull brings the remote\'s new commits to you; git push sends your commits to the remote.', alt: 'Pull = download, push = upload.' },
    'branch-switch': { t: 'Expecting branch changes to appear on another branch', fix: 'A commit on one branch does not change the files on another until you merge.', alt: 'Branches are parallel timelines; switching shows you the other timeline exactly as it was.' },
    'append-overwrite': { t: 'Mixing up > and >>', fix: '> replaces the file with the command\'s output; >> appends to the end of it.', alt: 'One arrow overwrites, two arrows add on.' },
    'cd-up': { t: 'Using the wrong path to go up a directory', fix: 'cd .. moves to the parent directory. cd . stays put; cd / goes to the root.', alt: 'Two dots = one level up.' },
    'docker-terms': { t: 'Mixing up Dockerfile, image and container', fix: 'Dockerfile = source code for an image; image = usable executable built from it; container = a running instance of an image.', alt: 'Recipe → baked cake mix → the cake in the oven right now.' },
    'port-shared': { t: 'Thinking two containers can share one host port', fix: 'Only one program can listen on a host port at a time; the second docker run fails. Docker does not pick a new port for you.', alt: 'A host port is a single parking space: the second car has to go elsewhere.' },
    'port-formula': { t: 'Getting the personal port formula wrong', fix: 'Port = (6 × last 4 digits of your student ID) + 1024.', alt: 'Multiply first, then add 1024.' },
    'pod-autoupdate': { t: 'Expecting a running pod to pick up a new image by itself', fix: 'A running pod does not pull a new image on its own. Redeploy in CS Launch (or update the deployment).', alt: 'Pushing to the registry only puts the new box on the shelf; someone has to swap it in.' },
    'k8s-roles': { t: 'Mixing up Deployment, Service, Ingress and Secret', fix: 'Deployment keeps a pod running; Service gives a steady address (load balancer); Ingress maps the web address to the Service; Secret stores the registry login.', alt: 'Deployment = the manager who keeps a worker on shift; Service = the phone extension; Ingress = the front desk; Secret = the key card.' },
    'container-data': { t: 'Expecting data saved in a container to last', fix: 'A container\'s files start fresh from the image after a restart or redeploy. Keep important data outside the container.', alt: 'Containers are disposable: like a hotel room that is reset between guests.' },
    'http-code': { t: 'Misreading an HTTP status code', fix: '2xx worked, 3xx moved, 4xx the request has a problem (404 not found, 403 forbidden), 5xx the server has a problem.', alt: 'On Discovery, a 403 usually means you are off campus without the VPN.' },
    'sql-injection': { t: 'Joining user input into SQL text', fix: 'Use ? placeholders: the value is passed separately and treated as data, never as SQL.', alt: 'With a placeholder, "Robert\'); DROP TABLE goals;--" is just a strange goal name.' },
    'sql-order': { t: 'Getting the SQL clause order or sort direction wrong', fix: 'SELECT … FROM … WHERE … ORDER BY …; ORDER BY is ascending (A→Z, small→large) unless you write DESC.', alt: 'WHERE filters rows before ORDER BY sorts what is left.' },
    'sql-keywords': { t: 'Inventing SQL syntax', fix: 'Reading columns is SELECT col1, col2 FROM table. Adding a row is INSERT INTO table (cols) VALUES (…).', alt: 'SELECT says which columns; FROM says which table. There is no GET or IN for this.' },
    'commit-missing': { t: 'Forgetting conn.commit()', fix: 'Changes from INSERT stay uncommitted until conn.commit(). Closing without committing discards them.', alt: 'execute() writes in pencil; commit() writes in ink.' },
    'tuple-one': { t: 'Passing a single value instead of a one-item tuple', fix: 'The parameters must be a sequence: (text,) with a trailing comma. (text) is just text in parentheses.', alt: 'Python needs the comma to know you mean a tuple.' },
    'flask-rebuild': { t: 'Thinking a Flask page needs a rebuild to show new data', fix: 'Flask runs the route on every visit, so reloading the page shows new rows. Rebuilding was needed for the generated static page.', alt: 'A generated page is a printed flyer; a Flask page is printed fresh for each visitor.' },
    'render-template': { t: 'Misreading what render_template does', fix: 'It fills the template with the data you pass and returns the finished HTML to the browser. It does not save files or touch the database.', alt: 'render_template is a mail merge: template + values → one page, sent right away.' },
    'flash-db': { t: 'Treating flash messages as stored data', fix: 'flash shows a short note once on the next page (kept in the session cookie). The database is the permanent record.', alt: 'flash is a sticky note for the next page; it falls off after one read.' },
    'nginx-flask': { t: 'Mixing up NGINX and Flask', fix: 'NGINX hands out fixed files and runs none of your code. Flask runs your Python for each request.', alt: 'NGINX is a librarian handing out the same book; Flask is a writer producing a fresh page for each reader.' },
    'datatype': { t: 'Classifying a data type wrongly', fix: 'Numerical: continuous (measurements) or discrete (counts). Categorical: nominal (no order) or ordinal (has an order).', alt: 'Class year, T-shirt size and 1–5 ratings have an order: ordinal. Species and major do not: nominal.' },
    'nan-meaning': { t: 'Misreading NaN', fix: 'NaN marks a missing value: the information was not recorded.', alt: 'NaN is an empty cell with a label on it, not a strange number.' },
    'hidden-missing': { t: 'Trusting a missing-value check that finds nothing', fix: 'Text like "N/A", "none" or "-" hides missing values from isna(). Replace them with NaN, then handle them.', alt: 'isna() only sees true blanks; a cell that says "none" looks full to the computer.' },
    'drop-fill': { t: 'Mixing up drop and fill', fix: 'Drop removes the rows (or columns) with missing values; fill replaces the missing values. Filling with "unknown" keeps the rows and makes the gap clear.', alt: 'Drop throws the card away; fill writes something on the blank line.' },
    'dropna-save': { t: 'Forgetting to save a cleaning step', fix: 'df.dropna() returns a new DataFrame. Write df = df.dropna() to keep the result.', alt: 'Cleaning without saving is like editing a copy and then printing the original.' },
    'mean-median': { t: 'Using the mean when outliers are present', fix: 'The mean is pulled toward outliers; the median (middle value) is not.', alt: 'Nine $300K houses and one $5M mansion: mean $770K, median $300K.' },
    'std-meaning': { t: 'Misreading the standard deviation', fix: 'Standard deviation measures spread around the mean; a larger std means more spread out.', alt: 'Same mean, larger std: the values are scattered further from the center.' },
    'corr-cause': { t: 'Treating correlation as causation', fix: 'Two things moving together may share a hidden third cause (a confounding variable).', alt: 'Ice cream sales and shark attacks both rise in hot weather.' },
    'chart-pick': { t: 'Choosing the wrong chart', fix: 'Histogram: spread of one number. Box plot: spread and outliers across groups. Scatter: two numbers. Bar: categories. Line: change over time.', alt: 'Start from the question the chart must answer, then pick the chart.' },
    'line-category': { t: 'Drawing a line chart across categories', fix: 'A line suggests change over an ordered axis. Species or islands are categories, so use a bar chart.', alt: 'A line between Adelie and Gentoo implies something "in between" them, which does not exist.' },
    'hist-bins': { t: 'Misreading histogram bins', fix: 'More bins = narrower bars and more of them; the data is the same.', alt: 'Bins are buckets. More buckets, each one smaller.' },
    'ml-ai': { t: 'Mixing up AI, ML and deep learning', fix: 'AI ⊃ machine learning ⊃ deep learning. ML is one way AI creates information from data.', alt: 'Russian dolls: deep learning inside ML inside AI.' },
    'supervised': { t: 'Mixing up supervised and unsupervised learning', fix: 'Supervised data has labels (classification, regression). Unsupervised data has none (clustering).', alt: 'Supervised = learning with an answer key.' },
    'task-type': { t: 'Mixing up classification, regression and clustering', fix: 'Classification predicts a category; regression predicts a number; clustering finds groups without labels.', alt: 'Which group? → classification. How much? → regression. What groups exist? → clustering.' },
    'label-feature': { t: 'Mixing up features and the label', fix: 'Features are the inputs (measurements). The label is the answer to predict (species).', alt: 'Label = the column you want to guess.' },
    'model-role': { t: 'Mixing up what each model does', fix: 'Naive Bayes: probabilities. Decision tree: yes/no questions. k-NN: copy the label of the k most similar. Random forest: many trees vote. Linear regression: line for a number. k-means: groups without labels.', alt: 'Say each model\'s one-line description out loud; the slides gave exactly one line each.' },
    'knn-k': { t: 'Using the wrong neighbors in k-NN', fix: 'Look at the k closest examples only and take a majority vote.', alt: 'k-NN asks its k nearest neighbors, not the whole town and not just the next-door neighbor.' },
    'kmeans-labels': { t: 'Thinking k-means uses or predicts labels', fix: 'k-means never sees labels, so its clusters may not match species. It is not judged by test accuracy.', alt: 'k-means groups by distance only; it has no idea what a species is.' },
    'kmeans-step': { t: 'Forgetting the k-means update step', fix: 'After assigning points, move each center to the average of its points; repeat until centers stop moving.', alt: 'Assign, average, repeat.' },
    'gini-pure': { t: 'Misreading Gini impurity', fix: 'Gini = 1 − Σpᵢ². 0 means pure (all samples one class); higher means more mixed.', alt: 'Gini measures messiness. A perfectly sorted box scores 0.' },
    'bayes-flip': { t: 'Flipping a conditional probability', fix: 'P(word | spam) divides by spam messages; P(spam | word) divides by messages with the word. Bayes\' theorem converts one into the other.', alt: 'Read the bar as "given" and look only inside the given group.' },
    'bayes-prior': { t: 'Computing the prior wrongly', fix: 'P(spam) = spam messages / all messages.', alt: 'The prior is how common the class is before you read any words.' },
    'nfl': { t: 'Believing one model is always best', fix: 'No Free Lunch: model choice depends on the data and the problem. Try several and test on held-out data.', alt: 'There is no universal best tool; there is a best tool for this job.' },
    'scaling': { t: 'Forgetting to scale for distance-based models', fix: 'k-NN and k-means use distance: scale columns first so large numbers (rent) do not drown out small ones (bedrooms).', alt: 'A difference of $500 would swamp a difference of 2 bedrooms on the same ruler.' },
    'prec-recall': { t: 'Swapping precision and recall', fix: 'Precision: when the model says yes, how often is it right? Recall: of all the real yeses, how many did it find?', alt: 'Precision looks down the "predicted yes" column; recall looks along the "actual yes" row.' },
    'fp-fn': { t: 'Swapping false positives and false negatives', fix: 'False positive: predicted positive, actually negative. False negative: predicted negative, actually positive.', alt: 'The second word is the prediction; "false" means the prediction was wrong.' },
    'accuracy-mislead': { t: 'Trusting accuracy on imbalanced data', fix: 'If 95% of emails are ham, always guessing ham scores 95% but catches no spam. Look at the confusion matrix.', alt: 'A broken smoke alarm that never rings is "right" on every day without a fire.' },
    'overfit': { t: 'Misreading train versus test scores', fix: 'High on training, low on test = overfitting (memorized, high variance). Low on both = underfitting (too simple, high bias).', alt: 'A student who memorized last year\'s answers aces the practice test and fails the new one.' },
    'test-on-train': { t: 'Evaluating on the training data', fix: 'Always test classifiers and regression models on data they did not train on.', alt: 'Grading a student with the exact questions they studied tells you nothing.' },
    'cv': { t: 'Misreading k-fold cross-validation', fix: 'Each fold serves as the test set once while the other k−1 folds train; average the k scores.', alt: 'Everyone takes one turn sitting out as the examiner.' },
    'proba-cols': { t: 'Reading predict_proba columns in the wrong order', fix: 'The columns follow classifier.classes_ (here ham, then spam). Each row adds up to 1; the bigger number is the prediction.', alt: 'Check the header (classes_) before reading the numbers.' },
    'embed-words': { t: 'Thinking embeddings compare words', fix: 'Embeddings capture meaning: sentences with similar meanings score high even with no shared words. Word counts only see shared words.', alt: '"Claim your free prize now" and "You have won a cash reward" share no words but mean nearly the same.' },
    'cosine-length': { t: 'Thinking cosine similarity measures distance or length', fix: 'Cosine similarity compares direction; a longer vector in the same direction still scores 1.', alt: 'Two arrows pointing the same way agree, however long they are.' },
    'tsne-axes': { t: 'Reading meaning into t-SNE axes', fix: 't-SNE squeezes many numbers into 2; neighbors stay close but the axes have no meaning.', alt: 'A meaning map is like a seating chart: who sits near whom matters, not the row numbers.' },
    'apikey-repo': { t: 'Keeping an API key where Git can see it', fix: 'Store the key in a private file in your home folder (e.g. ~/.arc_api_key), never in code, notebooks, screenshots or the repo.', alt: 'If it is in the project folder, one careless git add publishes it.' }
  });

  // ---------------------------------------------------------------- s1
  topic('s1', { subject: 'se', title: 'Software engineering concepts', weight: 2.2, sources: 'Week 7 slides; Week 7 Canvas module Knowledge Checks 1–14; Week 10 review "Software Engineering Module: Key Concepts"; final practice Q35–Q50',
    pitfalls: ['Refactoring never changes observable behavior.', 'Adding people to a late project makes it later (Brooks\'s Law).', 'Holding a baby in one arm is a situational limitation.'],
    concepts: [
      { id: 's1.what', title: 'What software engineering is', body: R`
**Software engineering** is the disciplined, engineering-style approach to **specifying, designing, building, testing and maintaining** software. Code is only one part: most of the effort happens before the first line (requirements, design) and after it ships (testing, maintenance, evolution).

The building analogy (McConnell, Code Complete): a **doghouse** (low stakes), a **production house** (proven reusable plan, efficient but rigid) and a **custom house** (unique requirements, costly, flexible, slow).

~~~text
1968  "Software engineering" named at the NATO conference, Garmisch (the "software crisis")
2001  Agile Manifesto (17 practitioners, Snowbird, Utah)
2009  "DevOps" coined (Patrick Debois, DevOpsDays Ghent)
Today AI-assisted development: LLMs as coding collaborators
~~~

The **14 concepts** of the Week 7 module: requirements engineering, SE management, architecture & design, construction, configuration management & version control, testing/V&V, secure development, debugging, refactoring, DevOps, software operations, maintenance & evolution, quality/QA, and human–computer interaction.

:::tip AI story of Week 7: implementation is shifting toward **supervision**: verification and validation grow in importance as coding agents write more of the code.
`, alt: 'Building software is like building a house, not like writing an essay. Someone has to decide what to build, draw the plans, build it, inspect it, and keep fixing the roof for years after people move in.' },
      { id: 's1.req', title: 'Requirements and project management', body: R`
**Requirements** say what the system must do. A good one is **testable**: you could check it against the finished system.

:::exam Final practice Q49: of the campus food-app requirements, only **"A returning user can complete checkout in 30 seconds or fewer, measured across 95% of orders"** can be tested. "Easy to use", "pleasant", "fast and modern" cannot.

**SMART** requirement checks include **Agreed upon** (Q50); the other letters are commonly Specific, Measurable, Realistic and Time-bound.

**Management**:

- **Agile**: deliver in small iterations, welcome changing requirements, value working software and customer collaboration over rigid up-front planning (KC2). **Waterfall** is the rigid, phase-by-phase opposite.
- **Brooks's Law** (Q48): adding people to an already-late project **tends to make it even later**, because new people need ramp-up time and every person adds communication paths.
- A 2026 mapping study found LLMs in project management are best used **as a candidate to check under human oversight, not as verified evidence that a plan is sound** (KC2).
`, alt: 'A requirement is a promise you can check. If you cannot imagine a test that would fail when the promise is broken, it is a wish, not a requirement.' },
      { id: 's1.design', title: 'Architecture, design and construction', body: R`
- **High cohesion**: a class contains only what is relevant to its one purpose; anything extraneous moves into its own class (final practice Q47). Good.
- **Tight coupling**: classes depend heavily on each other's internals, so changing one breaks another. Bad.
- **GenAI design trade-off** (KC3): energy cost **varies significantly by which model you use and how capable a response you need**.

**Construction** is more than typing code: tests, readability and review are part of it. Code that compiles, has no tests and only its author can read has **finished only the coding step**.

**Configuration management** is the broader practice of managing baselines, builds, releases and change control across every artifact, **with version control as one part of it** (KC5). It is not "just another name for Git".
`, alt: 'Cohesion: does everything in this drawer belong together? Coupling: how many strings tie this drawer to the others? You want tidy drawers and few strings.' },
      { id: 's1.test', title: 'Testing, debugging and refactoring', body: R`
**Test levels** (KC7):

- **Unit testing**: one piece in isolation.
- **Integration testing**: modules that each passed their own tests **work correctly together** (final practice Q43).
- **Regression testing**: after a change, tests focused on the code the change could affect, to catch unintended side effects.
- **Acceptance testing**: does the system meet the user's needs?

**CrowdStrike (2024)**: about 8.5 million Windows systems crashed after a content update that **expected 20 input fields but got 21**, causing an out-of-bounds memory read (KC7). A testing failure.

**Debugging** (KC8): checkout silently fails for carts with more than 9 items right after a teammate changed the quantity field to a fixed-width input. Strongest first step: **check the width/character limit on that field and log what value checkout actually receives for a two-digit quantity** (Q41). Start at what changed. **Rubber duck debugging** works because explaining the problem out loud step by step often surfaces the fix. AI debugging trend: **adoption rising while trust in AI output is falling**.

**Refactoring** (KC9): changing internal structure while **preserving observable behavior**. If behavior changes, it is not refactoring (Q40). A sign it is time: **duplicated logic in too many places to update easily**.
`, alt: 'Testing asks "does it work?" at different zoom levels. Debugging asks "why not?", starting where things changed. Refactoring asks "can I make it cleaner without anyone noticing a difference?"' },
      { id: 's1.ops', title: 'Security, DevOps, operations, maintenance and quality', body: R`
- **Secure development** applies **throughout the entire life cycle**, requirements through maintenance (KC6). The National Public Data breach exposed billions of records because **sensitive data was not encrypted at rest** (Q42).
- **DevOps** is **a cultural and organizational movement bringing development and operations together**, with CI/CD and cloud tooling supporting it, not defining it (KC10). One of its key aspects: **Infrastructure as Code (IaC)**. AI in DevOps pipelines is still **early-stage** ("very early endeavors").
- **Operations**: DevOps is the culture that makes fast, safe operations possible; operations is the day-to-day discipline of running the system (KC11). Response times creeping up and duplicate charges right after a checkout deploy? **Roll back the deploy first, then investigate the root cause without time pressure** (Q39).
- **Maintenance types** (KC12): **corrective** (fix a bug), **adaptive** (the phone OS changed and an old camera-permissions API stopped working, Q38), **perfective** (improve), **preventive** (restructure a module before it becomes a problem).
- **Quality assurance**: systematic activities **across the entire life cycle** to establish, evaluate and improve quality (KC13). CrowdStrike and the NPD breach were both **quality failures** in the full sense, one a testing failure and one a security failure (Q36–Q37).
- **DORA research**: elite performers are far more likely to use **trunk-based development**; delivery performance drops as branch lifespan increases (Q44).
`, alt: 'Think of a restaurant. Security is locking the cash drawer every day, not just at inspection. DevOps is the kitchen and the front of house working as one team. Maintenance is fixing what broke, adapting to new suppliers, improving the menu, and replacing the old fryer before it catches fire.' },
      { id: 's1.hci', title: 'Human–computer interaction and inclusive design', body: R`
**Microsoft's Inclusive Design** framework describes limitations as:

- **Permanent**: e.g. one arm.
- **Temporary**: e.g. an arm injury.
- **Situational**: e.g. **a new parent holding a baby in one arm while trying to use their phone** (final practice Q35).

Designing for one group helps all three.

**Usability evaluation** (KC14):

- **Usability inspection**: **experts review an interface and predict problems, without recruiting users.**
- **Usability testing**: real users try tasks. **A/B testing**: compare two versions with real traffic. **Field data**: observe real use.
- **Google PageSpeed Insights** produces its Performance, Accessibility, Best Practices and SEO scores by running **Lighthouse**.
`, alt: 'Ask "does this limitation go away when the situation changes?" Put the baby down and both hands are free again: situational.' }
    ] });

  // ---------------------------------------------------------------- s2
  topic('s2', { subject: 'se', title: 'Git and the command line', weight: 1.3, sources: 'Week 7 slides, Week 7 Peer+ Q1–Q2, git cheat sheet; Week 8 slide 15 (curl, >); Week 10 review 2 and 4; final practice Q29, Q33, Q34, Q45, Q96',
    pitfalls: ['«git commit -a» never includes brand-new files.', '«>» overwrites a file; «>>» appends.', 'Pull before you start working; push to share.'],
    concepts: [
      { id: 's2.cli', title: 'Command-line basics', body: R`
- «cd ..» moves **up one directory** to the parent (final practice Q96). «cd .» stays put; «cd /» goes to the root; «cd ~» goes home.
- «ls -a» lists **hidden** files too: names starting with a dot, like «.gitignore».
- «pwd» prints where you are; «mkdir W6» makes a folder.
- **Redirection**: «command > file» sends the output into a file, **replacing** it; «command >> file» **appends** (Q29). «|» pipes output into another command; «<» reads input from a file.
- «curl URL» fetches a web page from the command line (Week 8); «curl -X GET URL» names the HTTP method (GET is the default).

~~~bash
python3 IrisDataStats.py > iris_output.txt        # save the output (Week 11)
echo ".venv/" >> .gitignore                      # add one line to the end (Week 9)
curl https://…/requirements.txt > requirements.txt
pip install -r requirements.txt
~~~

**sys.argv** (Week 10 review): the list of command-line arguments; «sys.argv[0]» is the script name, and every argument arrives as a **string**, so convert numbers with «int()».
`, alt: 'One arrow (>) is a firehose that replaces whatever was in the bucket. Two arrows (>>) add water on top of what is already there.' },
      { id: 's2.flow', title: 'The Git workflow', body: R`
**Git** is a **distributed** version control system: every teammate has a full local repository with the whole history, and pushes to and pulls from a shared remote (git.cs.vt.edu in this course).

~~~bash
git clone <path to repository>    # copy the remote repo to your machine (once)
git pull                          # get the latest changes BEFORE you start working
git add index.html                # stage a change
git commit -m "Describe change"   # record the staged snapshot locally
git push                          # share your commits with the remote
git status                        # when in doubt: what is staged, modified, untracked
git log                           # the commit history
~~~

:::exam Final practice Q34 shows a local repo at commit 1 and a remote at commit 2 (which adds «new.txt»). «git status» says "Your branch is behind 'origin/main' by 1 commit". The command that makes the local tree match the remote is **«git pull»**.

**Why Git beats emailing zip files** (Q45): it keeps **a tracked history of every change, plus an explicit flag when two people's changes conflict, instead of a silent overwrite**. It does not choose the "best" version or remove the need to communicate.
`, alt: 'Four places a change can be: your working folder, the staging area (a packing box), your local history (sealed boxes), and the remote (the shared warehouse). add, commit and push move the change one place to the right; pull brings new boxes from the warehouse to you.' },
      { id: 's2.track', title: 'Tracked files, commit -a and .gitignore', body: R`
A file is **tracked** once it has been added and committed. A new file is **untracked** until you «git add» it.

:::exam Week 7 Peer+ Q1 / final practice Q33: you create «about.html», add a link to it in the already-tracked «index.html», then run «git commit -a -m "Add about page"» and «git push». The link is **broken**: «-a» stages modified **tracked** files (index.html) but **not** the new untracked about.html.

- «git reset [file]» unstages a file but keeps your changes. «git diff» shows unstaged changes; «git diff --staged» shows staged ones.
- **.gitignore** is a hidden file listing files or patterns to leave out of the repo (logs, data files, config, «.DS_Store», «.venv/»). Config files are often user-specific; sharing your IDE config can break a teammate's setup.

:::warn Being in .gitignore keeps a file out of Git, but **not** out of your editor or AI coding agent (Week 9). Keep secrets outside the project folder entirely.
`, alt: 'Git keeps a guest list. -a means "update everyone on the guest list who changed". A brand-new file is not on the list yet, so it is left at the door until you git add it.' },
      { id: 's2.branch', title: 'Branches and merging', body: R`
A **branch** is a separate line of development: for a new feature, a bug fix, or exploring an idea. Teams branch, test, then **merge** (with formatting checks, tests and code review).

~~~bash
git switch -c redesign        # create a branch named redesign and switch to it
git commit -a -m "Retitle"    # this commit exists only on redesign
git switch main               # back to main: files look the way main has them
git merge redesign            # bring redesign's commits into main
git branch                    # list branches; * marks the current one
~~~

:::exam Week 7 Peer+ Q2: on main, «<title>Home</title>». You switch to a new branch, change it to "New Home", commit, then switch back to main. VS Code shows **Home**: the change lives only on the redesign branch until it is merged.

- «git stash» temporarily saves uncommitted changes so you can switch branches.
- Branch discipline: name branches clearly, merge deliberately, and do not rename a branch mid-flight without telling the team.
- DORA: long-lived feature branches hurt delivery; elite teams favour **trunk-based development** (short-lived branches merged often).

:::warn Do not run Git commands you do not understand, even if an LLM suggests them. Mistakes can be rolled back, but careless fixes dig a deeper hole.
`, alt: 'Branches are parallel universes. Changing the title in the redesign universe does nothing to the main universe until you merge the two.' }
    ] });

  // ---------------------------------------------------------------- s3
  topic('s3', { subject: 'se', title: 'Containers, HTTP and Kubernetes', weight: 1, sources: 'Week 8 slides and Peer+ Q1–Q2; Week 9 Day 3 slides; Week 10 review 5; final practice Q26–Q28',
    pitfalls: ['Two containers cannot use the same host port.', 'A running pod does not pull a new image by itself: Redeploy.', 'Data saved inside a container is lost when the pod restarts.'],
    concepts: [
      { id: 's3.docker', title: 'Dockerfile, image, container', body: R`
A **container** is a standard unit of software that **packages code and all its dependencies** so it runs the same everywhere. Why: path dependencies, software versions and environment variables differ between machines; containers are encapsulated, portable, lightweight and fast.

~~~text
Docker Hub     an open-source container registry (NGINX, Node.js, Python images)
Dockerfile     the SOURCE CODE for a Docker image
Docker image   a usable executable built from a Dockerfile (like compiled code)
Container      a running instance of an image (like code in execution)
~~~

:::exam Week 8 Peer+ Q1 / final practice Q26: Dockerfile = source code; image = usable executable built from it; container = running instance of the image.

**NGINX** ("engine X") is a web server: it listens for HTTP requests and replies with **static files** (HTML, CSS, images). Its default web root in the official image is «/usr/share/nginx/html», and it listens on port **80** inside the container.

~~~docker
FROM nginx
COPY site-content/ /usr/share/nginx/html/
~~~
`, alt: 'A Dockerfile is a recipe, the image is the cake mix in a sealed box made from that recipe, and a container is a cake actually baking. You can bake many cakes from one box design.' },
      { id: 's3.ports', title: 'Ports and docker run', body: R`
rlogin is shared, so each student picks a personal port: **(6 × last 4 digits of your student ID) + 1024**. ID ending 5432 → 33616.

~~~bash
docker build -t my-webserver .
docker run --rm -d -p 127.0.0.1:<YOUR_PORT>:80 --name web my-webserver
docker ps            # PORTS must show 127.0.0.1:<YOUR_PORT>->80/tcp
curl localhost:<YOUR_PORT>
~~~

- «-p HOST:CONTAINER» forwards your port on rlogin to port 80 inside the container.
- «127.0.0.1:» makes it IPv4-only; without it the page can load forever.
- "Name in use" or "address in use"? «docker rm -f web», or stop the old Flask server.

:::exam Week 8 Peer+ Q2: two classmates on the same rlogin machine both run «docker run -d -p 15256:80 nginx». **The second command fails**: only one program can listen on a host port at a time. Docker does not quietly pick another port, and the second does not replace the first.
`, alt: 'The host port is a door number on the outside of the building; port 80 is the room inside the container. Two tenants cannot share the same outside door number.' },
      { id: 's3.http', title: 'HTTP and status codes', body: R`
Every page you open is **one request and one response**:

~~~text
Request:   GET /index.html
           Host: <pid>.discovery.cs.vt.edu
Response:  200 OK
           <html> … your page … </html>
~~~

The status code's first digit tells the story: **2** worked, **3** moved, **4** the request has a problem, **5** the server has a problem.

~~~text
200 OK                    the request succeeded
301 Moved Permanently     new location in the Location: field
400 Bad Request           the server did not understand the request
403 Forbidden             refused; on Discovery: off campus without the VPN
404 Not Found             the document is not on this server
505 HTTP Version Not Supported
~~~

:::tip A 403 on your Discovery site: connect to eduroam or the VT VPN, then reload.
`, alt: 'HTTP is ordering at a counter. You ask for something (GET /index.html); the clerk answers with a code: 200 here you go, 301 it moved, 404 we do not have that, 403 you are not allowed, 500 something broke in the back.' },
      { id: 's3.k8s', title: 'Kubernetes on Discovery', body: R`
**Discovery** is VT's Kubernetes teaching cluster, managed through **CS Launch** (launch.cs.vt.edu); your site is «https://<pid>.discovery.cs.vt.edu», campus or VPN only. You ran one container by hand on rlogin; **Kubernetes keeps containers running for you and replaces any that crash.**

~~~text
Namespace    your own space on the cluster
Pod          the smallest unit Kubernetes runs; holds your container
Deployment   keeps one running copy of your container in a pod; starts a new pod if one stops
Service      load balancer giving the pod a steady address (port 80)
Ingress      the front door: maps your web address to the Service
Secret       stores your registry login so Discovery can pull your image
~~~

:::exam Final practice Q28: (1) Deployment → maintains a running copy of the container in a pod; (2) Service → load balancer giving a steady address; (3) Ingress → front door mapping the web address to the Service; (4) Secret → stores registry login credentials.

**Shipping an update**: «docker login container.cs.vt.edu» (must print Login Succeeded), «docker push» to «container.cs.vt.edu/<pid>/…», then in CS Launch **Redeploy** the deployment. **A running pod does not pull a new image on its own** (Q27).

:::warn **Where your data lives**: the database file inside your image is a copy. A goal added on the live site lives only inside that running pod; after a restart or redeploy it is gone. Real sites keep the database outside the container.
`, alt: 'Kubernetes is a building manager. The Deployment is the rule "always keep one tenant in apartment 4B". The Service is the apartment\'s fixed phone number, the Ingress is the street address on the front door, and the Secret is the key to the storage unit where the furniture (your image) is kept.' }
    ] });

  // ---------------------------------------------------------------- s4
  topic('s4', { subject: 'se', title: 'Databases, SQL and Flask', weight: 1.2, sources: 'Week 9 slides (Days 1–3) and Peer+ Q1–Q2; Peer Instruction W10_2; Week 10 review 3, 4 and 6; final practice Q25, Q30–Q32',
    pitfalls: ['Never join user input into SQL; use «?» placeholders.', 'Without «conn.commit()» an INSERT is discarded.', 'A Flask page shows new rows after a reload; no rebuild needed.'],
    concepts: [
      { id: 's4.sql', title: 'SQL: tables, CREATE, INSERT, SELECT', body: R`
A **database** keeps data in **tables** of rows and columns, apart from the page. "The page is how data is shown. The database is where the data lives." A **primary key** is a unique id for each row.

~~~sql
CREATE TABLE goals (
  id INTEGER PRIMARY KEY,
  text TEXT NOT NULL
);
INSERT INTO goals (text) VALUES ('Explain saving vs. committing');
SELECT * FROM goals;                                   -- every column
SELECT first_name, last_name, academic_year FROM students;   -- chosen columns
SELECT text FROM goals WHERE id > 1 ORDER BY text;     -- filter, then sort
DROP TABLE goals;                                      -- delete the whole table
~~~

:::exam Final practice Q31: the query for each student's first name, last name and academic year is **«SELECT first_name, last_name, academic_year FROM students»**. Q32: «INSERT INTO Cats (name, breed) VALUES ('Petunia', 'American Shorthair')» **adds a row** with name Petunia and breed American Shorthair (values match the columns in order).

- Clause order: **SELECT … FROM … WHERE … ORDER BY …**. WHERE filters rows; ORDER BY sorts (ascending unless «DESC»). Rows that tie on the sort column keep no guaranteed order unless you add a second sort column.
`, alt: 'A table is a spreadsheet with strict column names. SELECT picks the columns you want to see, FROM names the sheet, WHERE hides the rows you do not want, ORDER BY sorts what is left.' },
      { id: 's4.py', title: 'sqlite3 from Python and safe queries', body: R`
~~~linespython
import sqlite3
conn = sqlite3.connect("goals.db")              ||| open (or create) the database file
conn.execute("INSERT INTO goals (text)"
             " VALUES (?)", (g,))               ||| ? placeholder; the value goes in a one-item tuple (g,)
rows = conn.execute(
    "SELECT text FROM goals").fetchall()        ||| fetchall returns a list of rows
conn.commit()                                   ||| save the INSERT permanently
conn.close()                                    ||| close the connection
~~~

:::key «?» placeholders are safer than joining input into the SQL string because they **keep the input value separate from the SQL instructions** (final practice Q30).

:::exam Peer Instruction W10_2 Q1: a visitor types «Robert'); DROP TABLE goals;--». With «VALUES (?)», **SQLite treats the submitted text as data rather than executable SQL**: it is stored as a goal, and the table survives.

:::exam W10_2 Q2: run an INSERT without «conn.commit()», then run show_tables.py: **the new row does not appear**, because the insert was never committed and closing the connection discards it.

- **One-item tuple**: «(g,)» needs the trailing comma; «(g)» is just g.
- **File paths**: «sqlite3.connect("database/goals.db")» is relative to where you run the program.
`, alt: 'With a placeholder you hand SQLite two separate envelopes: one with the instructions, one with the data. Whatever is written in the data envelope is never read as an instruction.' },
      { id: 's4.flask', title: 'Flask: routes and templates', body: R`
**Week 9 Day 1**: a script (generate_page.py) read goals.db and **wrote** index.html; NGINX served that fixed file. Every data change meant regenerating and rebuilding.

**Flask** builds the page **on every visit**:

~~~linespython
from flask import Flask, render_template
app = Flask(__name__)
@app.route("/")                                   ||| a route: this function answers requests for /
def home():
    conn = sqlite3.connect("database/goals.db")
    conn.row_factory = sqlite3.Row                ||| lets the template write goal.text
    goals = conn.execute("SELECT text FROM goals").fetchall()
    conn.close()
    return render_template("index.html", goals=goals)   ||| fill the template, send HTML back
~~~

~~~html
<ul>
{% for goal in goals %}
  <li>{{ goal.text }}</li>
{% endfor %}
</ul>
~~~

«{% %}» runs Python-style logic; «{{ }}» prints a value.

:::exam Week 9 Peer+ Q1 / final practice Q25: «render_template("index.html", goals=goals)» **fills the template with the goals and sends the page to the browser**. Peer+ Q2: you add a row to goals.db while Flask runs; to see it, **reload the page** (no regenerate, no rebuild).

**NGINX vs Flask**: NGINX hands out the same file to everyone and runs no code; Flask runs your Python per request and can take input. Same container idea; the server inside changed.
`, alt: 'Generated page = a printed newspaper; to change it you reprint the whole run. Flask = a cook who makes each plate when it is ordered, from whatever is in the fridge (the database) right now.' },
      { id: 's4.forms', title: 'Forms, flash and virtual environments', body: R`
~~~linespython
@app.route("/add", methods=["POST"])      ||| this route accepts form submissions
def add():
    text = request.form["goal"]           ||| the value of <input name="goal">
    conn = sqlite3.connect("database/goals.db")
    conn.execute("INSERT INTO goals (text) VALUES (?)", (text,))
    conn.commit()
    conn.close()
    flash("Goal added")                   ||| a one-time message for the next page
    return redirect(url_for("home"))      ||| send the browser back to /
~~~

- **flash** keeps the message in the visitor's **session** (a small signed cookie), so **app.py needs a secret key**: «app.secret_key = "dev-key"». The message shows once (POST /add → GET / shows it → reload: gone). The goal itself stays, because it is in goals.db.
- **Virtual environment**: a private folder for one project's packages.

~~~bash
python3 -m venv .venv
source .venv/bin/activate          # prompt shows (.venv); needed in EVERY new terminal
pip install flask
python3 -m flask --app app run --port <YOUR_PORT>
~~~

"No module named flask"? The environment is off. Restart Flask after changing app.py; the page itself only needs a reload.
`, alt: 'flash is a sticky note slapped on the next page the visitor sees; it falls off once read. The database is the filing cabinet; what goes in stays in.' }
    ] });

  // ---------------------------------------------------------------- d1
  topic('d1', { subject: 'ds', title: 'Data, cleaning and statistics', weight: 1.3, sources: 'Week 11 slides and Peer questions; Week 14 quiz review (weeks 11 recap); Ungraded Quiz 4 Practice; final practice Q53–Q54, Q73–Q76',
    pitfalls: ['"N/A", "none" and "-" are hidden missing values.', '«df.dropna()» alone does not change df: write «df = df.dropna()».', 'With outliers, the median describes a typical value better than the mean.'],
    concepts: [
      { id: 'd1.process', title: 'What data science is and its process', body: R`
**Data science** applies analysis models to data: cleaning, preparation and analysis. **Data wrangling** aims for no missing values and uniform data (unique categories, consistent units).

The process (Week 11): **Ask → Collect → Clean → Explore → Model → Share**, and real projects loop back. The Week 14 review and your project use **Clean → Describe → Model → Evaluate → Communicate**.

:::exam Unit 4 Peer+: starting your Data Science Project, the sensible order is **clean the data, describe it, train a model, then evaluate it**.

**Four kinds of analytics** (traffic in Blacksburg):

- **Descriptive**: what happened? Traffic peaks around 5 pm.
- **Diagnostic**: why? Jams line up with football weekends.
- **Predictive**: what will happen? Saturday's game will back up US-460.
- **Prescriptive**: what should we do? The map app suggests a faster route.

**Keep raw data separate**: raw data in its own read-only folder **stops scripts from overwriting the original**; keeping survey_raw.csv and survey_clean.csv lets you **keep the original unchanged while working with a cleaned version** (Quiz 4 practice Q12, Q22).
`, alt: 'Data science is detective work: decide the question, gather the evidence, clean off the mud, look at it carefully, build a theory (model), test the theory, then explain it to the jury.' },
      { id: 'd1.types', title: 'Types of data', body: R`
~~~text
Numerical (you can do math on it)
  Continuous   any value in a range: height, temperature, price, body mass
  Discrete     counts: number of students, goals scored, siblings
Categorical (labels or groups)
  Nominal      no order: major, species, color, island
  Ordinal      has an order: class year, T-shirt size, rating 1–5
~~~

:::exam Final practice Q54: the categorical type with a meaningful order is **ordinal**. Peer+ Week 11: in a Hokie football dataset, the two categorical columns are **home/away and weather**.

**Structured** data fits rows and columns (CSV). **Unstructured** data is text, images, audio and video: most of the world's data.

Summarise categories with **tallies and percentages**; summarise numbers with **mean, median and standard deviation**.
`, alt: 'Ask two questions. Can I average it? If yes, it is numerical (is it counted or measured?). If no, it is categorical (do the categories line up in a natural order or not?).' },
      { id: 'd1.clean', title: 'Data quality and cleaning', body: R`
**Garbage in, garbage out.** Problems to look for: **missing values** (blanks or placeholders like -1 or N/A), **duplicates**, **inconsistent formats** ("VA", "Virginia", "va"), **outliers** (a typo like 600 cm, or a real rare value), and **units** (NASA lost the $125 million Mars Climate Orbiter in 1999 to an imperial/metric mix-up).

~~~text
Problem                 Find it                   Fix it
Missing values          df.isna().sum()           dropna() or fillna()
Duplicate rows          df.duplicated().sum()     drop_duplicates()
Wrong data type         df.dtypes                 pd.to_numeric(), astype()
Messy text              df[col].unique()          str.strip(), str.lower()
Hidden missing values   look for "N/A", "none"    replace with NaN, then handle
~~~

- **NaN** means the value was **not recorded** (final practice Q73).
- **Drop**: remove the row with the missing value (Q74). **Fill**: replace it. Nine penguins with no recorded sex? **Fill with "unknown"** keeps their data and makes the gap clear (Quiz 4 Q16).
- A table showing 0 missing values whose major column contains "N/A", "none" and "-" has **hidden missing values the check can't see** (Q75).

:::warn «df = df.dropna()» changes df; «df.dropna()» on its own does not.
`, alt: 'Cleaning is checking a stack of paper forms. Some boxes are empty (missing), some say "n/a" in pen (hidden missing), some forms are photocopies (duplicates), and some say "600" where a height should be (outlier). Decide for each: throw the form out (drop) or write something sensible in the box (fill).' },
      { id: 'd1.stats', title: 'Descriptive statistics with pandas', body: R`
- **Mean**: the average; **pulled toward outliers**.
- **Median**: the middle value when sorted; **not bothered by outliers**. Nine $300K houses and one $5M mansion: mean $770K, median $300K.
- **Standard deviation**: how spread out values are from the mean. Same mean, larger std → **more spread out** (Quiz 4 Q9).
- **Quartiles**: 25% (Q1), 50% (the **median**), 75% (Q3).
- **Correlation** (−1 to 1): how two numbers move together (flipper length vs body mass: 0.87). **Correlation is not causation**: ice cream sales and shark attacks both follow hot weather (a confounding variable).

~~~linespython
import pandas
dataset = pandas.read_csv("iris.csv")              ||| CSV → DataFrame; first line = column names
dataset.shape                                      ||| (rows, columns), e.g. (150, 5)
dataset.head(20)                                   ||| the first 20 rows
dataset.columns                                    ||| the column names
dataset.describe()                                 ||| count, mean, std, min, 25%, 50%, 75%, max
dataset.groupby('class').size()                    ||| rows per group (50 per iris species)
dataset["petal-length"].mean()                     ||| one column's average
setosa = dataset[dataset["class"] == "Iris-setosa"]   ||| filter rows
~~~

:::exam Final practice Q76 / Quiz 4 Q3: **describe()** reports count, mean, standard deviation, quartiles and maximum. In describe() output, the **50%** row is the median (Quiz 4 Q2).
`, alt: 'The mean is a see-saw balance point: one heavy kid on the end tips it far over. The median is the kid standing in the middle of the line: it does not care how heavy the kid on the end is.' }
    ] });

  // ---------------------------------------------------------------- d2
  topic('d2', { subject: 'ds', title: 'Charts and visualization', weight: 0.8, sources: 'Week 11 slides 14–16, 35–37; Week 11 Peer Q2; Week 14 review; Quiz 4 practice Q1, Q17; final practice Q71–Q72',
    pitfalls: ['A line chart implies change over an ordered axis such as time.', 'More histogram bins = narrower bars, same data.', 'Two numbers per item → scatter plot.'],
    concepts: [
      { id: 'd2.choose', title: 'Choosing the right chart', body: R`
**Ask first: what question should the chart answer?**

~~~text
Histogram    how ONE number is spread out        What body masses are most common?
Box plot     spread across groups; outliers      Which species is heaviest?
Bar chart    comparing categories                How many penguins on each island?
Scatter      how TWO numbers relate              Do longer flippers mean heavier penguins?
Line chart   change over time                    Did body mass change 2007–2009?
~~~

:::exam Week 11 Peer Q2: hours of homework vs exam score (two numbers, one dot per student) → **scatter plot**. Quiz 4 Q1: comparing spread across groups and looking for outliers → **box plot**. Final practice Q72: the chart intended to show change over time → **line chart**.

:::warn Quiz 4 Q17: a line chart across species is a poor choice because **species are categories, not time, so the line suggests a change that isn't there**. Skip pie and 3-D charts.

Every chart needs a **takeaway title** ("Gentoo penguins are the heaviest"), **labeled axes with units**, and **one sentence** explaining it.
`, alt: 'Match the shape of your question to the chart. One number\'s spread → histogram. Groups → box or bar. Two numbers → scatter. Time → line.' },
      { id: 'd2.read', title: 'Reading histograms, box plots and scatter matrices', body: R`
- **Histogram bins**: the same data with more bins gives **narrower bars, and more of them** (final practice Q71). The data's range and the number of students do not change.
- **Box plot**: the **box** holds the middle 50% of values, the **line** inside is the median, **whiskers** show the typical range, and **dots** are outliers.
- **Scatter matrix**: every pair of number columns gets a scatter plot; the **diagonal** shows each column's histogram; each plot appears twice, mirrored. In iris, petal length vs petal width shows **three clear groups**, which is what makes classification possible.

pandas plotting: «dataset.plot(kind='box')», «dataset.hist()», «scatter_matrix(dataset)», and «plt.savefig('name.png')» to save.

:::tip In describe(), iris petal length has mean 3.76 but median 4.35 and a large std: the histogram shows two clumps (setosa's short petals and the rest).
`, alt: 'A histogram is a set of buckets catching the data. Use more buckets and each catches less, so the bars get thinner and more numerous, but the water (the data) is the same.' }
    ] });

  // ---------------------------------------------------------------- d3
  topic('d3', { subject: 'ds', title: 'Machine learning models', weight: 2.4, sources: 'Week 11 slides 23–25; Week 12 slides (Days 1–3); Unit 4 Peer+; Week 14 review; Ungraded Quiz 4 Practice; final practice Q6, Q53, Q56–Q70',
    pitfalls: ['Classification predicts a category, regression a number, clustering finds groups without labels.', 'k-NN copies labels of the k nearest; k-means has no labels at all.', 'Gini 0 means pure.'],
    concepts: [
      { id: 'd3.basics', title: 'AI, machine learning and deep learning', body: R`
- **Artificial intelligence**: computers doing tasks that seem to need intelligence (decisions, translation, vision, speech).
- **Machine learning**: AI that **learns patterns from data** instead of following hand-written rules. "**Machine learning is one way AI creates information from data**" (final practice Q70).
- **Deep learning**: machine learning with **many-layered neural networks**. LLMs and embedding models are deep learning models.

A program with fixed, human-written rules is **rule-based** and **deterministic** (Q6); an ML model learns its rules from examples.

**Supervised** learning: **labeled** data (we know the right answer); the model learns to predict the label. **Unsupervised**: **unlabeled** data; the model finds structure on its own (Quiz 4 Q14).

- **Features**: the inputs (bill length, flipper length). **Label**: the answer to predict (species) (Q69).
- Each row is an **observation**; each column a **feature**.
- **Train/test split**: train on most of the data, test on data the model has never seen:

~~~python
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
~~~
`, alt: 'Rule-based is writing the recipe yourself. Machine learning is showing the computer a thousand finished dishes with their names and letting it work out the recipe. Deep learning uses a very deep stack of layers to do that working out.' },
      { id: 'd3.tasks', title: 'Classification, regression and clustering', body: R`
~~~text
Which category?      Classification   spam or not? which species? fraud?
How much? How many?  Regression       house price, tickets sold, temperature, body mass
What groups exist?   Clustering       customer types, songs that sound alike (no answer column)
~~~

:::exam Final practice Q53: the correct match is **Clustering → group shoppers by purchases and interests**. (Temperature this weekend is regression; "is this charge fraud?" is classification; finding traffic patterns and pickup spots is clustering.) Q60 and Quiz 4 Q4: predicting a number (body mass) is **regression**.

:::exam Unit 4 Peer+ / Q57: coffee-shop customers with visit frequency and spending but **no labels**, and you want natural types of customers → **clustering, such as k-means**.

Classification and regression need a column to predict; clustering does not.
`, alt: 'Look at the answer you want. A name or a yes/no → classification. A number on a scale → regression. No answer at all, just "what natural groups are hiding here?" → clustering.' },
      { id: 'd3.models', title: 'The six project models', body: R`
~~~text
Naive Bayes          classification   uses probabilities to pick the most likely category
Decision tree        classification   asks yes/no questions until it reaches an answer
k-nearest neighbors  classification   copies the label of the most similar examples (vote of k)
Random forest        classification   many decision trees, each on a random sample, vote
Linear regression    regression       fits a straight line to predict a number
k-means              clustering       finds natural groups in unlabeled data
~~~

- **k-NN** (Unit 4 Peer+): with k = 5, it **finds the 5 closest (most similar) penguins and takes a vote**. No real training: it remembers the data.
- **k-means**: 1) assign each point to its nearest center, 2) move each center to the average of its points, 3) repeat until the centers stop moving. A **cluster** is **one group found by the algorithm** (Q63). Clusters may mix species, because **k-means never saw the species** (Unit 4 Peer+).
- **Scale** number columns before k-NN and k-means: otherwise big numbers (rent) drown out small ones (bedrooms).
- **No Free Lunch**: no algorithm is best for every problem; **model choice depends on the data and problem**. Try several and use a held-out test set (Quiz 4 Q15).
- In scikit-learn: «GaussianNB», «DecisionTreeClassifier», «KNeighborsClassifier», «RandomForestClassifier», «LinearRegression», «KMeans». «StandardScaler» scales data; it is not a model (Q67 distractor).
`, alt: 'k-NN is asking your k nearest neighbors how they voted and copying the majority. k-means is dropping k flags on a map, letting every house join the closest flag, moving each flag to the middle of its houses, and repeating until the flags stop moving.' },
      { id: 'd3.bayes', title: 'Naive Bayes by hand', body: R`
**Bayes' theorem**: «P(A | B) = P(B | A) × P(A) / P(B)». Read the bar as "given". **Naive**: treat each feature (each word) as independent.

The Week 12 "Spam or Ham" table counts the fraction of messages in each class that contain each word:

~~~text
Message                   Category        Word      Spam   Ham
Free iPhone               Spam            Free      1/3    0/2
Your iPhone is ready      Ham             iPhone    3/3    2/2
Your iPhone is repaired   Ham             your      1/3    2/2
Send us your iPhone       Spam            ready     0/3    1/2
iPhone is microwavable    Spam            us        1/3    0/2
~~~

- **Priors**: P(spam) = 3/5, P(ham) = 2/5, how common each class is before reading any words.
- **Total probability**: P(review us) = P(review us | ham) × P(ham) + P(review us | spam) × P(spam).
- Then «P(ham | review us) = P(review us | ham) × P(ham) / P(review us)». The class with the larger probability wins.

In Python (Day 2): «CountVectorizer().fit_transform(messages)» counts words, «classifier.fit(counts, targets)» learns the probabilities, «predict_proba» applies Bayes, «predict» picks the more likely class. With 1,401 emails it learned 53,476 different words.
`, alt: 'P(word | spam) is easy to count: look only at spam messages and ask how many have the word. What you want is the reverse, P(spam | word). Bayes\' theorem is the formula that flips it, using how common spam is overall.' },
      { id: 'd3.tree', title: 'Decision trees and Gini impurity', body: R`
A **decision tree** learns simple if/then rules from the features. The **root node** is the first and best split; **decision nodes** split further; **leaf nodes** make the prediction. Each split is a straight line along one feature, cutting the data into rectangles.

Trees are grown **top-down** (start at the root, split, repeat on each branch) and **greedy** (pick the best split now, without planning ahead). A good split makes child nodes **purer** than the parent.

**Gini impurity**: «Gini = 1 − Σ pᵢ²», where pᵢ is the fraction of the node's samples in class i. **0 = pure** (all one class); higher = more mixed.

~~~python
1 - (50/50)**2 - (0/50)**2 - (0/50)**2     # setosa leaf: 0.0 (pure)
1 - (0/54)**2 - (49/54)**2 - (5/54)**2     # versicolor leaf: 0.168
~~~

:::exam Quiz 4 Q24: Gini impurity of 0 means **all samples belong to the same class**.

Trees also do **regression**: each leaf predicts the average of its group (the baseball salary example). A **random forest** builds many trees on random samples and lets them vote: more accurate, harder to explain.
`, alt: 'A decision tree is a game of 20 questions, each about one feature. Gini scores how mixed a bag of marbles is: one color only scores 0, an even mix scores high. Each question tries to sort the marbles into cleaner bags.' },
      { id: 'd3.nn', title: 'Neural networks, deep learning and SVMs', body: R`
- **Neural networks** are inspired by the brain: **neurons** grouped into **layers**; signals flow from the input layer through **hidden layers** to the output layer. Each neuron holds a number between 0 and 1.
- **Training** means **finding the weights and biases that make the output layer give the right answers** (final practice Q58, Quiz 4 Q10). Not cluster centers, Gini scores or feature probabilities.
- **Deep learning** = many hidden layers; each layer learns more complex features (edges → parts → whole objects). They power LLMs but need lots of data and are hard to explain.
- **Support vector machines** draw the widest possible boundary (margin) between classes; the **RBF kernel** maps data into more dimensions where a straight cut works, handling curved patterns like spirals.
- **Linear models vs trees**: a linear model draws one straight boundary (wins on diagonal patterns); a tree draws boxy, step-shaped boundaries (wins on boxy patterns).
`, alt: 'A neural network is a huge mixing board of knobs (weights and biases). Training turns the knobs, a little at a time, until the outputs come out right for the training examples.' }
    ] });

  // ---------------------------------------------------------------- d4
  topic('d4', { subject: 'ds', title: 'Evaluating models', weight: 1.2, sources: 'Week 12 slides 47–49; Week 14 review slides 18–19; Unit 4 Peer+; Ungraded Quiz 4 Practice Q5, Q8, Q23; final practice Q68',
    pitfalls: ['Precision: of the predicted yeses, how many were right. Recall: of the real yeses, how many were found.', '100% on training but 70% on test = overfitting.', 'Each fold is the test set exactly once.'],
    concepts: [
      { id: 'd4.metrics', title: 'Accuracy, confusion matrix, precision and recall', body: R`
~~~text
                    predicted positive   predicted negative
actual positive     TP (true positive)   FN (false negative)
actual negative     FP (false positive)  TN (true negative)
~~~

Rows are the actual class, columns the predicted class; correct predictions are on the **diagonal**.

- **Accuracy** = share of test predictions that are right = (TP + TN) / total.
- **Precision** = TP / (TP + FP): **when the model says yes, how often is it right?** (final practice Q68)
- **Recall** = TP / (TP + FN): **of all the real yeses, how many did it find?** (Quiz 4 Q8)

:::exam Unit 4 Peer+: spam is the positive class; 8 real (ham) emails were labeled spam. They are **false positives: real emails sent to the spam folder**.

:::warn **Accuracy can mislead**: if 95% of emails are ham, always guessing ham scores 95% but catches no spam. Look at which mistakes the model makes.

For **regression**: **MAE** = average error in the answer's units (grams, dollars); **R²** = how much of the variation the model explains (0 to 1).
`, alt: 'Precision is about the model\'s claims: of everything it flagged, how much was really spam? Recall is about the real spam: of all of it, how much got caught? A filter that flags one email correctly has perfect precision and terrible recall.' },
      { id: 'd4.fit', title: 'Overfitting, cross-validation and confidence', body: R`
- **Overfitting** (high variance): too flexible, follows the noise. **High on training data, low on test data**: the model memorized instead of learning. A random forest with 100% training accuracy but 70% test accuracy **memorized the training data and doesn't generalize well** (Unit 4 Peer+, Quiz 4 Q5).
- **Underfitting** (high bias): too simple, consistently learns the wrong thing; low on both.
- **Always test on data the model did not train on.**
- **k-fold cross-validation**: split the training set into k folds; for each fold, train on the other k − 1 and test on the one left out; average the k scores. **Each fold serves as a test set once** while the others train (Quiz 4 Q23).
- **Reading predict_proba**: one row per message; columns follow «classifier.classes_» (ham, then spam); each row adds up to 1; the prediction is the bigger number. **0.54 vs 0.46 means the model picks one class but is unsure.**

~~~text
['Send us your password', 'Review password']   ['spam' 'ham']
[[0.06 0.94]    → spam, very confident
 [0.54 0.46]]   → ham, barely
~~~

The "can you fool it?" classwork: "Free pizza in the CS lounge after class today" → ham 95%, even though it says "free". Word counts see words, not meaning (that is where embeddings come in).
`, alt: 'Overfitting is memorizing the practice test word for word: perfect at home, lost on the real exam. Cross-validation is taking turns being the "real exam" so every part of the data gets to test the model once.' }
    ] });

  // ---------------------------------------------------------------- d5
  topic('d5', { subject: 'ds', title: 'Embeddings, semantic search and RAG', weight: 0.9, sources: 'Week 13 slides; Week 14 review slides 20–21; Ungraded Quiz 4 Practice Q11, Q18, Q21; final practice Q55–Q56',
    pitfalls: ['Embeddings capture meaning; word counts only see shared words.', 't-SNE axes have no meaning; only closeness matters.', 'Keep your API key in your home folder, never in the repo.'],
    concepts: [
      { id: 'd5.embed', title: 'From word counts to embeddings', body: R`
Your Week 12 spam filter counted words, so a spammer can fool it just by changing the wording. **Word counts see which words appear, not what they mean**: "Claim your free prize now" vs "You have won a cash reward" scores **0.00**.

An **embedding** is a **list of numbers for what a text means** (the ARC model used 2,560 numbers). **Similar meanings get similar numbers, even with no shared words.**

**Cosine similarity** scores how close two embeddings are by comparing their **direction** (near 1 = very similar meaning).

:::exam Final practice Q56: a sentence pair gets a high cosine similarity from embeddings but a low score from word-count vectors. Most consistent explanation: **the sentences have similar meanings but use different words.**

Uses: **search by meaning**, **recommendations**, and **RAG**.
`, alt: 'Word counts compare spelling; embeddings compare meaning. Two sentences can share no letters in common and still point in the same direction in meaning space.' },
      { id: 'd5.search', title: 'Meaning maps, semantic search and RAG', body: R`
- **Meaning map**: **t-SNE** squeezes 2,560 numbers down to 2 (x, y). **Neighbors stay close; the axes have no meaning.** Mixed sentences land **between** groups. In the classwork, 40 topic sentences plus 3 mixed or obscured ones were embedded: the 3 extras **test where ambiguous or mixed meanings appear relative to the topic groups** (Quiz 4 Q11).
- **Semantic search**: 1) embed the question, 2) compare it with every sentence (cosine similarity), 3) rank by score. The system adds a one-line instruction before the question because **the embedding model works best when the question begins with the expected instruction** (Quiz 4 Q21).
- **RAG**: **Retrieval** finds the closest documents; **Generation** gives them to the LLM so it can answer from them.
- **Natural Language Inference (NLI)** classifies the relationship between a premise and a hypothesis as **entailment, contradiction or neutral** (Quiz 4 Q18).

:::warn **Keep your API key secret** (final practice Q55): store it in a private file in your **home folder** (e.g. «~/.arc_api_key»), not the project folder, so it is **less likely to be included in the project or its Git repository**. Never paste it into a notebook or code, check screenshots, never commit it.
`, alt: 'Semantic search is a librarian who understands your question rather than matching its words: turn the question into a meaning-arrow, find the books whose arrows point the same way, and hand the best ones to the LLM (that last step is RAG).' }
    ] });

  CS.TOPICS = CS._T;
  CS.TOPIC_ORDER = CS.SUBJECTS.flatMap((s) => s.topics);
})(window.CS);
