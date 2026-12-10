/* CS 2104 Prep: hand-written questions, part 1 (Python and AI units).
   New wording in the style of the Peer+ questions, knowledge checks, Ungraded Quiz 4 Practice and the practice final.
   Every item is tagged with topic, concept and level (1 learn, 2 quiz, 3 exam). */
(function (CS) {
  'use strict';
  const R = String.raw;
  const B = CS.BANK = CS.BANK || [];
  const count = {};
  const o = (t, ok, why, mis) => ({ t, ok: !!ok, why: why || '', mis: mis || '' });
  function add(topic, concept, level, type, q, rest) {
    count[topic] = (count[topic] || 0) + 1;
    B.push(Object.assign({ id: topic + '-' + count[topic], topic, concept, level, type, q, src: 'bank' }, rest));
  }
  CS._bankAdd = add; CS._o = o;

  // ======================= p1 Python basics =======================
  add('p1', 'p1.vars', 1, 'mcq', R`What is printed?
~~~python
x = 4
y = x
x = x + 3
print(x, y)
~~~`, { options: [o('7 4', 1), o('7 7', 0, '«y = x» copied the number 4 into y; changing x later does not touch y.', 'assign-direction'), o('4 7', 0, 'The assignment «x = x + 3» changes x, not y.', 'assign-direction'), o('4 4', 0, '«x = x + 3» stores 7 back in x.', 'assign-direction')], explain: 'Assignment evaluates the right side, then stores it in the name on the left. y keeps 4; x becomes 7.', strategy: 'tracetable' });
  add('p1', 'p1.vars', 1, 'mcq', R`A program runs «age = input("Age? ")» and the user types 19. What does «age + 1» do?`, { options: [o('Raises a TypeError: age holds the string "19"', 1), o('Gives 20', 0, 'input() always returns a string; convert it with int() first.', 'input-str'), o('Gives "191"', 0, 'Adding a str and an int is an error; "19" + "1" would give "191".', 'input-str'), o('Gives 19.1', 0, 'Nothing here makes a float.', 'input-str')], explain: '«input()» returns text. Use «age = int(input("Age? "))» before doing math (final practice Q5).', strategy: 'edgecase' });
  add('p1', 'p1.vars', 2, 'mcq', R`What is printed?
~~~python
a = 10
b = 3
print(a // b, a % b, a / b)
~~~`, { options: [o('3 1 3.3333333333333335', 1), o('3.33 1 3', 0, '«//» is floor division (a whole number); «/» is true division.'), o('3 3 3.3333333333333335', 0, '«%» gives the remainder: 10 = 3·3 + 1.'), o('3 1 3', 0, '«/» always gives a float in Python 3.')], explain: '10 // 3 = 3, 10 % 3 = 1, 10 / 3 ≈ 3.333.', strategy: 'tracetable' });
  add('p1', 'p1.cond', 1, 'mcq', R`What is printed for «score = 80»?
~~~python
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
elif score >= 70:
    print("C")
else:
    print("F")
~~~`, { options: [o('B', 1), o('B and C', 0, 'An if/elif chain runs only the FIRST true branch.', 'cond-skip'), o('C', 0, '80 >= 80 is true, so the B branch runs first.', 'boundary-off'), o('F', 0, 'A branch above else was true.')], explain: 'The checks happen top to bottom and stop at the first true one: 80 >= 90 is false, 80 >= 80 is true → B.', strategy: 'boundary' });
  add('p1', 'p1.cond', 2, 'mcq', R`A wellness check prints "Low" for sleep under 6 hours, "OK" for 6 through 8, and "High" above 8. Which inputs test every boundary?`, { options: [o('5, 6, 8, 9', 1), o('3, 7, 12', 0, 'These are one value per range; none sit on the edges where < and <= differ.', 'test-one-case'), o('6 and 8', 0, 'You also need a value just outside each edge.', 'boundary-off'), o('7 only', 0, 'One test cannot reach three branches.', 'test-one-case')], explain: 'Test both sides of each edge: 5|6 and 8|9. That catches a < written where <= was meant.', strategy: 'boundary' });
  add('p1', 'p1.cond', 2, 'mcq', R`What does this print for «n = 0»?
~~~python
if n > 0:
    print("positive")
if n == 0:
    print("zero")
else:
    print("negative")
~~~`, { options: [o('zero', 1), o('zero and negative', 0, 'The else belongs to the SECOND if; n == 0 is true, so else is skipped.', 'cond-skip'), o('negative', 0, 'n == 0 is true.', 'cond-skip'), o('Nothing', 0, 'The second if runs on its own.')], explain: 'Two separate ifs: the first is false (nothing printed); the second is true → zero; its else is skipped.', strategy: 'tracetable' });
  add('p1', 'p1.loops', 1, 'mcq', R`How many times does the body run?
~~~python
for i in range(2, 10, 3):
    print(i)
~~~`, { options: [o('3 times (2, 5, 8)', 1), o('4 times (2, 5, 8, 11)', 0, 'range stops BEFORE 10; 11 is past it.', 'range-stop'), o('8 times', 0, 'The step is 3, not 1.', 'range-stop'), o('2 times', 0, '8 is still less than 10.', 'range-stop')], explain: 'range(start, stop, step) yields start, start+step, … while the value is < stop.', strategy: 'tracetable' });
  add('p1', 'p1.loops', 2, 'mcq', R`What is printed?
~~~python
total = 0
k = 1
while k < 5:
    total = total + k
    k = k + 2
print(total)
~~~`, { options: [o('4', 1), o('9', 0, 'k = 5 fails the test «k < 5», so 5 is never added.', 'loop-off-one'), o('1', 0, 'The loop runs again with k = 3.', 'loop-off-one'), o('6', 0, 'k takes the values 1 and 3 only.')], explain: 'k = 1 → total 1; k = 3 → total 4; k = 5 stops the loop.', steps: ['k=1 <5: total=1, k=3', 'k=3 <5: total=4, k=5', 'k=5: test fails, print 4'], strategy: 'tracetable' });
  add('p1', 'p1.lists', 1, 'mcq', R`What is printed?
~~~python
a = [1, 2, 3]
b = a
b.append(4)
print(a)
~~~`, { options: [o('[1, 2, 3, 4]', 1), o('[1, 2, 3]', 0, '«b = a» makes b another name for the SAME list; it is not a copy.', 'alias-copy'), o('[4]', 0, 'append adds to the end.'), o('An error', 0, 'This is valid.')], explain: 'Lists are shared by reference. Use «b = a.copy()» or «a[:]» for an independent copy.', strategy: 'tracetable' });
  add('p1', 'p1.lists', 2, 'mcq', R`What is printed?
~~~python
values = [3, 8, 1]
values.sort()
values.insert(0, 9)
print(values, len(values))
~~~`, { options: [o('[9, 1, 3, 8] 4', 1), o('[1, 3, 8, 9] 4', 0, 'insert(0, 9) puts 9 at index 0; it does not re-sort.'), o('[9, 3, 8, 1] 4', 0, 'sort() already changed the list in place.'), o('[1, 3, 8] 3', 0, 'insert adds an element.')], explain: 'sort() sorts in place → [1, 3, 8]; insert(0, 9) puts 9 at the front.', strategy: 'tracetable' });

  // ======================= p2 strings =======================
  add('p2', 'p2.index', 1, 'mcq', R`For «word = "hokies"», what is «word[-2]»?`, { options: [o('e', 1), o('s', 0, '-1 is the last character (s); -2 is the one before it.', 'neg-index'), o('i', 0, 'Count from the end: s is -1, e is -2.', 'neg-index'), o('An error', 0, 'Negative indexes are valid in Python.', 'neg-index')], explain: 'h o k i e s: index -1 = s, -2 = e.', strategy: 'indextable' });
  add('p2', 'p2.index', 2, 'mcq', R`For «s = "computer"», what is «s[2:6]»?`, { options: [o('mput', 1), o('mpute', 0, 'The stop index 6 is NOT included.', 'slice-stop'), o('ompu', 0, 'Index 0 is c, so index 2 is m.', 'index-one'), o('mpu', 0, '2, 3, 4, 5 are four characters.', 'slice-stop')], explain: 'c0 o1 m2 p3 u4 t5 e6 r7 → indexes 2 to 5 = mput.', strategy: 'indextable' });
  add('p2', 'p2.index', 2, 'mcq', R`For «s = "palindrome"», what is «s[::-1][:3]»?`, { options: [o('emo', 1), o('pal', 0, '[::-1] reverses the string first.', 'neg-index'), o('emor', 0, '[:3] takes three characters.', 'slice-stop'), o('ome', 0, 'The reversed string starts e, m, o.')], explain: 'Reversed: "emordnilap"; the first three characters are "emo".', strategy: 'indextable' });
  add('p2', 'p2.methods', 1, 'mcq', R`Which expression gives «"blacksburg va"» from «t = "  Blacksburg VA "»?`, { options: [o('«t.strip().lower()»', 1), o('«t.lower()»', 0, 'The spaces at both ends stay.'), o('«t.strip()»', 0, 'The capital letters stay.'), o('«lower(strip(t))»', 0, 'strip and lower are string METHODS: t.strip().')], explain: 'strip() removes leading and trailing whitespace; lower() makes letters lowercase. Methods return new strings; the original is unchanged.', strategy: 'tracetable' });
  add('p2', 'p2.methods', 2, 'mcq', R`What does «"Room 101!".isalnum()» return?`, { options: [o('False', 1), o('True', 0, 'isalnum is True only if EVERY character is a letter or a digit; the space and ! are neither.', 'isalnum-letters'), o('"Room101"', 0, 'isalnum returns True or False; it does not filter.', 'isalnum-letters'), o('An error', 0, 'It is a normal string method.')], explain: 'Use it per character to keep letters and digits: «"".join(c for c in s if c.isalnum())».', strategy: 'define' });
  add('p2', 'p2.methods', 1, 'mcq', R`What is «"banana".count("an")»?`, { options: [o('2', 1), o('3', 0, '"an" appears at indexes 1 and 3 only.'), o('1', 0, 'count finds every non-overlapping match.'), o('6', 0, 'That is len("banana").')], explain: 'b-an-an-a: two matches.', strategy: 'indextable' });
  add('p2', 'p2.pal', 2, 'mcq', R`Which function correctly returns True for "Never odd or even" (ignoring case and spaces)?`, { code: true, options: [o('def is_pal(s):\n    t = "".join(c.lower() for c in s if c.isalnum())\n    return t == t[::-1]', 1), o('def is_pal(s):\n    return s == s[::-1]', 0, 'Capitals and spaces make the reversed text differ.', 'pal-glue'), o('def is_pal(s):\n    t = s.lower()\n    return t == t[::-1]', 0, 'The spaces are still there: "neve ro ddo reven" is not the same.', 'pal-glue'), o('def is_pal(s):\n    for c in s:\n        return c == s[-1]', 0, 'It returns after comparing only the first character.', 'return-early')], explain: 'Clean first (letters and digits, lowercase), then compare with the reverse.', strategy: 'edgecase' });
  add('p2', 'p2.pal', 2, 'mcq', R`The "wannabe palindrome" homework asks whether a word can become a palindrome by removing **at most one** letter. Which word is a wannabe palindrome but NOT already a palindrome?`, { options: [o('"abca" (remove b or c)', 1), o('"racecar"', 0, 'It is already a palindrome.'), o('"abcde"', 0, 'Removing one letter cannot fix it.'), o('"abcdab"', 0, 'The ends a and b differ; removing either one still leaves a mismatch inside.')], explain: 'Walk inward from both ends; at the first mismatch, try skipping the left letter or the right letter and check the rest.', strategy: 'edgecase' });

  // ======================= p3 functions & dicts =======================
  add('p3', 'p3.func', 1, 'mcq', R`What is printed?
~~~python
def double(n):
    print(n * 2)

result = double(5)
print(result)
~~~`, { options: [o('10, then None', 1), o('10, then 10', 0, 'double prints but returns nothing, so result is None.', 'print-return'), o('None only', 0, 'The call still prints 10.', 'print-return'), o('An error', 0, 'Printing None is fine.')], explain: 'print shows a value; return hands it back. A function without return gives None.', strategy: 'tracetable' });
  add('p3', 'p3.func', 2, 'mcq', R`What does «check([2, 4, 5, 6])» return?
~~~python
def check(nums):
    for n in nums:
        if n % 2 == 0:
            return True
        return False
~~~`, { options: [o('True', 1), o('False', 0, 'The first number, 2, is even, so it returns True right away.', 'return-early'), o('It checks every number and returns False because 5 is odd', 0, 'It only ever looks at the first number: both returns are inside the loop.', 'return-early'), o('None', 0, 'One of the returns always runs on the first pass.')], explain: 'Both returns are inside the loop, so only the first element decides. This is the bug behind final practice Q13.', strategy: 'tracetable' });
  add('p3', 'p3.func', 2, 'mcq', R`What is printed?
~~~python
def f(x):
    return x + 1

def g(x):
    return f(x) * 2

print(g(f(3)))
~~~`, { options: [o('10', 1), o('8', 0, 'f(3) = 4 first, then g(4) = f(4)·2 = 10.'), o('9', 0, 'g multiplies f(x) by 2.'), o('12', 0, 'f adds 1 before g doubles.')], explain: 'Inside out: f(3) = 4; g(4) = f(4) × 2 = 5 × 2 = 10.', strategy: 'tracetable' });
  add('p3', 'p3.dict', 1, 'mcq', R`What is printed?
~~~python
counts = {}
for c in "moon":
    counts[c] = counts.get(c, 0) + 1
print(counts["o"])
~~~`, { options: [o('2', 1), o('1', 0, 'get returns the CURRENT count, so the second o adds to it.', 'dict-get-default'), o('0', 0, '0 is only the default when the key is missing.', 'dict-get-default'), o('KeyError', 0, 'get avoids the KeyError by returning 0 for a missing key.', 'dict-get-default')], explain: '«counts.get(c, 0)» returns the current count for c, or 0 if c is not there yet.', strategy: 'tracetable' });
  add('p3', 'p3.dict', 2, 'mcq', R`For «d = {"a": 3, "b": 7, "c": 5}», what is «max(d, key=d.get)»?`, { options: [o('"b"', 1), o('7', 0, 'max over a dict iterates the KEYS; key=d.get compares by value but returns the key.', 'max-key'), o('"c"', 0, '"c" is the largest KEY alphabetically; key=d.get compares the values.', 'max-key'), o('("b", 7)', 0, 'It returns just the key.', 'max-key')], explain: 'The key function decides the comparison (values 3, 7, 5); the result is the key with the largest value.', strategy: 'tracetable' });
  add('p3', 'p3.dict', 1, 'mcq', R`What does «len({"x": 1, "y": 2, "x": 9})» give?`, { options: [o('2', 1), o('3', 0, 'Keys are unique; the second "x" replaces the first.'), o('1', 0, 'There are two distinct keys.'), o('An error', 0, 'Duplicate keys in a literal are allowed; the last one wins.')], explain: 'The dict is {"x": 9, "y": 2}.', strategy: 'define' });
  add('p3', 'p3.edge', 2, 'mcq', R`«most_common(words)» returns the word that appears most often using «max(counts, key=counts.get)». What happens for «most_common([])»?`, { options: [o('It raises an error because max() gets an empty sequence', 1), o('It returns None', 0, 'Nothing in the code returns None; max raises ValueError.', 'empty-max'), o('It returns ""', 0, 'max does not invent a value.', 'empty-max'), o('It returns 0', 0, 'max on an empty dict raises an error.', 'empty-max')], explain: 'Empty input is a classic edge case (final practice Q9–Q10). Guard it: «if not words: return None».', strategy: 'edgecase' });
  add('p3', 'p3.edge', 2, 'multi', R`Select **all** the good edge-case tests for a function «average(nums)».`, { options: [o('An empty list', 1), o('A list with one number', 1), o('A list with negative numbers', 1), o('Three ordinary positive numbers only', 0, 'That is a normal case, not an edge case.', 'test-one-case')], explain: 'Edge cases sit at the limits: empty, single item, negative or zero values, very large values.', strategy: 'edgecase' });
  add('p3', 'p3.format', 1, 'mcq', R`What does this print?
~~~python
name = "Ana"
score = 9.456
print(f"{name}: {score:.1f}")
~~~`, { options: [o('Ana: 9.5', 1), o('Ana: 9.4', 0, '.1f rounds to one decimal place.', 'fstring'), o('{name}: {score:.1f}', 0, 'The f before the quotes makes it an f-string.', 'fstring'), o('Ana: 9.456', 0, ':.1f formats with one decimal.', 'fstring')], explain: 'In an f-string, {expression:format} inserts the value; .1f = one decimal place.', strategy: 'tracetable' });
  add('p3', 'p3.format', 2, 'mcq', R`How many lines does «print("A\tB\nC")» print?`, { options: [o('2: "A<tab>B" and "C"', 1), o('1: A\\tB\\nC', 0, 'Inside a normal string, \\t is a tab and \\n a newline.', 'newline-tab'), o('3', 0, '\\t is a tab, not a new line.', 'newline-tab'), o('1: "A B C"', 0, '\\n starts a new line.', 'newline-tab')], explain: '\\n = newline, \\t = tab.', strategy: 'tracetable' });
  add('p3', 'p3.func', 3, 'code', R`Write a function «count_vowels(text)» that returns how many characters in «text» are vowels (a, e, i, o, u, upper or lower case). Example: «count_vowels("Hokie Bird")» returns 4.`, { lang: 'python', rubric: [{ label: 'defines count_vowels(text)', re: 'def\\s+count_vowels\\s*\\(\\s*\\w+\\s*\\)\\s*:' }, { label: 'handles upper case (lower() or both cases listed)', re: '\\.lower\\(\\)|AEIOU|\\.casefold\\(\\)' }, { label: 'loops over the characters', re: 'for\\s+\\w+\\s+in\\s+|sum\\s*\\(' }, { label: 'returns the count', re: 'return\\s+\\S' }], model: 'def count_vowels(text):\n    count = 0\n    for c in text.lower():\n        if c in "aeiou":\n            count += 1\n    return count', explain: 'Lower-case once, loop, count membership in "aeiou", return (not print) the count.', strategy: 'tracetable' });

  // ======================= p4 testing =======================
  add('p4', 'p4.unit', 1, 'mcq', 'A unit test has three parts. Which order matches the course\'s description?', { options: [o('Set up the input, call the function, check the result', 1), o('Call the function, print the result, read it yourself', 0, 'A test checks automatically (assert); it does not rely on you reading output.', 'test-stages'), o('Write the function, run it once, submit', 0, 'That skips the check.', 'test-stages'), o('Check, call, set up', 0, 'Reversed order.', 'test-stages')], explain: 'Arrange–act–assert: setup, call, check (final practice Q19).', strategy: 'verify' });
  add('p4', 'p4.unit', 2, 'mcq', R`What happens when this runs?
~~~python
def add(a, b):
    return a - b

assert add(2, 0) == 2
assert add(2, 3) == 5
~~~`, { options: [o('The first assert passes; the second raises AssertionError', 1), o('Both pass', 0, '2 - 3 = -1, not 5.', 'test-one-case'), o('The first fails', 0, '2 - 0 = 2, so the first passes by luck.', 'test-one-case'), o('Nothing: asserts only print', 0, 'A failing assert raises AssertionError.')], explain: 'A test with b = 0 cannot tell + from -. Choose inputs that would expose the bug.', strategy: 'verify' });
  add('p4', 'p4.cases', 2, 'mcq', 'Which set of tests gives the best coverage for «is_leap(year)» (divisible by 4, except centuries unless divisible by 400)?', { options: [o('2024, 2023, 1900, 2000', 1), o('2024 and 2028', 0, 'Both are ordinary leap years; the century rules are never tested.', 'test-one-case'), o('2023 only', 0, 'One case cannot cover the branches.', 'test-one-case'), o('1900 and 1800', 0, 'Both hit the same rule.', 'test-one-case')], explain: 'One test per rule: ordinary leap, ordinary non-leap, century non-leap, 400-year leap.', strategy: 'edgecase' });
  add('p4', 'p4.ai', 2, 'mcq', 'An AI assistant writes a function for your homework that looks correct. What is the right next step?', { options: [o('Read it carefully and run tests, including edge cases, before trusting it', 1), o('Submit it: AI code is usually correct', 0, 'AI code can look right and still be wrong.', 'ai-trust'), o('Ask the AI whether it is correct and trust its answer', 0, 'The model checking itself is not verification.', 'ai-trust'), o('Run it once on the example from the prompt', 0, 'One case is not enough.', 'test-one-case')], explain: 'Final practice Q4: review plus tests.', strategy: 'verify' });
  add('p4', 'p4.cases', 3, 'explain', 'A function «grade(score)» returns "Pass" for scores 60 and above and "Fail" otherwise. Name the test inputs you would use and say why each one matters.', { keywords: [{ label: 'the boundary 60 itself', any: ['60'] }, { label: 'just below the boundary (59)', any: ['59', 'just below', 'below 60'] }, { label: 'unusual or edge inputs (0, 100, negative, over 100)', any: ['0', '100', 'negative', 'edge', 'extreme', 'over 100', 'invalid'] }], model: 'Test 60 (exactly on the boundary: catches > written instead of >=), 59 (just below), and edge values like 0, 100 and invalid ones such as -5 or 105, plus one ordinary pass (e.g. 85) and fail (e.g. 30).', explain: 'Boundaries are where off-by-one bugs live.', strategy: 'boundary' });

  // ======================= p5 algorithms =======================
  add('p5', 'p5.freq', 1, 'mcq', 'A list has 10 values. How many 3-value moving averages can you compute?', { options: [o('8', 1), o('10', 0, 'The window needs 3 values, so it cannot start at the last two positions.', 'window-count'), o('7', 0, 'n − k + 1 = 10 − 3 + 1 = 8.', 'window-count'), o('3', 0, '3 is the window size.', 'window-count')], explain: 'There are n − k + 1 windows of size k.', strategy: 'window' });
  add('p5', 'p5.bigo', 2, 'mcq', 'Why is the recursive Fibonacci function slow for n = 40, while the DP version is fast?', { options: [o('The recursive one recomputes the same subproblems again and again; DP computes each once', 1), o('Recursion is always slower than loops', 0, 'The problem is repeated work, not recursion itself.', 'bigo-dp'), o('DP uses less memory', 0, 'DP stores a table; it is faster because it never repeats work.', 'bigo-dp'), o('Python limits recursion to 40 levels', 0, 'The default limit is about 1000.')], explain: 'Recursive fib makes exponentially many calls; DP fills n table slots.', strategy: 'dptable' });
  add('p5', 'p5.rec', 1, 'mcq', R`What does «f(4)» return?
~~~python
def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)
~~~`, { options: [o('10', 1), o('4', 0, 'Each call adds its n to the result of the smaller call.', 'rec-base'), o('It never stops', 0, 'n decreases to the base case 0.', 'rec-base'), o('6', 0, '4 + 3 + 2 + 1 + 0 = 10.')], explain: 'f(4) = 4 + f(3) = 4 + 3 + f(2) = … = 10.', strategy: 'recursion' });
  add('p5', 'p5.rec', 2, 'mcq', R`What is wrong with this function?
~~~python
def countdown(n):
    print(n)
    countdown(n - 1)
~~~`, { options: [o('It has no base case, so it never stops (until Python raises RecursionError)', 1), o('It should use a loop', 0, 'Recursion is fine if there is a base case.', 'rec-base'), o('n - 1 should be n + 1', 0, 'Going down is right; it just needs to stop.', 'rec-base'), o('Nothing', 0, 'It recurses forever.', 'rec-base')], explain: 'Every recursive function needs a base case that returns without recursing, e.g. «if n == 0: return».', strategy: 'recursion' });
  add('p5', 'p5.dp', 2, 'mcq', 'In the climbing-stairs DP (1 or 2 steps at a time), «ways[i] = ways[i-1] + ways[i-2]». Why add those two?', { options: [o('The last move onto step i was either a 1-step from i−1 or a 2-step from i−2', 1), o('Because it is the Fibonacci formula', 0, 'It is the same numbers, but the reason is the last move.', 'dp-recurrence'), o('To double-count paths', 0, 'Each path ends with exactly one kind of last move.', 'dp-recurrence'), o('Because ways[0] is 1', 0, 'That is the base case, not the reason for the recurrence.', 'dp-base')], explain: 'Split all paths by their last move; the two groups do not overlap.', strategy: 'dptable' });
  add('p5', 'p5.dp', 3, 'fill', R`Fill the DP table for climbing stairs with steps of 1 or 2, «ways[0] = 1», «ways[1] = 1».`, { blanks: [{ label: 'ways[2]', num: 2 }, { label: 'ways[3]', num: 3 }, { label: 'ways[4]', num: 5 }, { label: 'ways[5]', num: 8 }], answerText: 'ways[2]=2, ways[3]=3, ways[4]=5, ways[5]=8', steps: ['ways[2] = 1 + 1 = 2', 'ways[3] = 2 + 1 = 3', 'ways[4] = 3 + 2 = 5', 'ways[5] = 5 + 3 = 8'], explain: 'Each entry is the sum of the two before it.', strategy: 'dptable' });
  add('p5', 'p5.bpe', 1, 'mcq', 'In byte-pair encoding, which pair is merged in each round?', { options: [o('The most frequent adjacent pair of symbols across the whole corpus (word counts included)', 1), o('The first pair in the first word', 0, 'BPE counts every pair, weighted by how many times each word appears.', 'bpe-freq'), o('The two most common letters, even if not adjacent', 0, 'Only adjacent pairs count.', 'bpe-freq'), o('A random pair', 0, 'BPE is deterministic except for ties.', 'bpe-freq')], explain: 'Count all adjacent pairs, weighted by word frequency; merge the top one everywhere; repeat.', strategy: 'bpe' });
  add('p5', 'p5.bpe', 2, 'mcq', 'Two students run BPE on the same corpus for the same number of rounds and get different vocabularies. Most likely reason?', { options: [o('At some round two pairs tied, and they broke the tie differently', 1), o('BPE is random', 0, 'It is deterministic apart from ties.', 'bpe-freq'), o('One of them made an arithmetic error, necessarily', 0, 'Ties alone can explain it (final practice Q23).', 'bpe-freq'), o('They used different alphabets', 0, 'Same corpus, same characters.')], explain: 'Final practice Q23: different tie choices.', strategy: 'bpe' });
  add('p5', 'p5.bigo', 1, 'mcq', 'A function loops over a list of n items once, doing constant work per item. Its running time grows like…', { options: [o('O(n)', 1), o('O(1)', 0, 'The work depends on n.'), o('O(n²)', 0, 'That needs a loop inside a loop.'), o('O(2ⁿ)', 0, 'That is naive recursive Fibonacci.', 'bigo-dp')], explain: 'One pass = linear.', strategy: 'dptable' });

  // ======================= l1 LLM landscape =======================
  add('l1', 'l1.compare', 1, 'mcq', 'Your company wants employees to use several LLM providers through one service that handles authentication, logging and rate limits. What is that service called?', { options: [o('An AI gateway', 1), o('An AI hub', 0, 'A hub is where models are listed and shared; a gateway routes requests to them.', 'gateway-hub'), o('A web search tool', 0, 'Not related to routing requests.', 'websearch'), o('A fine-tuned model', 0, 'Fine-tuning changes a model; it does not route requests.')], explain: 'Final practice Q1–Q2: gateway routes and manages; hub hosts and shares models.', strategy: 'match' });
  add('l1', 'l1.tools', 2, 'mcq', 'You want an LLM to answer only from what it learned in training, without fetching new pages. What should you do?', { options: [o('Turn off its web search tool', 1), o('Raise the temperature', 0, 'Temperature changes randomness, not data sources.', 'decoding'), o('Ask it to "think step by step"', 0, 'That changes reasoning style, not sources.', 'cot'), o('Use a longer prompt', 0, 'It may still search.', 'websearch')], explain: 'Final practice Q3.', strategy: 'match' });
  add('l1', 'l1.learn', 2, 'mcq', 'Which statement about putting private information into a public chatbot is the safest assumption?', { options: [o('Your inputs may be stored and used to train future models', 1), o('Inputs are always deleted after the chat', 0, 'Many services keep inputs unless you opt out.', 'privacy-llm'), o('Only images are stored', 0, 'Text is stored too.', 'privacy-llm'), o('It is safe if you use a strong password', 0, 'The password protects your account, not your inputs.', 'privacy-llm')], explain: 'Final practice Q52.', strategy: 'scenario' });

  // ======================= l2 how LLMs work =======================
  add('l2', 'l2.transformer', 1, 'mcq', 'Put the transformer steps in order for one forward pass.', { options: [o('Text → tokens → embedding vectors → attention → MLP → next-token probabilities', 1), o('Text → attention → tokens → MLP', 0, 'Text must be tokenized and embedded before attention.'), o('Tokens → MLP → attention → text', 0, 'Embedding comes first, and the output is probabilities.'), o('Words → database lookup → answer', 0, 'LLMs do not look answers up.')], explain: 'Final practice Q78.', strategy: 'pipeline' });
  add('l2', 'l2.training', 1, 'mcq', 'Pre-training an LLM on internet text is best described as…', { options: [o('Self-supervised: predict the next word, so the text provides its own labels', 1), o('Supervised with human labels for each sentence', 0, 'No one labels pre-training data; the next word is the label.', 'pretrain-label'), o('Unsupervised clustering of documents', 0, 'It predicts tokens; it does not cluster.', 'pretrain-label'), o('Reinforcement learning from start to finish', 0, 'RL is used later in some pipelines.')], explain: 'Final practice Q90.', strategy: 'mlstage' });
  add('l2', 'l2.training', 2, 'mcq', 'Which order matches how a chat assistant model is usually produced?', { options: [o('Pre-train → fine-tune → instruction tuning', 1), o('Instruction tuning → pre-train → fine-tune', 0, 'Pre-training comes first; it builds general language knowledge.', 'base-chat'), o('Fine-tune → pre-train', 0, 'You fine-tune a model that already exists.', 'finetune-size'), o('Only pre-training', 0, 'A base model is not instruction-tuned to follow chat requests.', 'base-chat')], explain: 'Final practice Q89.', strategy: 'mlstage' });
  add('l2', 'l2.training', 2, 'multi', 'Select **all** true statements about fine-tuning.', { options: [o('It adjusts the model\'s existing parameters', 1), o('It uses labeled examples for the target task', 1), o('It can work with relatively small amounts of data', 1), o('It happens before pre-training', 0, 'Fine-tuning starts from a pre-trained model.', 'finetune-size'), o('It needs more data than pre-training', 0, 'Far less.', 'finetune-size')], explain: 'Final practice Q88.', strategy: 'mlstage' });
  add('l2', 'l2.decode', 1, 'mcq', 'What does raising the temperature do?', { options: [o('Flattens the probabilities so less likely tokens are picked more often (more varied output)', 1), o('Makes the model more accurate', 0, 'It changes randomness, not knowledge.', 'decoding'), o('Keeps only the top-k tokens', 0, 'That is top-k sampling.', 'decoding'), o('Keeps the smallest set of tokens whose probabilities add up to p', 0, 'That is top-p.', 'decoding')], explain: 'Final practice Q94: temperature reshapes probabilities; top-p uses a cumulative cutoff; top-k a fixed count; penalties discourage repeats.', strategy: 'match' });
  add('l2', 'l2.prompt', 2, 'mcq', 'Adding "Let\'s think step by step" to a single prompt, with no worked example, is called…', { options: [o('Zero-shot chain-of-thought', 1), o('Few-shot chain-of-thought', 0, 'Few-shot gives worked examples.', 'cot'), o('Fine-tuning', 0, 'Nothing is trained.', 'cot'), o('Retrieval-augmented generation', 0, 'Nothing is retrieved.')], explain: 'Final practice Q85.', strategy: 'match' });
  add('l2', 'l2.limits', 2, 'mcq', 'A model trained on "A is B" fails to answer "Who is B?" with A. This is known as…', { options: [o('The Reversal Curse', 1), o('Hallucination due to temperature', 0, 'It is a training-direction effect.', 'reversal'), o('Representation bias', 0, 'Bias is about who is in the data.', 'bias-type'), o('Overfitting', 0, 'Different idea.')], explain: 'Final practice Q86.', strategy: 'define' });
  add('l2', 'l2.limits', 2, 'mcq', 'An LLM keeps making arithmetic mistakes on large multiplications. The best fix is to…', { options: [o('Let it call an external tool such as Python to compute', 1), o('Raise the temperature', 0, 'More randomness makes arithmetic worse.', 'math-mode'), o('Ask it to answer faster', 0, 'Speed is not the problem.', 'math-mode'), o('Use a base model', 0, 'A base model is not better at arithmetic.', 'base-chat')], explain: 'Final practice Q87.', strategy: 'scenario' });
  add('l2', 'l2.decode', 3, 'explain', 'Explain the difference between top-k and top-p (nucleus) sampling.', { keywords: [{ label: 'top-k keeps a fixed number k of the most likely tokens', any: ['fixed number', 'k most', 'top k', 'top-k keeps', 'k tokens', 'k highest', 'k most likely'] }, { label: 'top-p keeps tokens until their probabilities add up to p', any: ['cumulative', 'add up', 'adds up', 'sum', 'total probability'] }], model: 'Top-k always keeps the k most likely tokens and samples among them. Top-p keeps the smallest set of most-likely tokens whose probabilities add up to at least p, so the set size changes with how confident the model is.', explain: 'Both cut off the unlikely tail before sampling.', strategy: 'match' });

  // ======================= l3 infrastructure =======================
  add('l3', 'l3.hw', 1, 'mcq', 'Why are GPUs preferred over CPUs for training neural networks?', { options: [o('GPUs run thousands of simple operations in parallel (high throughput); CPUs favor flexibility and low latency', 1), o('GPUs have higher clock speeds', 0, 'CPUs usually have faster individual cores.', 'cpu-gpu'), o('CPUs cannot do floating point math', 0, 'They can, just fewer at once.', 'cpu-gpu'), o('GPUs use less power in every case', 0, 'Not the reason.', 'cpu-gpu')], explain: 'Final practice Q92.', strategy: 'match' });
  add('l3', 'l3.hw', 2, 'mcq', 'In data parallelism, what does each GPU hold?', { options: [o('A full copy (replica) of the model, working on different data', 1), o('A different stage (group of layers) of the model', 0, 'That is pipeline parallelism.', 'parallel-swap'), o('Half of each weight matrix', 0, 'That is tensor (model) parallelism.', 'parallel-swap'), o('Only the training data', 0, 'Each GPU also needs the model.', 'parallel-swap')], explain: 'Final practice Q83.', strategy: 'match' });
  add('l3', 'l3.ssh', 2, 'mcq', 'Where does the server keep the list of public keys allowed to log in to your account?', { options: [o('~/.ssh/authorized_keys on the server', 1), o('~/.ssh/known_hosts on your laptop', 0, 'known_hosts records servers your CLIENT trusts.', 'known-auth'), o('~/.ssh/config', 0, 'config holds host aliases and options.', 'known-auth'), o('Your private key file', 0, 'The private key never leaves your machine.', 'ssh-key')], explain: 'Final practice Q80.', strategy: 'match' });
  add('l3', 'l3.ssh', 2, 'mcq', 'During SSH key login, what is sent to the server?', { options: [o('A proof (signature) made with the private key, in response to a challenge; the private key itself is never sent', 1), o('The private key', 0, 'Never.', 'ssh-key'), o('Your password, encrypted', 0, 'Key login does not use the password.', 'ssh-key'), o('The known_hosts file', 0, 'It stays on the client.', 'known-auth')], explain: 'Final practice Q79: challenge → proof → verify.', strategy: 'pipeline' });
  add('l3', 'l3.net', 1, 'mcq', 'Which protocol is responsible for addressing and routing packets between networks?', { options: [o('IP (Internet Protocol)', 1), o('TCP', 0, 'TCP provides reliable, ordered delivery on top of IP.', 'tcp-layer'), o('HTTP', 0, 'HTTP is an application protocol.', 'tcp-layer'), o('SSH', 0, 'SSH is an application protocol for secure login.')], explain: 'Final practice Q93.', strategy: 'match' });
  add('l3', 'l3.env', 2, 'mcq', 'A data center\'s water use mostly comes from…', { options: [o('Cooling the servers', 1), o('Manufacturing chips on site', 0, 'Chips are made elsewhere.', 'water'), o('Employees', 0, 'Tiny compared to cooling.', 'water'), o('Training data storage', 0, 'Storage needs power, not much water by itself.', 'water')], explain: 'Final practice Q95.', strategy: 'scenario' });

  // ======================= l4 ethics =======================
  add('l4', 'l4.bias', 2, 'mcq', 'A face-recognition dataset contains mostly light-skinned faces, so the model performs worse on darker-skinned faces. Which bias is this?', { options: [o('Representation bias', 1), o('Measurement bias', 0, 'Measurement bias comes from how a value is measured or labeled.', 'bias-type'), o('Evaluation bias', 0, 'Evaluation bias is about the benchmark used to test.', 'bias-type'), o('Aggregation bias', 0, 'That is one model for groups that need different ones.', 'bias-type')], explain: 'Some groups are under-represented in the data.', strategy: 'define' });
  add('l4', 'l4.safety', 2, 'mcq', 'An AI agent that can run commands on your computer asks to delete a folder. What is the safe practice?', { options: [o('Give it only the permissions it needs and review risky actions before approving', 1), o('Give it full permissions so it never gets stuck', 0, 'Least privilege limits the damage from mistakes.', 'ai-trust'), o('Never use agents', 0, 'Agents are useful with oversight.'), o('Approve everything it suggests', 0, 'The human stays responsible.', 'ai-trust')], explain: 'Agentic workflows need least privilege and human review (Week 9).', strategy: 'scenario' });
  add('l4', 'l4.society', 1, 'mcq', 'Which describes "cognitive debt" from relying on AI?', { options: [o('Skills and understanding you skip building because AI did the thinking, which you pay for later', 1), o('Money owed to an AI provider', 0, 'It is a learning cost, not a bill.'), o('Memory used by a model', 0, 'Not related.'), o('Technical debt in AI code', 0, 'Related idea, but cognitive debt is about your own understanding.')], explain: 'From Week 9: use AI as a collaborator, then verify and understand.', strategy: 'define' });

  // ======================= extra checks for thin concepts =======================
  add('p4', 'p4.cases', 1, 'mcq', 'A function returns the index of the smallest value in a list. Which test is an edge case rather than an ordinary case?', { options: [o('A list where the smallest value appears twice (a tie)', 1), o('[5, 3, 8]', 0, 'An ordinary list with one clear minimum.', 'test-one-case'), o('[10, 20, 1, 40]', 0, 'Still ordinary.', 'test-one-case'), o('[7, 2, 9]', 0, 'Still ordinary.', 'test-one-case')], explain: 'Ties, empty lists, one item and all-negative values are the edges (final practice Q20).', strategy: 'edgecase' });
  add('p4', 'p4.ai', 1, 'mcq', 'Which habit best matches "positive skepticism" toward AI-written code?', { options: [o('Use it, but read it and test it before relying on it', 1), o('Never use AI for code', 0, 'Skepticism is not refusal.', 'ai-trust'), o('Trust it if it compiles', 0, 'Compiling is not correctness.', 'ai-trust'), o('Trust it if the explanation sounds confident', 0, 'Confidence is not evidence.', 'ai-trust')], explain: 'Final practice Q51.', strategy: 'verify' });
  add('p4', 'p4.ai', 2, 'mcq', 'In Anthropic\'s study, junior engineers who used AI and scored HIGH on the comprehension quiz were the ones who…', { options: [o('Asked the AI follow-up "why" questions and built understanding while coding', 1), o('Generated the most lines of code', 0, 'Volume did not matter.', 'ai-trust'), o('Typed fastest', 0, 'Not it.'), o('Used the newest model', 0, 'Not it.')], explain: 'Week 7 KC4.', strategy: 'verify' });
  add('l1', 'l1.compare', 2, 'mcq', 'You compare three LLMs on the same questions. Which practice makes the comparison fair?', { options: [o('Give each model the same prompt and settings, with web search off', 1), o('Let each model use whatever tools it has', 0, 'Tools mix in outside capabilities.', 'websearch'), o('Use a different prompt for each model', 0, 'Then the prompts, not the models, differ.'), o('Ask each model which one is best', 0, 'Self-reports are not evidence.', 'ai-trust')], explain: 'Control everything except the model.', strategy: 'match' });
  add('l1', 'l1.tools', 1, 'mcq', 'What separates a coding agent from a plain chatbot?', { options: [o('An agent can take actions (read files, run commands, use tools) toward a goal, not only reply with text', 1), o('Nothing: they are the same thing', 0, 'Final practice Q97 says they differ.'), o('An agent never makes mistakes', 0, 'Agents still need checking.', 'ai-trust'), o('A chatbot can run commands but an agent cannot', 0, 'Reversed.')], explain: 'Agents add tools, state and planning; that is why they need permissions and review.', strategy: 'match' });
  add('l1', 'l1.tools', 2, 'mcq', 'Your AI coding agent wants to run a command you do not understand. What should you do?', { options: [o('Find out what it does before approving it', 1), o('Approve it: the agent knows best', 0, 'You stay responsible.', 'ai-trust'), o('Give the agent full permissions so it stops asking', 0, 'Least privilege limits damage.', 'ai-trust'), o('Run it twice to be sure', 0, 'Repeating is not understanding.')], explain: 'Week 9: agents work with your permissions; review risky actions.', strategy: 'verify' });
  add('l1', 'l1.learn', 2, 'mcq', 'You let an AI write all of your homework code without reading it. What does the course call the cost you pay later?', { options: [o('Cognitive debt: understanding you skipped building', 1), o('Technical debt in the AI', 0, 'The debt is yours, not the model\'s.'), o('Token cost', 0, 'Not the idea.'), o('Model drift', 0, 'Not related.')], explain: 'Week 9.', strategy: 'define' });
  add('l2', 'l2.transformer', 2, 'mcq', 'In a transformer, what does the attention step do?', { options: [o('Lets each token\'s vector take in information from the other tokens (context)', 1), o('Turns text into tokens', 0, 'That is tokenization.'), o('Picks the final word at random', 0, 'That is decoding/sampling.', 'decoding'), o('Looks the answer up in a database', 0, 'LLMs do not look answers up.')], explain: 'Attention mixes in context; the MLP then refines each vector on its own (final practice Q78).', strategy: 'pipeline' });
  add('l2', 'l2.prompt', 1, 'mcq', 'A prompt includes one fully worked example of reasoning before the new question. This is…', { options: [o('Standard (few-shot) chain-of-thought', 1), o('Zero-shot chain-of-thought', 0, 'Zero-shot has no example.', 'cot'), o('A reasoning model', 0, 'That is a model that generates thinking tokens on its own.', 'cot'), o('Fine-tuning', 0, 'No training happens.', 'finetune-size')], explain: 'Final practice Q85.', strategy: 'match' });
  add('l2', 'l2.decode', 2, 'mcq', 'Which setting discourages the model from repeating the same words?', { options: [o('A repetition/presence penalty', 1), o('Top-k', 0, 'Top-k limits how many tokens are considered.', 'decoding'), o('Top-p', 0, 'Top-p uses a cumulative probability cutoff.', 'decoding'), o('The context window', 0, 'Not a decoding parameter.', 'decoding')], explain: 'Final practice Q94.', strategy: 'match' });
  add('l3', 'l3.net', 2, 'mcq', 'At which TCP/IP layer do port numbers (like 80 or 22) live?', { options: [o('Transport layer', 1), o('Internet layer', 0, 'That is IP addresses.', 'tcp-layer'), o('Network access layer', 0, 'That is MAC addresses.', 'tcp-layer'), o('Application layer', 0, 'HTTP and SSH run there, but ports belong to transport.', 'tcp-layer')], explain: 'Network access: MAC · Internet: IP · Transport: ports.', strategy: 'match' });
  add('l3', 'l3.env', 1, 'mcq', 'Why do AI data centers use so much energy?', { options: [o('Thousands of GPUs run training and inference around the clock, and they must be cooled', 1), o('Because the models store all text on paper', 0, 'No.'), o('Because water is used as fuel', 0, 'Water cools; it is not fuel.', 'water'), o('They do not use much energy', 0, 'They do.')], explain: 'Compute + cooling.', strategy: 'scenario' });
  add('l4', 'l4.bias', 1, 'mcq', 'A model is evaluated only on a benchmark that does not reflect the people who will use it. Which bias is this?', { options: [o('Evaluation bias', 1), o('Representation bias', 0, 'Representation is about the training data.', 'bias-type'), o('Historical bias', 0, 'Historical bias is in the world the data came from.', 'bias-type'), o('Aggregation bias', 0, 'One model for groups that differ.', 'bias-type')], explain: 'Check where in the pipeline the bias enters: world, data, model or test.', strategy: 'define' });
  add('l4', 'l4.safety', 1, 'mcq', 'Researchers showed AI guardrails can be bypassed. How?', { options: [o('By fine-tuning the model to produce harmful material, or hiding instructions in images', 1), o('By asking politely', 0, 'Not the finding.'), o('By lowering the temperature', 0, 'Decoding settings are not guardrails.', 'decoding'), o('By using a smaller model', 0, 'Not the finding.')], explain: 'Final practice Q77.', strategy: 'scenario' });
  add('l4', 'l4.society', 2, 'multi', 'Select **all** societal risks of AI-generated content discussed in the course.', { options: [o('Spreading hate speech at scale', 1), o('Rapid spread of disinformation', 1), o('Bypassing content moderation', 1), o('AI being unable to write persuasive text', 0, 'It can; that is part of the risk.')], explain: 'Final practice Q99.', strategy: 'scenario' });
})(window.CS);
