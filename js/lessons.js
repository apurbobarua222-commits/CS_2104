/* CS 2104 Prep: lessons part 1 — strategies, misconceptions, subjects, and the Python and AI units.
   Source of truth: the slides, Peer+ questions, knowledge checks, classwork, homework, Ungraded Quiz 4 Practice
   and the Ungraded Final Exam Practice in the Final Exam folder. */
(function (CS) {
  'use strict';
  const R = String.raw;

  CS.STRATEGIES = {
    indextable: 'Write every character with its index under it (0, 1, 2 … and −1, −2 … from the end), then apply start, stop (never included) and step.',
    tracetable: 'Make a table with one column per variable and update it one line at a time, exactly as Python would.',
    boundary: 'Test the values right at each edge (the last value of one range and the first of the next) and check < versus <=.',
    edgecase: 'Ask what happens with an empty input, a boundary value, a huge input and an unusual value, before trusting the normal case.',
    window: 'Slide a window one value at a time: n values with window k give n − k + 1 results.',
    dptable: 'Fill the table from the base cases upward, writing each new entry from the entries it depends on.',
    recursion: 'Find the base case first, then check that every recursive call moves toward it.',
    bpe: 'Count every adjacent pair times the word frequency, merge the top pair everywhere, and treat the merged pair as ONE symbol afterwards.',
    define: 'Recall the exact definition from the slides and eliminate options that contradict it word by word.',
    scenario: 'Name the situation first (what changed, what is at risk), then pick the action the course recommends for it.',
    match: 'Match each term to its one job; any option that swaps two jobs is wrong.',
    pipeline: 'Put the steps in the order data actually flows, and check each step needs only what came before it.',
    verify: 'Treat AI output as a draft: read it line by line, run it, and test edge cases before relying on it.',
    gitareas: 'Track each file through the areas: untracked → staged (git add) → committed (git commit) → remote (git push).',
    portmap: 'Read -p HOST:CONTAINER left to right: the host port belongs to the machine, the container port to the program inside.',
    sqlclauses: 'Apply the clauses in order: FROM (which table), WHERE (which rows), SELECT (which columns), ORDER BY (sort).',
    safequery: 'Keep SQL and data apart: the SQL text has a ? and the value goes in a separate tuple, then commit and close.',
    flaskflow: 'Follow one request: browser → route function → query → render_template → HTML back to the browser.',
    k8s: 'Ask which piece keeps it running (Deployment/pod), gives a steady address (Service), maps the web address (Ingress) and holds the login (Secret).',
    datatype: 'Ask: can I do math on it (numerical: count = discrete, measure = continuous)? If not, is there an order (ordinal) or not (nominal)?',
    chartpick: 'Decide what the chart must answer: spread of one number, groups, two numbers together, categories, or change over time.',
    clean: 'Find the problem (missing, hidden missing, duplicate, wrong type, messy text), choose drop or fill, and save the result back.',
    stats: 'Sort the values, look for outliers, then pick: median for typical values with outliers, mean otherwise, std for spread.',
    modelpick: 'Ask: is there a label column? Category → classification, number → regression, no labels → clustering.',
    gini: 'Gini = 1 − (sum of each class fraction squared); 0 means pure.',
    bayes: 'Read P(A | B) as "A given B": divide by the size of the B group; use Bayes\' theorem to flip it.',
    knn: 'Sort by distance, keep the k nearest, and take a majority vote of their labels.',
    kmeans: 'Assign each point to its nearest center, move each center to the mean of its points, repeat.',
    confusion: 'Label the four cells TP, FP, FN, TN with the positive class, then precision = TP/(TP+FP), recall = TP/(TP+FN).',
    fit: 'Compare training and test scores: high train + low test = overfitting; both low = underfitting.',
    cosine: 'Compare directions, not lengths: vectors pointing the same way have cosine similarity near 1.',
    mlstage: 'Order the stages: pre-training (self-supervised, huge corpus) → fine-tuning (labeled, smaller) → instruction fine-tuning (chat).',
    layers: 'Name the layer for each address: Network Access → MAC, Internet → IP, Transport → port, Application → names and protocols.'
  };

  // Misconceptions: what went wrong, how to fix the thinking, and a second explanation from a different angle.
  CS.MIS = {
    'slice-stop': { t: 'Including the stop index in a slice', fix: 'text[a:b] stops BEFORE index b. text[1:4] is indexes 1, 2, 3.', alt: 'Think of the indexes as fence posts between letters: [1:4] cuts at post 1 and post 4 and keeps what is between.' },
    'index-one': { t: 'Counting indexes from 1', fix: 'The first character is text[0]; the last is text[-1] or text[len(text) - 1].', alt: 'An index is "how many characters to skip". Skip 0 to get the first one.' },
    'neg-index': { t: 'Misreading a negative index', fix: 'A negative index i means len(text) + i. In a length-9 string, -2 is index 7.', alt: 'Negative indexes count from the right end: -1 is the last character, -2 the one before it.' },
    'loop-off-one': { t: 'Running a loop one time too many or too few', fix: 'Check the condition before every pass, including the last one.', alt: 'Write the variable values in a table and stop the moment the condition becomes False.' },
    'range-stop': { t: 'Thinking range(a, b) includes b', fix: 'range(a, b) produces a, a+1, …, b−1. The stop value is never produced.', alt: 'range(0, 5) has exactly 5 values: 0 through 4. Same rule as slicing.' },
    'assign-direction': { t: 'Reading an assignment backwards', fix: 'x = y copies the value of y INTO x. The right side is evaluated first.', alt: 'Read "=" as "becomes": values[0] = values[1] says "values[0] becomes what values[1] holds".' },
    'alias-copy': { t: 'Using old values after the list has changed', fix: 'Each line sees the list as the previous line left it.', alt: 'Redraw the list after every line before reading the next one.' },
    'input-str': { t: 'Forgetting that input() returns a string', fix: 'Wrap it: age = int(input("Age? ")) before doing math.', alt: '"18" + 1 is a string plus a number, so Python raises a TypeError. Convert first.' },
    'boundary-off': { t: 'Putting a boundary value in the wrong range', fix: 'If a range is written 13–21, both 13 and 21 belong to it.', alt: 'Test the two values on each side of every edge: 12/13 and 21/22.' },
    'cond-skip': { t: 'Ignoring which branch of an if runs', fix: 'Evaluate the condition with the actual value first, then follow only that branch.', alt: 'Cross out the branch that does not run before computing anything.' },
    'dict-get-default': { t: 'Misreading dict.get(key, default)', fix: 'd.get(k, 0) returns the value for k if it exists, otherwise 0. It never adds or removes keys.', alt: 'counts.get(item, 0) + 1 means "current count, or 0 if I have never seen it, plus one".' },
    'max-key': { t: 'Thinking max(d, key=d.get) returns the count', fix: 'max over a dictionary loops over KEYS; key=d.get only decides how they are compared. It returns a key.', alt: 'Ask "max of what?": the things being returned are the dictionary keys; the counts are just the scores.' },
    'empty-max': { t: 'Expecting max() of an empty collection to return something', fix: 'max([]) and max({}) raise ValueError. Check for an empty input first.', alt: 'There is no largest item in an empty box, so Python refuses instead of guessing.' },
    'return-early': { t: 'Returning inside a loop too early', fix: 'A return ends the whole function. "return False" belongs AFTER the loop, once every item was checked.', alt: 'Read the indentation: if return False lines up with the if, it runs on the first non-match.' },
    'print-return': { t: 'Mixing up print and return', fix: 'return hands a value back to the caller; print only shows it on the screen.', alt: 'A function with print but no return gives back None.' },
    'newline-tab': { t: 'Confusing \\n with \\t', fix: '\\n starts a new line; \\t inserts a tab on the same line.', alt: 'A four-line string needs three \\n between the four labels.' },
    'fstring': { t: 'Leaving out the f in an f-string', fix: 'Only f"... {name} ..." fills in the variable; "... name ..." prints the word name.', alt: 'Without the f prefix the braces and names are just characters.' },
    'isalnum-letters': { t: 'Thinking isalnum() keeps only letters', fix: '.isalnum() is True for letters AND digits; it drops spaces and punctuation.', alt: 'alnum = alphabetic + numeric. "a1" passes, "!" and " " do not.' },
    'pal-glue': { t: 'Assuming two palindromes glued together form a palindrome', fix: 'Compare the whole cleaned string with its reverse, character by character.', alt: '"madam" + "123321" reversed starts with 1, not m, so it fails.' },
    'test-one-case': { t: 'Trusting one passing test', fix: 'One ordinary example says nothing about empty, boundary or very large inputs. Add those tests.', alt: 'Tests are only as strong as the cases they try. A single happy-path test is a demo, not evidence.' },
    'test-stages': { t: 'Mixing up the parts of a unit test', fix: 'Setup = assigning the inputs; Call = running the function; Check = the assertion.', alt: 'Arrange, act, assert: prepare, do, verify.' },
    'ai-trust': { t: 'Accepting AI output without checking it', fix: 'Read it line by line, run it, test edge cases. Asking the same AI "is this right?" is not verification.', alt: 'Positive skepticism: use AI, but treat its answer as a candidate to test, not as proof.' },
    'rec-base': { t: 'Getting the base case of a recursion wrong', fix: 'Write the base case values first (here F(0) = F(1) = 1) and build up from them.', alt: 'Every recursive call ends in base cases, so a wrong base value changes every answer.' },
    'dp-base': { t: 'Off-by-one in a DP table', fix: 'Write the table index by index from the base cases; the loop iteration i fills dp[i].', alt: 'After the iteration where i == 5, dp[5] has its value and everything later is still 0.' },
    'dp-recurrence': { t: 'Using the wrong recurrence', fix: 'With steps of 1, 2 or 3 you can arrive from n−1, n−2 or n−3, so add three entries.', alt: 'List the last moves that can land you on stair n; each one adds a term.' },
    'bigo-dp': { t: 'Thinking the recursive and DP versions cost the same', fix: 'Plain recursion repeats subproblems: O(2ⁿ). DP stores each result once: O(n).', alt: 'Draw the call tree for F(5): F(3) is computed twice and F(2) three times. DP computes each once.' },
    'window-count': { t: 'Using non-overlapping windows for a moving average', fix: 'A moving average slides by one value: n values and window k give n − k + 1 averages.', alt: '10,12,14,16,18 with window 3 gives three windows: 10–14, 12–16, 14–18.' },
    'bpe-freq': { t: 'Counting BPE pairs without word frequencies', fix: 'Each pair counts once per occurrence in a word TIMES that word\'s frequency.', alt: '"newer" ×6 adds 6 to (n, e), (e, w), (w, e), (e, r) and (r, *).' },
    'bpe-merge': { t: 'Keeping the old symbols after a BPE merge', fix: 'After merging (l, o), the word has ONE symbol lo; l and o are gone from that spot.', alt: 'A merge is like gluing two tiles into one tile. You cannot still pick them up separately.' },
    'bpe-unique': { t: 'Thinking BPE has one unique answer', fix: 'When pairs tie, different valid choices create different later pairs, so final tokens can differ.', alt: 'Two groups that break a tie differently are both right; their paths simply branch.' },
    'gateway-hub': { t: 'Confusing a model gateway with a model hub', fix: 'Gateway: one common interface that sends requests to many providers\' endpoints. Hub: a site to publish, document, share and discover models and datasets.', alt: 'A gateway is a switchboard for calls; a hub is a library catalogue.' },
    'websearch': { t: 'Leaving tools on when testing what a model knows', fix: 'Disable web search to isolate the model\'s own knowledge and reasoning from the search tool.', alt: 'If one model googles and another cannot, you are comparing tools, not models.' },
    'privacy-llm': { t: 'Pasting sensitive data into a public LLM', fix: 'Inputs may be stored or used for training and exposed. Use an approved private service like ARC.', alt: 'Treat a public chatbot box like a public forum post.' },
    'pretrain-label': { t: 'Thinking pre-training uses labeled data', fix: 'Pre-training is self-supervised next-word prediction on a huge unlabeled corpus. Fine-tuning uses labeled pairs.', alt: 'The "label" in pre-training is just the next word, which the text already contains.' },
    'finetune-size': { t: 'Mixing up the data sizes of the training stages', fix: 'Fine-tuning uses relatively SMALL labeled data and happens LATER, adjusting the model\'s parameters.', alt: 'Pre-training builds the general model with a mountain of text; fine-tuning nudges it with a bucket.' },
    'base-chat': { t: 'Confusing base and chat models', fix: 'A chat model is a base model that was instruction fine-tuned.', alt: 'Base models continue text; chat models follow instructions.' },
    'decoding': { t: 'Mixing up the decoding parameters', fix: 'Temperature reshapes next-token probabilities; top-p samples from a cumulative probability set; top-k samples from the k most likely; penalties discourage repetition.', alt: 'All four shape how the NEXT token is picked. None of them trains the model or chooses a database.' },
    'cot': { t: 'Mixing up the kinds of chain-of-thought', fix: 'Standard CoT shows a worked reasoning example; zero-shot CoT is one prompt such as "Let\'s think step by step"; reasoning models generate intermediate tokens on their own.', alt: 'Example given → standard; no example, just a nudge → zero-shot; built into the model → reasoning model.' },
    'reversal': { t: 'Expecting LLMs to reverse facts automatically', fix: 'Learning "A is B" does not teach "B is A": the Reversal Curse.', alt: 'Next-word prediction learns one direction of the sentence.' },
    'math-mode': { t: 'Believing LLMs switch into a math mode', fix: 'LLMs get arithmetic right more often by using tools, such as writing and running a Python program.', alt: 'The model predicts tokens; a calculator or Python actually computes.' },
    'cpu-gpu': { t: 'Mixing up what CPUs and GPUs are good at', fix: 'CPUs: general-purpose flexibility and low-latency control. GPUs/accelerators: high throughput on parallel work.', alt: 'A CPU is a few fast chefs; a GPU is a stadium of cooks all chopping at once.' },
    'parallel-swap': { t: 'Swapping data and pipeline parallelism', fix: 'Data parallelism: a full model copy on each GPU, different mini-batches. Pipeline: different stages on different GPUs, microbatches passed along.', alt: 'Data = many identical kitchens; pipeline = one assembly line split across stations.' },
    'fit-gpu': { t: 'Mixing up quantization, sharding and offloading', fix: 'Quantization: fewer bits, maybe less precision. Sharding: split across GPUs, more communication. Offloading: move data to CPU memory or disk, more latency.', alt: 'Shrink it, split it, or park part of it elsewhere; each has a cost.' },
    'ssh-key': { t: 'Thinking SSH sends the private key', fix: 'The server sends a challenge; the client signs it with the private key; the server verifies with the stored public key. The private key never leaves your machine.', alt: 'You prove you hold the key by using it, like signing a document, not by handing it over.' },
    'known-auth': { t: 'Swapping authorized_keys and known_hosts', fix: 'authorized_keys is on the SERVER and lists allowed public keys. known_hosts is on the CLIENT and remembers trusted server host keys.', alt: 'authorized_keys: "who may log in here". known_hosts: "servers I have met before".' },
    'tcp-layer': { t: 'Pairing an address with the wrong network layer', fix: 'Network Access: MAC address. Internet: IP address. Transport: port number.', alt: 'MAC finds the device on the local link, IP finds the machine across networks, the port finds the program.' },
    'bias-type': { t: 'Mixing up the types of bias', fix: 'Historical bias: the world\'s past is in the data. Representation bias: some groups or perspectives are under-represented. Aggregation bias: one model for groups that differ.', alt: 'Ask "who or what is missing or under-weighted?" → representation.' },
    'water': { t: 'Guessing where AI data centers use water', fix: 'Most water goes to cooling the hardware so it does not fail.', alt: 'GPUs turn electricity into heat; water carries the heat away.' }
  };

  // ======================= Subjects and topics =======================
  CS.SUBJECTS = [
    { id: 'py', title: 'Python and algorithms (Unit 2)', short: 'Python', topics: ['p1', 'p2', 'p3', 'p4', 'p5'] },
    { id: 'ai', title: 'AI models, LLMs and infrastructure (Unit 1)', short: 'AI and LLMs', topics: ['l1', 'l2', 'l3', 'l4'] },
    { id: 'se', title: 'Software engineering and deployment (Unit 3)', short: 'Software eng.', topics: ['s1', 's2', 's3', 's4'] },
    { id: 'ds', title: 'Data science and machine learning (Unit 4)', short: 'Data science', topics: ['d1', 'd2', 'd3', 'd4', 'd5'] }
  ];

  const T = CS._T = {};
  const topic = CS._topic = (id, o) => { T[id] = Object.assign({ id }, o); };

  // ---------------------------------------------------------------- p1
  topic('p1', { subject: 'py', title: 'Python basics: values, conditions, loops and lists', weight: 1.2, sources: 'Week 6 slides; final practice Q5, Q7, Q8, Q21; Unit Quiz 2 SLOs (logic, conditionals, loops, lists)',
    pitfalls: ['«input()» always returns a string; convert with «int()» before doing math.', '«range(a, b)» stops BEFORE b.', 'A range written 13–21 includes both 13 and 21: test both edges.'],
    concepts: [
      { id: 'p1.vars', title: 'Values, types and input', body: R`
A **program** is a list of instructions the computer runs from top to bottom. A **variable** is a name for a value: «age = 18» stores the number 18 under the name «age».

:::term **Type** = the kind of value. «18» is an «int» (whole number), «1.75» is a «float», «"Bo"» is a «str» (string, text), «True»/«False» are «bool» (Boolean).

The type decides what you can do. Numbers add; strings join:

~~~linespython
age = input("Age? ")      ||| «input» shows the prompt and ALWAYS returns a string, e.g. «"18"»
next_age = age + 1        ||| TypeError: you cannot add the int 1 to the string «"18"»
age = int(input("Age? ")) ||| fix: convert the input to an integer first
next_age = age + 1        ||| now 18 + 1 = 19
~~~

:::exam Final practice Q5 shows exactly this code and asks what change makes «next_age» store the age plus one: **convert the input to an integer**.

- «int("42")» → 42, «float("1.5")» → 1.5, «str(19)» → «"19"».
- «"3" + "4"» is «"34"» (joining), «3 + 4» is 7.

:::warn Replacing «input()» with «print()» does not fix anything: «print» shows text and gives back «None».
`, alt: 'Picture labelled boxes. input() always puts a slip of paper with writing on it into the box, even if the writing is a number. int() reads the writing and puts a real number in the box instead. Only real numbers can be added to 1.' },
      { id: 'p1.cond', title: 'Conditions, Booleans and boundaries', body: R`
An «if» statement runs code only when a condition is «True». Conditions use comparisons: «==» (equal), «!=», «<», «<=», «>», «>=», and combine with «and», «or», «not».

~~~linespython
def category(score):          ||| a function that maps a score to a label
    if score <= 12:           ||| 0–12 includes 12, so use <=
        return "At Risk"
    elif score <= 21:         ||| only reached if score > 12, so this is 13–21
        return "Moderate"
    else:                     ||| everything else: 22 and above
        return "Healthy"
~~~

:::exam Final practice Q21 gives the ranges 0–12, 13–21, 22–30 and asks for the correct boundary classifications: **12 → At Risk, 13 → Moderate, 21 → Moderate, 22 → Healthy**.

**Boundary values** are the numbers right at the edge of a range. They are where most bugs hide, because «<» versus «<=» only matters there.

:::key Fixed, human-written conditions are **deterministic**: the same inputs always give the same output (final practice Q6). That is the opposite of a model that learns from data.
`, alt: 'Draw a number line and mark where each range starts and ends. The boundary numbers are the fence posts; ask which side of the fence each post belongs to. If the range is written 13–21, both posts 13 and 21 are inside it.' },
      { id: 'p1.loops', title: 'Loops and tracing by hand', body: R`
A **loop** repeats code. «while» repeats while a condition is True; «for» repeats once for each item.

~~~linespython
n = 3                 ||| start
total = 0             ||| an **accumulator**: starts at 0, grows each pass
while n > 0:          ||| checked before EVERY pass
    total += n        ||| same as total = total + n
    n -= 1            ||| move toward stopping; without this the loop never ends
print(total)          ||| 3 + 2 + 1 = 6 (final practice Q7)
~~~

**Tracing** means running the code by hand with a table:

~~~text
pass   n before   total after   n after
1      3          3             2
2      2          5             1
3      1          6             0   → 0 > 0 is False, loop ends
~~~

«for i in range(2, 6):» gives i = 2, 3, 4, 5 (the stop value 6 is not included). «range(n)» is 0 … n−1.

:::tip Slide 9 lists four ways to understand code you did not write: set a breakpoint and step through, use Python Tutor, ask an approved LLM to explain it, or trace it by hand. Tracing by hand is the most reliable, and it is the only one allowed in the closed-resource quizzes.
`, alt: 'A loop is a checklist you walk around in a circle. At the top you ask the question (n > 0?). If yes, you do every step in the body and come back to the top. The table is your memory of where you are; write every change down.' },
      { id: 'p1.lists', title: 'Lists and changing them', body: R`
A **list** holds values in order: «values = [3, 2, 1]». Each item has an index starting at 0.

~~~linespython
values = [3, 2, 1]             ||| index 0 → 3, index 1 → 2, index 2 → 1
values[0] = values[1]          ||| copy what is at index 1 INTO index 0: [2, 2, 1]
values[2] = values[2] + 1      ||| 1 + 1 = 2: [2, 2, 2]
print(values)                  ||| [2, 2, 2] (final practice Q8)
values.append(9)               ||| add to the end: [2, 2, 2, 9]
len(values)                    ||| 4 items
~~~

:::warn Assignment copies from the right side into the left side. «values[0] = values[1]» changes index 0, not index 1.

- Lists are **mutable**: you can change items in place. Strings are not: «text[0] = "X"» is an error.
- «for v in values:» visits each item; «for i in range(len(values)):» visits each index.
`, alt: 'A list is a row of numbered lockers, starting at locker 0. values[0] = values[1] means: look in locker 1, copy what is there, and put the copy in locker 0. Locker 1 is unchanged.' }
    ] });

  // ---------------------------------------------------------------- p2
  topic('p2', { subject: 'py', title: 'Strings, slicing and palindromes', weight: 0.9, sources: 'Week 6 slides 4–11; Peer+ W6 Q1–Q2; Homework Week 6 (Wannabe Palindrome); final practice Q15–Q16; Week 10 quiz review 1',
    pitfalls: ['A slice never includes its stop index.', '«-2» as a stop means len − 2, which drops the last TWO characters.', '«.isalnum()» keeps digits too, not just letters.'],
    concepts: [
      { id: 'p2.index', title: 'Indexing and slicing', body: R`
Characters in a string are numbered from 0 to «len(string) − 1», or from «−len(string)» to «−1» counting from the end.

~~~text
 P   Y   T   H   O   N
 0   1   2   3   4   5     positive index →
-6  -5  -4  -3  -2  -1     negative index →
~~~

A **slice** «text[start:stop:step]» takes characters from start up to, **but not including**, stop.

~~~linespython
text = "PYTHON"
text[0:3]     ||| 'PYT': index 0 up to, but not including, 3
text[:3]      ||| 'PYT': start omitted = from the beginning
text[3:]      ||| 'HON': stop omitted = to the end
text[-3:]     ||| 'HON': the last 3 characters
text[:-2]     ||| 'PYTH': everything except the last 2
text[1:-1]    ||| 'YTHO': remove the first and last characters
text[::2]     ||| 'PTO': every second character
text[1::2]    ||| 'YHN': every second character starting at index 1
text[::-1]    ||| 'NOHTYP': the string reversed
~~~

:::exam Peer+ W6: «"algorithm"[2:-2]» is «"gorit"». The length is 9, so −2 means index 7; the slice is indexes 2–6. Final practice Q15: «"Python is cool"[1:4]» is «"yth"».

:::warn Out-of-range slices do not crash: «"abc"[1:100]» is «"bc"». Out-of-range single indexes do: «"abc"[5]» is an IndexError.
`, alt: 'Put the indexes on the gaps BETWEEN letters, like fence posts: |P|Y|T|H|O|N| has posts 0 to 6. A slice [a:b] cuts at post a and post b and keeps what lies between. That is why the stop letter is never included.' },
      { id: 'p2.methods', title: 'String methods, filters and join', body: R`
Strings come with **methods** you call with a dot:

- «s.lower()», «s.upper()»: change case. «s.strip()» removes spaces at the ends.
- «ch.isalnum()»: True if the character is a letter **or** a digit. «ch.isalpha()» letters only, «ch.isdigit()» digits only.
- «"".join(pieces)»: glue a sequence of strings together with nothing between them.
- «x in s»: True if x appears in s. «s[:i]» is everything before index i.

A **generator expression with a filter** builds a cleaned string in one line:

~~~linespython
clean = "".join(               ||| glue the kept characters together
    character.lower()          ||| what to keep: the lowercase version
    for character in text      ||| look at every character
    if character.isalnum()     ||| the filter: keep letters and digits only
)
~~~

:::exam Final practice Q16 asks what the «isalnum()» filter keeps: **letters and numeric digits**. Spaces and punctuation are dropped.

The Week 6 "find repeated letters" code checks each letter against the slice before it:

~~~python
for i in range(len(s)):
    if s[i] in s[:i] and s[i] not in repeated:
        repeated.append(s[i])
# "programming" → ['r', 'm', 'g']
~~~
`, alt: 'Read the one-line join from the middle out: "for each character in text, if it is a letter or digit, take its lowercase form", then join everything that survived. It is a sieve: the if is the mesh, the join collects what falls through.' },
      { id: 'p2.pal', title: 'Palindromes and the wannabe palindrome', body: R`
A **palindrome** reads the same forward and backward: «"level"», «"radar"». The course version ignores case, spaces and punctuation:

~~~linespython
def is_palindrome(s):
    clean = ''.join(ch.lower() for ch in s if ch.isalnum())   ||| keep letters/digits, lowercase
    return clean == clean[::-1]                               ||| compare with the reverse
~~~

:::exam Peer+ W6 Q1: «is_palindrome("Madam, I'm Adam 123321")» returns **False**. «isalnum» keeps the digits, so clean is «"madamimadam123321"»; its reverse starts with «"123321"». Two palindromes glued together are not a palindrome.

**Wannabe palindrome** (Homework Week 6): a substring where at most **one** character does not match its mirror partner. The mismatch makes a gap and cannot be the first or last character. Find the length of the longest one.

~~~text
"abcba"        → 5   already a palindrome
"abcbda"       → 6   core a-b-c-b-a plus one mismatch d
"abcd"         → 1   nothing longer than one character
"abbad"        → 4   "abba"; the d is not included
"aabdcbaakkk"  → 8   "aabdcbaa", asymmetric center
"axbbya"       → 2   "bb"; x and y would be TWO mismatches
~~~

:::tip A good approach: expand outward from every possible center, allowing one skipped character, and keep the longest length. Check short strings and edge cases (Week 10 review).
`, alt: 'Fold the string in half like paper. A palindrome lines up perfectly. A wannabe palindrome lines up except for one extra letter in the fold that has no partner; two unpaired letters break it.' }
    ] });

  // ---------------------------------------------------------------- p3
  topic('p3', { subject: 'py', title: 'Functions, dictionaries and edge cases', weight: 1.6, sources: 'Week 5–6 frequency algorithms; final practice Q9–Q14, Q18; Week 10 quiz review 1 (tracing a function)',
    pitfalls: ['«return» inside a loop ends the whole function on the first pass.', '«max(counts, key=counts.get)» returns a KEY, and raises an error when counts is empty.', 'A string without the «f» prefix does not fill in «{name}».'],
    concepts: [
      { id: 'p3.func', title: 'Functions, return and composition', body: R`
A **function** is a named, reusable piece of code. **Parameters** are its inputs; **return** sends a value back and ends the function immediately.

~~~linespython
def square(n):            ||| define a function with one parameter n
    return n * n          ||| hand the result back
def is_even(n):
    return n % 2 == 0     ||| % is remainder; even numbers leave 0. Returns True/False
def square_if_even(n):
    if is_even(n):        ||| functions can call other functions
        return square(n)
    return n              ||| only reached when n is odd
~~~

«square_if_even(6)» → 36 and «square_if_even(5)» → 5 (final practice Q14).

:::warn A misplaced return is a classic bug (final practice Q13):

~~~python
def check_name(votes, candidate):
    for vote in votes:
        if vote == candidate:
            return True
        return False        # inside the loop: runs on the FIRST non-match
~~~

«check_name(["Aria", "Bo"], "Bo")» returns False because the function returns after looking only at "Aria". Fix: move «return False» out of the loop, after it.

:::key «print» shows a value; «return» gives it back to the code that called the function. A function without return gives back «None».
`, alt: 'A return is an exit door. The moment Python walks through one, it leaves the function, even if it is in the middle of a loop. Ask of every return: "is it safe to leave right now, or have I not looked at everything yet?"' },
      { id: 'p3.dict', title: 'Dictionaries and frequency counting', body: R`
A **dictionary** maps **keys** to **values**: «counts = {"red": 2, "blue": 1}». Look up with «counts["red"]»; add or change with «counts["gold"] = 4».

The course's frequency-counting pattern (Week 5, reused in Week 6 for BPE):

~~~linespython
def most_common(items):
    counts = {}                                   ||| empty dictionary
    for item in items:
        counts[item] = counts.get(item, 0) + 1    ||| current count, or 0 if new, plus 1
    return max(counts, key=counts.get)            ||| the KEY whose count is largest
~~~

- «counts.get(item, 0)» returns the current count, or 0 when the item has not been seen yet (final practice Q11). A plain «counts[item]» would raise KeyError for a new item.
- «max(counts, key=counts.get)» loops over the keys and compares them by their counts.

Another way to count, from final practice Q12:

~~~python
diction = {}
for letter in word:
    if letter not in diction.keys():
        diction[letter] = 0
    diction[letter] += 1
# word = 'brontosaurus' → diction['o'] is 2, so diction.get('o', 0) + 4 is 6
~~~
`, alt: 'A dictionary is a tally sheet: one row per thing you have seen, with a running count. counts.get(item, 0) means "look up the row; if there is no row yet, pretend it says 0". Then add one and write it back.' },
      { id: 'p3.edge', title: 'Edge cases and errors', body: R`
An **edge case** is an unusual but legal input: an empty list, a single item, a tie, a negative value, a boundary value, a huge input. Code that works on ordinary data often breaks on these.

:::exam Final practice Q9/Q10: calling «most_common([])» **raises an error because max() is applied to an empty collection** (ValueError). It does not return None or 0.

Common errors you should recognise:

- **TypeError**: wrong type, e.g. «"18" + 1».
- **ValueError**: right type, bad value, e.g. «max([])» or «int("abc")».
- **KeyError**: missing dictionary key, e.g. «counts["zebra"]».
- **IndexError**: list or string index out of range.
- **An infinite loop**: the loop variable never moves toward the stopping condition.

A safer version handles the edge case first:

~~~python
def most_common(items):
    if not items:          # empty list
        return None        # or raise a clear error, as the spec says
    ...
~~~
`, alt: 'Before trusting a function, ask four questions: what if the input is empty? what if it is exactly at a boundary? what if two things tie? what if it is huge? Each question is a test you should run.' },
      { id: 'p3.format', title: 'Building output strings', body: R`
An **f-string** fills in values: «f"Total: {total} mm"». Escape sequences control layout: «\n» starts a new line, «\t» inserts a tab.

Final practice Q18 asks which return statement builds a **four-line** string with these exact labels:

~~~linespython
return (
    f"Station: {name}\n"                ||| f prefix fills in {name}; \n ends line 1
    f"Total rainfall: {total} mm\n"     ||| adjacent strings in ( ) are joined automatically
    f"Rainy days: {rainy}\n"
    f"Driest day index: {driest}"       ||| no \n after the last line
)
~~~

:::warn Two wrong options in Q18: the version without «f» prints the literal words «name», «total»…; the version with «\t» puts everything on ONE line separated by tabs. Returning a list is not a string at all.
`, alt: 'Count the lines you need, then count the \n characters: four lines need three newlines between them. Then check every piece with braces has an f in front of its quote.' }
    ] });

  // ---------------------------------------------------------------- p4
  topic('p4', { subject: 'py', title: 'Testing and checking code (including AI code)', weight: 1.1, sources: 'Week 6 slide 9 and Peer+ W6; Week 9 "Prompt, then verify"; final practice Q4, Q19, Q20; Quiz 4 practice Q6–Q7',
    pitfalls: ['One passing ordinary test is not evidence for empty, boundary or large inputs.', 'Asking the same AI to confirm its own code is not verification.', 'Setup = assignments, Call = the function call, Check = the assertion.'],
    concepts: [
      { id: 'p4.unit', title: 'Unit tests: setup, call, check', body: R`
A **unit test** checks one small piece (a function) on one input. The course uses Python's «unittest» style (and WebCAT runs tests like these on your homework).

~~~linespython
def test_adult_normal_weight(self):                 ||| test methods start with test_
    weight = 70                                     ||| **Setup**: prepare the inputs
    height = 1.75                                   ||| Setup
    result = classify_bmi_adult(weight, height)     ||| **Call**: run the function under test
    self.assertEqual(result, "Normal weight")       ||| **Check**: compare with the expected value
~~~

:::exam Final practice Q19: Setup = the variable assignments; Call = the function call; Check = the assertion.

- «assertEqual(a, b)» passes if a == b. «assertTrue(x)» passes if x is True.
- A test **passes** if the check holds; it **fails** if the check is false, and it **errors** if the code crashes.

:::exam Peer+ W6: «self.assertTrue(is_palindrome("Madam, I'm Adam 123321"))» **fails**, because the function returns False.
`, alt: 'Arrange, act, assert. Set the table (setup), eat the meal (call), check whether you are full (assert). Every test has the same three beats.' },
      { id: 'p4.cases', title: 'Choosing strong test cases', body: R`
Good tests cover different **kinds** of input, not just more of the same:

- **Normal** values, the everyday case.
- **Boundary** values: exactly on a threshold, and one on each side (below / equal / above).
- **Empty** inputs: «""», «[]», «{}».
- **Unusual** values: negative readings, ties, all-negative lists, names with extra spaces.
- **Large** inputs: long lists or strings, to catch slow code.

:::exam Final practice Q20: for functions that clean names, filter invalid readings, count strict thresholds and find the first lowest valid index, the strongest set tests **a name with extra spaces, an empty readings list, negative readings, values below/equal/above a threshold, a tied minimum, and an all-negative list**. Testing only long ordinary lists, or only a complete report, misses the edge cases.

:::warn "Strict threshold" means «>» not «>=»: the value exactly equal to the threshold must NOT count. Only a test with an equal value can catch that bug.
`, alt: 'Imagine trying to break the function on purpose. What would a sneaky user type? Nothing, a space, a negative number, the exact cutoff, two equal values. Every way you can think of to break it is a test case.' },
      { id: 'p4.ai', title: 'Checking AI-generated code', body: R`
The slides mark code like «find_repeated_letters» and «is_palindrome» with "GPT-4o generated this code" and remind you: **like any AI-generated code, check you understand it before you trust it.**

:::exam Final practice Q4: an AI-generated function passes one ordinary test, but will be used with empty, boundary and large inputs. Next step: **review the code line by line and create tests for normal, boundary, empty and large inputs.** Not: deploy it, shorten it, or ask the same AI to confirm it.

From the Week 9 "Prompt, then verify" slide:

- **Prompting**: ask for a plan before code; give context (files, limits, what done looks like); work in small steps.
- **Verifying**: run it (do not trust code you have not executed); try edge cases; ask why it chose something, then check the answer. "A fast answer is not always a correct answer."

:::key **Positive skepticism** (final practice Q51, Quiz 4 practice Q6): when an AI prototype looks promising on a project where correctness matters, **test edge cases and review the findings before relying on it**. Do not deploy right away; do not abandon AI entirely.

A beginner who uses AI well ends up in a role closer to **a senior engineer reviewing and refining others' code** (Quiz 4 practice Q7).
`, alt: 'Treat AI output like a classmate\'s homework you are about to sign your name to. You would read every line, run it, and try to break it first. Asking the same classmate "are you sure?" is not checking.' }
    ] });

  // ---------------------------------------------------------------- p5
  topic('p5', { subject: 'py', title: 'Algorithms: frequency, efficiency, recursion, DP and BPE', weight: 1.1, sources: 'Week 6 slides 17–27; Class Activity Week 6 (BPE by hand); Peer+ W6 Q3–Q4; final practice Q17, Q22–Q24',
    pitfalls: ['Multiply BPE pair counts by each word\'s frequency.', 'After a merge, the two old symbols are gone in that spot.', 'Plain recursion for the staircase is O(2ⁿ); the DP table is O(n).'],
    concepts: [
      { id: 'p5.freq', title: 'Frequency, search and moving windows', body: R`
Many course algorithms have the same instinct: **scan everything, tally, find the biggest count, act on it** (BPE handout). You have seen it in most_common (frequency), check_name (search) and the stats exercises.

A **moving average** with window k averages every consecutive group of k values. The windows overlap and slide by one:

~~~text
data: 10, 12, 14, 16, 18     window 3
(10+12+14)/3 = 12
(12+14+16)/3 = 14
(14+16+18)/3 = 16            → 12, 14, 16   (final practice Q17)
~~~

n values with window k give **n − k + 1** averages.

~~~python
def moving_average(data, k):
    return [sum(data[i:i + k]) / k for i in range(len(data) - k + 1)]
~~~
`, alt: 'Picture a cardboard frame that shows k numbers at a time. Average what you see, slide the frame one number to the right, repeat until the frame hits the end.' },
      { id: 'p5.bigo', title: 'Efficiency and Big-O', body: R`
**Big-O** describes how the work grows as the input size n grows (Unit Quiz 2 SLO: "how performance changes as input size grows").

- **O(1)**: constant, e.g. «values[3]».
- **O(n)**: one pass over the input, e.g. a for loop that counts.
- **O(n²)**: a loop inside a loop over the same data, e.g. checking every pair. «s[i] in s[:i]» inside a loop over s is also roughly O(n²), because «in» scans the slice.
- **O(2ⁿ)**: doubling work, e.g. the plain recursive staircase.

:::key Dynamic programming "avoids redundant work by storing subproblem results in a table, transforming O(2ⁿ) recursion into O(n) efficiency" (Week 6 slide 26). The DP staircase uses O(n) space, which can be optimised to O(1) by keeping only the last two values.
`, alt: 'Ask: if I double the input, what happens to the work? Same → O(1). Doubles → O(n). Four times → O(n²). Squares itself → exponential.' },
      { id: 'p5.rec', title: 'Recursion and the staircase', body: R`
A **recursive** function calls itself on a smaller problem. It needs a **base case** that stops the calls and a **recursive case** that moves toward it.

**Staircase problem**: n stairs, you take 1 or 2 steps at a time. How many ways reach stair n? The last move is either a 1-step from stair n−1 or a 2-step from n−2, so

«F(n) = F(n−1) + F(n−2)», with «F(0) = 1», «F(1) = 1».

~~~linespython
def count_paths(n):
    if n <= 1:                                     ||| base case: one way (stand still / one step)
        return 1
    return count_paths(n - 1) + count_paths(n - 2) ||| recursive case: the two possible last moves
~~~

«count_paths(5)» → 8 (Peer+ W6). The values are 1, 1, 2, 3, 5, 8, 13… the Fibonacci numbers (the slides' Fibonacci uses the same «if n < 2: return 1»).

:::warn Without memory, this recomputes the same subproblems again and again: O(2ⁿ).
`, alt: 'Stand on stair n and ask: how did I get here? Either from one stair below or two stairs below. So the number of ways to reach n is (ways to reach n−1) + (ways to reach n−2). Keep asking until you reach the bottom, where the answer is 1.' },
      { id: 'p5.dp', title: 'Dynamic programming tables', body: R`
**Bottom-up DP (tabulation)** fills a table from the base cases up:

~~~linespython
def climb_stairs(n):
    if n <= 1: return 1
    dp = [0] * (n + 1)            ||| dp[i] = ways to reach stair i
    dp[0], dp[1] = 1, 1           ||| base cases
    for i in range(2, n + 1):     ||| i = 2 … n
        dp[i] = dp[i-1] + dp[i-2] ||| each entry from the two before it
    return dp[n]
~~~

~~~text
i      0  1  2  3  4  5  6
dp[i]  1  1  2  3  5  8  13     climb_stairs(6) = 13 (final practice Q24)
~~~

**Variant** (Peer+ W6): steps of 1, 2 **or 3**, so «dp[i] = dp[i-1] + dp[i-2] + dp[i-3]» with «dp[0], dp[1], dp[2] = 1, 1, 2». Right after the iteration «i == 5», «dp = [1, 1, 2, 4, 7, 13, 0, 0]»: entries past index 5 are still 0.
`, alt: 'Recursion asks the question from the top down and forgets the answers. DP writes every answer on a sticky note in a row (the table), starting from the bottom, so each new note is just a sum of notes already on the wall.' },
      { id: 'p5.bpe', title: 'Byte-pair encoding (how tokenizers are built)', body: R`
Before an LLM reads text it splits it into **tokens**. GPT's tokenizer was built with **byte-pair encoding (BPE)**, which you ran by hand in the Week 6 class activity:

1. **Split** every word into characters, with «*» marking the end of the word.
2. **Count** every adjacent pair across all words, **multiplied by the word's frequency**.
3. **Merge** the winning pair everywhere into one new symbol. Repeat.

~~~text
corpus:  low ×5  lower ×2  lowest ×2  newer ×6  newest ×3
newer ×6 = n · e · w · e · r · *   adds 6 to (n,e) (e,w) (w,e) (e,r) (r,*)
~~~

:::key Once two symbols merge they become ONE unit: «l · o · w · *» merged on (l, o) becomes «lo · w · *» (final practice Q22). "o" no longer exists alone in that word.

:::exam Final practice Q23: if three pairs tie for the highest count and two groups pick different tied pairs, their final token lists may differ, because **different valid tie choices create different later adjacencies and merge opportunities**. Neither group is wrong.

There is no understanding of English here, just counting at massive scale: the same frequency-counting algorithm from Week 5, applied to adjacent pairs, over and over.
`, alt: 'BPE is like a game of glueing tiles. Every round you look for the two tiles that sit next to each other most often across the whole collection, and you glue every such couple into a single bigger tile. Glued tiles never come apart, and they can be glued again later.' }
    ] });

  // ---------------------------------------------------------------- l1
  topic('l1', { subject: 'ai', title: 'Using and comparing AI models responsibly', weight: 1.2, sources: 'Unit Quiz 2 SLOs (Week 3: comparing LLMs); Week 9 slides 2–5 (ARC, coding agents, permissions); final practice Q1–Q3, Q46, Q52; KC4 Construction',
    pitfalls: ['A gateway sends requests to providers; a hub publishes and shares models.', 'Turn web search off to compare what models themselves know.', 'Never paste sensitive data into a public LLM.'],
    concepts: [
      { id: 'l1.compare', title: 'Gateways, hubs and fair comparisons', body: R`
In Week 3 you investigated and compared LLMs "based on performance, resource-usage, capabilities, limitations, and use cases". Three ideas come back on the final practice:

- **AI model gateway**: **sends requests to model-provider endpoints through a common interface** (Q1). You write one kind of request; the gateway routes it to OpenAI, Anthropic, an open model, etc. It does not build models or make them open source.
- **Online AI model hub** (such as Hugging Face): **publishes, documents, shares and discovers AI models and datasets** (Q2).
- **Fair comparison**: when comparing models' built-in knowledge and reasoning, **disable web search**, because it **isolates the models' behavior from the extra capabilities of a search tool** (Q3).

:::term **Endpoint** = the web address an API request is sent to. **Open-weight / open-source model** = a model whose weights you can download and run yourself.

:::tip Compare models on the same prompt, the same settings, and the same tools. Note speed and cost (resource usage) as well as answer quality.
`, alt: 'A gateway is a universal remote: one set of buttons, many TVs. A hub is a library: you browse the shelves and borrow a model. And a fair race needs everyone running without a bicycle, so turn web search off for all of them.' },
      { id: 'l1.tools', title: 'Chatbots, coding agents and ARC', body: R`
**ARC LLM** is VT's free LLM service (Week 5): your data stays inside VT; models included gpt-oss-120b, DeepSeek-V4.1-Flash and GLM-5.3, with limits of 60 requests a minute and 1,000 an hour.

- **Chat**: you paste code in and copy answers back by hand.
- **Coding agent**: it reads your files, edits them and runs commands. You review the result. "An agent acts on your codebase, so you stay responsible for it."

**Set permissions on purpose** (Week 9): open only your project folder; keep secrets (API keys, passwords, «.env» files) out of it, because **being in .gitignore does not hide a file from the editor**; read each edit and command before accepting it, especially deletes, installs and «git push». Do not auto-approve.

:::warn Your API key is personal. Never put it in your repo or paste it in a chat. Store it in your home folder (for example «~/.arc_api_key»), not the project folder, so it is less likely to end up in Git (final practice Q55).
`, alt: 'A chatbot is a consultant you talk to; an agent is a contractor with keys to your house. You would not hand a contractor keys to rooms they do not need, and you would check their work before paying.' },
      { id: 'l1.learn', title: 'Learning with AI without losing understanding', body: R`
**Anthropic's study of 52 junior engineers** learning a new Python library: the group that **coded by hand scored higher (67%)** on the follow-up comprehension quiz than the group with AI access (50%) (final practice Q46). Among those who used AI, the high scorers (65–86%) **asked the AI follow-up and "why" questions and built understanding while coding**, instead of just producing code (KC4).

**Cognitive debt** builds when you submit code you cannot explain (Week 9, citing "Understanding is the new bottleneck"). To stay in the loop: get explanations (background, then goal, then code), ask the agent to quiz you on your codebase before you push, and document your code in your own words.

**Privacy**: pasting sensitive data such as patient records into a public cloud LLM is risky because **inputs may be stored or used for training and exposed** (final practice Q52).

:::key "Code that compiles, has zero tests, and that nobody but the author could read six months from now has **finished only the coding step**, not the rest of construction" (KC4).
`, alt: 'AI can carry your backpack, but if it also walks the trail for you, you never learn the route. Use it like a tutor you question, not a ghostwriter you copy.' }
    ] });

  // ---------------------------------------------------------------- l2
  topic('l2', { subject: 'ai', title: 'How LLMs are built, prompted and limited', weight: 1.8, sources: 'Final practice Q78, Q85–Q91, Q94, Q97 (the LLM questions); Week 6 BPE; Week 13 embeddings. The Week 1–5 LLM slides are not in the folder, so these lessons are built from those questions.',
    pitfalls: ['Pre-training is self-supervised on unlabeled text; fine-tuning uses labeled pairs.', 'A chat model = a base model + instruction fine-tuning.', 'Temperature, top-p, top-k and penalties only shape the NEXT-token choice.'],
    concepts: [
      { id: 'l2.transformer', title: 'Tokens, embeddings, attention and MLPs', body: R`
Inside a **transformer** (the architecture behind GPT and Claude), text flows like this (final practice Q78):

1. The text is split into **tokens** (BPE, Week 6).
2. Each token is encoded as a **high-dimensional vector** (an embedding: a list of numbers for its meaning).
3. **Attention** combines a token's embedding with the others to add **context** ("bank" near "river" vs near "money").
4. A **multilayer perceptron (MLP)** refines each embedding individually using nonlinear patterns.
5. Layers repeat; at the end the model gives a probability for every possible **next token**.

:::term **Context window** = how many tokens the model can look at at once. **System message** = instructions placed before the conversation that set the model's role and rules.

:::warn Distractors to reject: "tokens remain plain words", "a vector database assigns labels", "RAG performs all matrix operations". RAG and vector databases are outside the model.
`, alt: 'Each word becomes a point in a huge meaning space. Attention lets every word look around the sentence and shift its point toward what it means here. The MLP then polishes each point on its own. Repeat many times, then guess the next word.' },
      { id: 'l2.training', title: 'Pre-training, fine-tuning and instruction tuning', body: R`
An LLM is trained in stages:

- **Pre-training**: **self-supervised learning without labels, based on next-word prediction over a very large corpus** (final practice Q90). The "answer" is just the next word, already in the text. This produces a **base model**.
- **Fine-tuning**: **adjusts model parameters**, **uses labeled data**, **relatively small amounts** of data, and **occurs later** in the process (Q88, multiple answer). Example: labeled article → summary pairs.
- **Instruction fine-tuning**: trains on many instruction → response examples so the model follows user requests in a chat.

:::exam Q89: to build a broad model, specialise it for article summarization, then make it respond well to many instructions in chat: **pre-train self-supervised on a large corpus, fine-tune on labeled article-summary pairs, then instruction fine-tune.**

:::key **Base vs chat model** (Q91): a base model is **not** instruction fine-tuned; a chat model **is**. Their difference is not just context-window size, and a base model is not "always multimodal".

Fine-tuning can also be used for harm: researchers showed guardrails can be bypassed **by fine-tuning a system to generate toxic material or by hiding messages in images** (Q77).
`, alt: 'Pre-training is reading the whole library to learn how language goes. Fine-tuning is a short course on one job with an answer key. Instruction tuning is customer-service training: how to respond helpfully when someone asks for something.' },
      { id: 'l2.prompt', title: 'Prompting and reasoning', body: R`
- **Standard chain-of-thought (CoT)** prompting gives the model **a worked reasoning example** in the prompt, so it imitates step-by-step reasoning.
- **Zero-shot CoT** is a **single prompt** with no example, typically adding "Let's think step by step."
- A **reasoning ("thinking") model** **generates intermediate tokens before the answer** on its own (final practice Q85).

:::warn None of these change the model's weights, need labeled fine-tuning data in the prompt, or use a vector database.

**Agents** (Q97): a system that must create a multi-step plan, retain state, make decisions, use tools and check progress needs **the LLM placed inside an agentic workflow that adds planning and verification**, with state and decision-making. A plain chatbot is not an agent, and a bigger context window does not make planning appear by itself.

Prompting tips from Week 9: ask for a plan before code, give context, work in small steps.
`, alt: 'Standard CoT: "here is how I solved a similar one, now you". Zero-shot CoT: "think it through step by step". Reasoning model: the model already talks to itself before answering, without being told.' },
      { id: 'l2.decode', title: 'Decoding parameters', body: R`
At every step the model gives probabilities for the next token. **Decoding parameters** decide how one is picked (final practice Q94):

- **Temperature**: concerns the probabilities attached to the next token. Low → sharper, more predictable; high → flatter, more varied.
- **Top-p** (nucleus sampling): sample only from the smallest set of tokens whose **cumulative probability** reaches p.
- **Top-k**: sample only from the **k most likely** tokens. Top-k = 1 always takes the single most likely token.
- **Penalties** (frequency / presence): **discourage repetition** or tokens already present.

:::warn They do not choose the model, create embeddings, perform RAG, set the context window or add training data.
`, alt: 'Imagine a bag of candidate next words weighted by probability. Temperature reshapes the weights, top-k throws away all but the k heaviest, top-p keeps the heaviest until they add up to p, and penalties lighten words you have already used.' },
      { id: 'l2.limits', title: 'Known limits and their fixes', body: R`
- **The Reversal Curse** (Q86): a model that learns "A is B" can fail on "B is A". Next-word training learns facts in one direction.
- **Arithmetic** (Q87): LLMs get higher accuracy **by using external tools, such as translating the problem into a Python program**, not by "switching to math mode".
- **Hallucination**: fluent but false answers. **RAG** (retrieval-augmented generation, Week 13) retrieves relevant documents first and gives them to the LLM, so the answer is grounded in real sources.
- **Out-of-date knowledge**: the model only knows its training data; tools and RAG can add current information.

:::tip Week 12 homework "Slowing down in a move-fast world": where wrong answers matter (hospital security), RAG, hallucination checks and verifying the LLM's answers are essential.
`, alt: 'An LLM is a brilliant improviser with a fixed memory. Give it a calculator for math, a library card (RAG) for facts, and do not expect it to read its memories backwards.' }
    ] });

  // ---------------------------------------------------------------- l3
  topic('l3', { subject: 'ai', title: 'Computing infrastructure: hardware, networks and SSH', weight: 1.6, sources: 'Final practice Q79–Q84, Q92–Q93, Q95; KC3 (energy). The Week 3 networking slides are not in the Final Exam folder; these lessons follow the practice questions.',
    pitfalls: ['The private key is never sent during SSH login.', 'authorized_keys lives on the server; known_hosts on the client.', 'Internet layer ↔ IP address; Network Access ↔ MAC address; Transport ↔ port.'],
    concepts: [
      { id: 'l3.hw', title: 'CPUs, GPUs and models that do not fit', body: R`
**CPUs** emphasize **general-purpose flexibility and low-latency control**; **GPUs and AI accelerators** emphasize **high throughput on parallel work** such as matrix multiplication (final practice Q92).

:::term **Latency** = how long one task takes. **Throughput** = how much work finishes per second. They are not the same thing.

Training big models across many GPUs (Q83):

- **Data parallelism**: a **full model replica on each GPU**, each processing **different mini-batches**; results are combined.
- **Pipeline parallelism**: **different stages (layers) on different GPUs**, passing **microbatches** from stage to stage.

When a model does not fit on one GPU (Q84), each fix has a trade-off:

- **Quantization**: store numbers with **fewer bits**; may **reduce precision**.
- **Sharding**: **split model or runtime data across GPUs**; **adds communication**.
- **Offloading**: **move selected data to CPU memory or disk**; **may increase latency**.
`, alt: 'Data parallelism: ten identical kitchens each cooking a different batch of the same recipe. Pipeline parallelism: one long kitchen where station 1 chops, station 2 fries, station 3 plates, and plates move down the line.' },
      { id: 'l3.net', title: 'Networks: layers, addresses and security', body: R`
The **TCP/IP model** has four layers, each with its own kind of address (final practice Q93):

~~~text
Application      names and protocols (HTTP, DNS, SSH)
Transport        port numbers (TCP, UDP)        e.g. port 80, port 22
Internet         IP addresses                   e.g. 128.173.x.x
Network Access   MAC addresses                  the hardware address of a network card
~~~

:::exam Q93: the correct pair is **Internet Layer – IP address**.

- **DNS** turns names like «cs.vt.edu» into IP addresses. **IPv6** is the newer, longer IP address format. A **CDN** stores copies of content close to users.
- An **Intrusion Detection System (IDS)** **monitors network traffic for suspicious activity and potential threats** (Q82).

You also met HTTP in Week 8: one request, one response, with a status code (see Containers).
`, alt: 'Sending a letter: the street address gets it to the building (IP), the apartment number gets it to the right person inside (port), and the mail carrier only needs to know the next mailbox on their route (MAC).' },
      { id: 'l3.ssh', title: 'SSH keys', body: R`
You log in to rlogin and push to git.cs.vt.edu with **SSH keys**: a **private key** (secret, stays on your computer) and a **public key** (safe to share).

How key authentication works (final practice Q79): **the server challenges the client; the client uses the private key to create a cryptographic proof; the server verifies the proof using the stored public key; the private key is never sent.**

:::exam Q80: **authorized_keys** is on the **server** and contains the public keys allowed to log in. **known_hosts** is on the **client** and stores trusted **server host keys** (so you notice if a server's identity changes).

**Too many keys** (Q81): with separate personal and work GitHub keys, SSH may offer too many keys and be rejected. Fix: in «~/.ssh/config», **create separate Host aliases, give each the right IdentityFile, and set IdentitiesOnly yes** so SSH uses only that key.

~~~text
Host github-work
    HostName github.com
    IdentityFile ~/.ssh/id_work
    IdentitiesOnly yes
~~~
`, alt: 'The server holds a padlock you gave it (public key). It sends you a locked box; only your key (private) can open it and send back the right answer. Your key never leaves your pocket.' },
      { id: 'l3.env', title: 'Energy and water costs of AI', body: R`
- **Water**: the large water footprint of AI data centers comes mainly from **cooling systems required to prevent hardware failure** (final practice Q95). GPUs do not "consume water to process language".
- **Energy**: in design trade-offs, **energy cost varies significantly by which model you use and how capable a response you actually need** (KC3). It is not fixed, and it is not zero.
- **News (Week 14)**: proposals for AI data centers in orbit argue they could reduce pressure on power grids and water supplies; scientists point out cooling, cost, debris and collision risks.

:::tip Picking a smaller model for a simple task is an engineering decision that saves energy, money and time.
`, alt: 'Every AI answer turns electricity into heat inside a chip. The bigger the model, the more heat; and the heat has to go somewhere, usually into cooling water.' }
    ] });

  // ---------------------------------------------------------------- l4
  topic('l4', { subject: 'ai', title: 'AI ethics, bias and society', weight: 0.9, sources: 'Final practice Q77, Q98–Q100; Week 11 data ethics slide; Week 12 homework readings',
    pitfalls: ['Under-representing a group\'s perspective is representation bias.', 'Guardrails can be bypassed by fine-tuning or hidden messages in images.', 'Removing names does not make data anonymous.'],
    concepts: [
      { id: 'l4.bias', title: 'Kinds of bias in AI systems', body: R`
A model trained on biased data repeats the bias (Week 11). Three kinds from the course:

- **Historical bias**: the data faithfully reflects a world that was unfair (for example past hiring decisions).
- **Representation bias**: some groups or perspectives are **missing or under-represented** in the data.
- **Aggregation bias**: one model is used for groups that actually behave differently.

:::exam Final practice Q98: text generation that defaults to describing European explorers as "discovering" inhabited lands, rather than describing events from the perspective of indigenous populations, matches **representation bias** (the answer key's choice): the indigenous perspective is under-represented in the training text.

Ask "**who is missing from the data?**" (Week 11 data ethics).
`, alt: 'If almost every book in the library tells a story from one side, a model that learned from that library will tell it from that side too. The missing side is a representation gap.' },
      { id: 'l4.safety', title: 'Guardrails, safety and functionality', body: R`
**Guardrails** are the safety behaviours added to a model (refusing harmful requests). Researchers showed they **can be bypassed by fine-tuning the system to generate toxic material, or by hidden messages in images** (final practice Q77).

Companies balance **safety and functionality** when fine-tuning **by restricting harmful data while making sure models remain versatile and useful** (Q100), not by ignoring content, disabling fine-tuning altogether, or prioritising one side completely.
`, alt: 'A guardrail on a mountain road must stop cars going over the edge without closing the road. Too weak and people get hurt; too strong and nobody can drive.' },
      { id: 'l4.society', title: 'Societal risks and data ethics', body: R`
Potential societal risks of AI-generated content (final practice Q99, select all):

- **The widespread dissemination of hate speech**, amplifying social tensions.
- **The rapid spread of disinformation**, undermining trust in institutions.
- **The use of advanced AI systems to bypass online content moderation.**

("AI cannot write persuasive political content" is false: it can, which is part of the risk.)

**Data ethics** (Week 11):

- **Consent**: did people agree to their data being used this way? Terms of service rarely count as real understanding.
- **Bias**: who is missing from the data?
- **Privacy**: removing names is not enough; Netflix's "anonymous" ratings were matched to real people using public reviews.

**Quality failures** (KC13): the CrowdStrike outage (a testing failure) and the National Public Data breach (a security failure: no encryption of sensitive data at rest) are both quality failures in the full sense.
`, alt: 'Ask three questions of any dataset or AI output: Did the people in it agree? Who is left out? Could someone be identified or harmed if it spread?' }
    ] });
})(window.CS);
