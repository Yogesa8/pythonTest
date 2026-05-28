// 1. ROADMAP DATA (Days 1-60 - Summarized for brevity, insert full data here if needed)
const curriculum = [
     // --- PHASE 1: PYTHON CORE FOUNDATION (Days 1-15) ---
     {
          id: 1,
          phase: "Phase 1: Core Python",
          title: "Setup, Variables & Data Types",
          goal: "Professional environment setup aur Python ki building blocks (Variables & Types) ko deeply samajhna.",
          topics: ["Python Installation & VS Code Setup", "Variables & Dynamic Typing", "Data Types (int, float, str, bool)", "Type Conversion & Casting", "Indentation & Comments"],
          detailed_plan: [
               { title: "1. Environment Setup", content: "Industry standard tools ka setup.", steps: ["Python 3.10+ install karo with 'Add to PATH' checked.", "VS Code install karo aur 'Python' extension add karo.", "Terminal check: 'python --version' run karo."], code: "# Terminal Commands\npython --version\npip --version", mistakes: ["PATH variable set karna bhul jana. Isse 'python' command nahi chalti."] },
               { title: "2. Variables & Naming Conventions", content: "Variables containers hain data store karne ke liye.", rules: ["Start with letter or underscore (_).", "No spaces allowed (use snake_case).", "Case-sensitive (Age != age)."], code: "name = 'Raj'\nage = 25\nprice = 99.99\nis_active = True", task: "Create 4 variables for a Student: name, age, grade, is_passed." },
               { title: "3. Data Types & Casting", content: "Data type batata hai ki data kaisa hai.", code: "a = '100'\nb = int(a) # Convert to Integer\nprint(type(b))", mistakes: ["String '10' aur Integer 10 ko add karna (TypeError)."] }
          ],
          resources: [{ name: "Setup Guide (Hindi)", link: "https://www.youtube.com/watch?v=gfDE2a7MKjA", reason: "Step-by-step setup." }],
          questions: {
               normal: [
                    { q: "Apna naam store karne ke liye ek variable banao.", hint: "name = '...'" },
                    { q: "Check karo ki variable `x = 10.5` ka type kya hai.", hint: "type(x)" },
                    { q: "String '50' ko Integer me convert karo.", hint: "int('50')" },
                    { q: "Ek variable `_count = 10` banao. Valid hai?", hint: "Yes." },
                    { q: "Comment ka use karke ek line disable karo.", hint: "# code" }
               ],
               medium: [
                    { q: "Calculate Area: L=10, W=5.", hint: "L * W" },
                    { q: "Swap two numbers a=5, b=10.", hint: "a, b = b, a" },
                    { q: "Input string '500' ko float me convert karo.", hint: "float()" },
                    { q: "Multiple variables ko ek line me assign karo.", hint: "x,y,z = 1,2,3" },
                    { q: "Dynamic Typing kya hai?", hint: "Type change at runtime." }
               ],
               hard: [
                    { q: "String '100' aur int 50 ko add karke 150 print karo.", hint: "Type casting." },
                    { q: "Calculate Simple Interest: P=1000, R=5, T=2.", hint: "Formula." },
                    { q: "Create variable `user_data` assign `None`.", hint: "NoneType." },
                    { q: "Print type of True and False.", hint: "bool class." },
                    { q: "Reserve keywords list print karo.", hint: "import keyword" }
               ]
          },
          assignment: { title: "Student Bio Card", reqs: ["Variables: name, age.", "Print formatted output."], output: "Name: Rahul, Age: 20" },
          tips: "Always use meaningful variable names. Clean Code is key."
     },
     {
          id: 2,
          phase: "Phase 1: Core Python",
          title: "Operators & Input/Output",
          goal: "Mathematical operations karna aur user se input lena seekhna.",
          topics: ["Arithmetic Operators", "Comparison Operators", "Logical Operators", "input() function", "String Formatting"],
          detailed_plan: [
               { title: "1. Operators", content: "Mathematical calculations.", code: "a, b = 10, 3\nprint(a + b) # Add\nprint(a // b) # Floor Division\nprint(a % b) # Modulus" },
               { title: "2. User Input", content: "Interactive programs.", code: "name = input('Name: ')\nage = int(input('Age: '))\nprint(f'Hello {name}')" }
          ],
          resources: [{ name: "Operators (Corey Schafer)", link: "https://www.youtube.com/watch?v=VhWL0iGspt0", reason: "Deep understanding." }],
          questions: {
               normal: [
                    { q: "10 ka 3 se modulus (%) nikalo.", hint: "%" },
                    { q: "2 ki power 5 calculate karo.", hint: "**" },
                    { q: "User se name input lo.", hint: "input()" },
                    { q: "Check: 10 == '10'?", hint: "False" },
                    { q: "Floor division ka output?", hint: "Integer" }
               ],
               medium: [
                    { q: "Calculator: 2 numbers lo aur +, - perform karo.", hint: "if-else" },
                    { q: "Check if number is even/odd.", hint: "% 2" },
                    { q: "Calculate BMI.", hint: "Formula" },
                    { q: "Logical: age > 18 AND license check.", hint: "and" },
                    { q: "Swap numbers.", hint: "a,b = b,a" }
               ],
               hard: [
                    { q: "Simple Interest Calculator.", hint: "Inputs" },
                    { q: "Average of 3 numbers.", hint: "Sum/3" },
                    { q: "Celsius to Fahrenheit.", hint: "Formula" },
                    { q: "Leap Year check.", hint: "Logic" },
                    { q: "Circle Perimeter.", hint: "2*pi*r" }
               ]
          },
          assignment: { title: "Shop Calculator", reqs: ["Input 3 prices.", "Calculate total + GST."], output: "Total: 118.0" },
          tips: "input() always returns string."
     },
     {
          id: 3,
          phase: "Phase 1: Core Python",
          title: "Control Flow (Decisions)",
          goal: "Program ko 'soojhne' aur decisions lene seekhna.",
          topics: ["if, elif, else", "Nested If", "Logical Operators in Depth", "Ternary Operator", "Indentation Errors"],
          detailed_plan: [
               { title: "1. Conditional Statements", content: "Flow control.", code: "marks = 75\nif marks > 90:\n    print('A')\nelif marks > 60:\n    print('B')\nelse:\n    print('C')" },
               { title: "2. Logical Operators", content: "Combining conditions.", code: "age = 20\nif age > 18 and age < 60:\n    print('Adult')" }
          ],
          resources: [{ name: "If-Else Logic", link: "https://www.youtube.com/watch?v=ZvhAEIpjvgg", reason: "Visual logic." }],
          questions: { normal: [{ q: "Check positive/negative.", hint: "if n > 0" }, { q: "Check voting eligibility.", hint: "age >= 18" }, { q: "Find max of 2 numbers.", hint: "if-else" }, { q: "Check pass/fail (marks>33).", hint: "condition" }, { q: "Use ternary operator.", hint: "val = true if cond else false" }], medium: [{ q: "Max of 3 numbers.", hint: "Nested if or and" }, { q: "Grading system (A,B,C,D,F).", hint: "Elif ladder" }, { q: "Check vowel/consonant.", hint: "or conditions" }, { q: "Check divisible by 5 and 11.", hint: "and" }, { q: "Triangle validity check.", hint: "Angles sum 180" }], hard: [{ q: "Quadratic Roots calculator.", hint: "Discriminant logic" }, { q: "Valid Triangle sides check.", hint: "a+b>c logic" }, { q: "Number guessing game hints.", hint: "Conditions" }, { q: "Electricity Bill calculator (Slabs).", hint: "Nested logic" }, { q: "Zodiac Sign finder.", hint: "Date ranges" }] },
          assignment: { title: "Login System", reqs: ["Check user/pass.", "3 attempts limit."], output: "Access Granted" },
          tips: "Indentation is vital in Python."
     },
     {
          id: 4,
          phase: "Phase 1: Core Python",
          title: "Loops (Iteration)",
          goal: "Code ko repeat karna seekhna (Automation ka base).",
          topics: ["for loop", "while loop", "range() function", "break, continue, pass", "Else with loops"],
          detailed_plan: [
               { title: "1. For Loop", content: "Iterating sequences.", code: "for i in range(5):\n    print(i) # 0 to 4" },
               { title: "2. While Loop", content: "Condition based loop.", code: "i=0\nwhile i < 5:\n    print(i)\n    i += 1" }
          ],
          resources: [{ name: "Loops (Codebasics)", link: "https://www.youtube.com/watch?v=HbxWIoqzJQU", reason: "Clear explanation." }],
          questions: { normal: [{ q: "Print 1-10.", hint: "range(1,11)" }, { q: "Print table of 5.", hint: "Loop" }, { q: "Sum of first 10 numbers.", hint: "Accumulator" }, { q: "Print list items.", hint: "for item in list" }, { q: "Infinite loop example.", hint: "while True" }], medium: [{ q: "Factorial of number.", hint: "Loop logic" }, { q: "Reverse a string using loop.", hint: "Concatenation" }, { q: "Count digits in a number.", hint: "Division by 10" }, { q: "Fibonacci series.", hint: "Next term logic" }, { q: "Check prime.", hint: "Flag variable" }], hard: [{ q: "Pattern printing (Stars).", hint: "Nested loops" }, { q: "Armstrong Number check.", hint: "Digit cube sum" }, { q: "Palindrome check.", hint: "Reverse logic" }, { q: "Break/continue demo.", hint: "Control flow" }, { q: "Binary search (Basic).", hint: "Mid calculation" }] },
          assignment: { title: "Number Guessing Game", reqs: ["Random number generate.", "User input loop.", "Hints (High/Low)."], output: "You Won!" },
          tips: "Beware of Infinite Loops."
     },
     {
          id: 5,
          phase: "Phase 1: Core Python",
          title: "Lists & Tuples",
          goal: "Data collections ko store aur manage karna.",
          topics: ["List Creation", "Indexing & Slicing", "List Methods (append, pop)", "Tuples (Immutability)", "Unpacking"],
          detailed_plan: [
               { title: "1. Lists", content: "Mutable ordered collection.", code: "nums = [1, 2, 3]\nnums.append(4)\nprint(nums[0])" },
               { title: "2. Tuples", content: "Immutable collection.", code: "coords = (10, 20)\n# coords[0] = 5 -> Error" }
          ],
          resources: [{ name: "Lists (Corey)", link: "https://www.youtube.com/watch?v=9Ow1hCpXyqE", reason: "Deep dive." }],
          questions: { normal: [{ q: "Create list of 5 items.", hint: "[...]" }, { q: "Access 3rd item.", hint: "Index 2" }, { q: "Change list item.", hint: "list[i] = val" }, { q: "Add item to end.", hint: "append" }, { q: "Create a tuple.", hint: "()" }], medium: [{ q: "Sort list.", hint: "sort()" }, { q: "Remove item by value.", hint: "remove()" }, { q: "Slicing [1:4].", hint: "Sublist" }, { q: "Find max in list.", hint: "max()" }, { q: "Check item exists.", hint: "in operator" }], hard: [{ q: "Remove duplicates.", hint: "set()" }, { q: "Reverse list in place.", hint: "reverse()" }, { q: "List comprehension.", hint: "[x for x in list]" }, { q: "Swap elements in list.", hint: "Indexing" }, { q: "Count frequency.", hint: "count()" }] },
          assignment: { title: "To-Do List", reqs: ["Add tasks.", "Remove tasks.", "Show list."], output: "Tasks remaining: 3" },
          tips: "Use Tuple for fixed data (Coordinates)."
     },
     {
          id: 6,
          phase: "Phase 1: Core Python",
          title: "Dictionaries & Sets",
          goal: "Key-Value data aur Unique elements.",
          topics: ["Dict Operations", "Keys, Values, Items", "Nested Dictionaries", "Set Operations", "Frozen Set"],
          detailed_plan: [
               { title: "1. Dictionaries", content: "Key-Value mapping.", code: "user = {'name': 'Raj', 'id': 101}\nprint(user['name'])" },
               { title: "2. Sets", content: "Unique values.", code: "s = {1, 2, 2, 3}\nprint(s) # {1, 2, 3}" }
          ],
          resources: [{ name: "Dict & Sets", link: "https://www.youtube.com/watch?v=Z4gGjwChYqs", reason: "Practical examples." }],
          questions: { normal: [{ q: "Create a dict.", hint: "{}" }, { q: "Access value by key.", hint: "d['k']" }, { q: "Add new key.", hint: "d['new'] = val" }, { q: "Create set.", hint: "{}" }, { q: "Get all keys.", hint: "keys()" }], medium: [{ q: "Update value.", hint: "d['k'] = new" }, { q: "Loop through dict.", hint: "items()" }, { q: "Union of sets.", hint: "|" }, { q: "Intersection.", hint: "&" }, { q: "Get value with default.", hint: "get()" }], hard: [{ q: "Nested Dict access.", hint: "d['a']['b']" }, { q: "List to Dict.", hint: "Zip or loop" }, { q: "Difference of sets.", hint: "-" }, { q: "Sort dict by value.", hint: "sorted()" }, { q: "Frequency counter.", hint: "Dict logic" }] },
          assignment: { title: "Contact Book", reqs: ["Store contacts.", "Search by name."], output: "Number: 98765..." },
          tips: "Dicts are fast for lookups (O(1))."
     },
     {
          id: 7,
          phase: "Phase 1: Core Python",
          title: "Functions - The Building Blocks",
          goal: "Reusable code likhna seekhna (DRY Principle).",
          topics: ["Defining Functions", "Parameters vs Arguments", "Return Statement", "Docstrings", "Scope (Local/Global)"],
          detailed_plan: [
               { title: "1. Function Basics", content: "Organized code.", code: "def add(a, b):\n    return a + b\n\nprint(add(5, 3))" },
               { title: "2. Scope", content: "Variable visibility.", code: "x = 10 # Global\ndef func():\n    x = 5 # Local" }
          ],
          resources: [{ name: "Functions (Corey)", link: "https://www.youtube.com/watch?v=9Os0o3wzS_I", reason: "Detailed scope." }],
          questions: { normal: [{ q: "Simple function print 'Hi'.", hint: "def func():" }, { q: "Function with 1 parameter.", hint: "def f(x):" }, { q: "Return sum of 2 nums.", hint: "return a+b" }, { q: "Call a function.", hint: "func()" }, { q: "Write a docstring.", hint: "''' '''" }], medium: [{ q: "Default argument.", hint: "def f(x=10)" }, { q: "Keyword arguments.", hint: "func(name='Raj')" }, { q: "Return multiple values.", hint: "return a,b" }, { q: "Local vs Global variable.", hint: "Scope concept" }, { q: "Function inside function.", hint: "Nested" }], hard: [{ q: "*args usage.", hint: "Variable args" }, { q: "**kwargs usage.", hint: "Keyword args" }, { q: "Recursion (Factorial).", hint: "f(n-1)" }, { q: "Lambda function.", hint: "lambda x: x*x" }, { q: "Closure example.", hint: "Inner func ref" }] },
          assignment: { title: "Calculator Functions", reqs: ["Add, Sub, Mul, Div functions.", "Call based on user choice."], output: "Result: 15" },
          tips: "A function should do ONE thing well."
     },
     {
          id: 8,
          phase: "Phase 1: Core Python",
          title: "String Manipulation",
          goal: "Text data ko professionally handle karna.",
          topics: ["String Methods (upper, lower, strip)", "Formatting (f-strings)", "Split & Join", "Slicing", "Raw Strings"],
          detailed_plan: [
               { title: "1. String Methods", content: "Text processing.", code: "s = '  Hello  '\nprint(s.strip().upper()) # 'HELLO'" },
               { title: "2. Formatting", content: "Dynamic strings.", code: "name = 'Raj'\nprint(f'Welcome {name}')" }
          ],
          resources: [{ name: "Strings (Corey)", link: "https://www.youtube.com/watch?v=k9TUPpGxYYPg", reason: "Deep dive." }],
          questions: { normal: [{ q: "Convert to uppercase.", hint: "upper()" }, { q: "Remove spaces.", hint: "strip()" }, { q: "Split by comma.", hint: "split(',')" }, { q: "Length of string.", hint: "len()" }, { q: "First character.", hint: "s[0]" }], medium: [{ q: "Replace word.", hint: "replace()" }, { q: "Count occurrences.", hint: "count()" }, { q: "Check start/end.", hint: "startswith()" }, { q: "Join list to string.", hint: "join()" }, { q: "Title case.", hint: "title()" }], hard: [{ q: "Palindrome check.", hint: "s[::-1]" }, { q: "Check Anagram.", hint: "sorted()" }, { q: "Remove vowels.", hint: "List comp" }, { q: "Find substring index.", hint: "find()" }, { q: "Validate email (basic).", hint: "Regex or string methods" }] },
          assignment: { title: "Email Formatter", reqs: ["Input name.", "Lowercase.", "Add domain."], output: "raj@company.com" },
          tips: "Strings are Immutable. Methods return new strings."
     },
     {
          id: 9,
          phase: "Phase 1: Core Python",
          title: "File Handling",
          goal: "Data ko files me store aur read karna.",
          topics: ["Open/Close Files", "Read/Write/Append Modes", "Context Manager (with)", "CSV Files", "JSON Files"],
          detailed_plan: [
               { title: "1. Text Files", content: "Reading/Writing.", code: "with open('file.txt', 'w') as f:\n    f.write('Hello')" },
               { title: "2. JSON Handling", content: "APIs data.", code: "import json\ndata = {'id': 1}\njson.dump(data, open('f.json','w'))" }
          ],
          resources: [{ name: "File I/O", link: "https://www.youtube.com/watch?v=uE8N-Vph7WQ", reason: "Practical demo." }],
          questions: { normal: [{ q: "Open file in read mode.", hint: "open('r')" }, { q: "Read entire file.", hint: "read()" }, { q: "Write one line.", hint: "write()" }, { q: "Close file.", hint: "close()" }, { q: "Read lines as list.", hint: "readlines()" }], medium: [{ q: "Append data to file.", hint: "mode 'a'" }, { q: "Count words in file.", hint: "Split logic" }, { q: "Copy file content.", hint: "Read/Write" }, { q: "Load JSON file.", hint: "json.load()" }, { q: "Check if file exists.", hint: "os.path" }], hard: [{ q: "CSV to Dictionary.", hint: "csv module" }, { q: "Log file analysis.", hint: "Read patterns" }, { q: "Serialize class object.", hint: "Pickle" }, { q: "Large file reading (chunk).", hint: "Iterate lines" }, { q: "Context Manager Class.", hint: "__enter__ __exit__" }] },
          assignment: { title: "Note Taking App", reqs: ["Save notes to file.", "Read notes."], output: "Notes saved." },
          tips: "Always use 'with' statement for files. It auto-closes files."
     },
     {
          id: 10,
          phase: "Phase 1: Core Python",
          title: "Exception Handling",
          goal: "Errors ko gracefully handle karna.",
          topics: ["Try/Except Block", "Specific Exceptions", "Finally Clause", "Raise Exception", "Custom Exceptions"],
          detailed_plan: [
               { title: "1. Basic Handling", content: "Avoid crashes.", code: "try:\n    x = 1/0\nexcept ZeroDivisionError:\n    print('Cannot divide by zero')" }
          ],
          resources: [{ name: "Errors (Corey)", link: "https://www.youtube.com/watch?v=NIWwJbo-9_8", reason: "Best practices." }],
          questions: { normal: [{ q: "Handle ValueError.", hint: "except ValueError" }, { q: "Generic except block.", hint: "except:" }, { q: "Use finally block.", hint: "Cleanup code" }, { q: "Raise TypeError.", hint: "raise" }, { q: "Try-except for file.", hint: "FileNotFoundError" }], medium: [{ q: "Multiple exceptions.", hint: "except (A, B)" }, { q: "Else block with try.", hint: "If no error" }, { q: "Get error message.", hint: "as e" }, { q: "Input validation loop.", hint: "While True + Try" }, { q: "Assert statement.", hint: "Debugging" }], hard: [{ q: "Custom Exception Class.", hint: "Inherit Exception" }, { q: "Nested try-except.", hint: "Complex logic" }, { q: "Exception Chaining.", hint: "raise from" }, { q: "Logging errors.", hint: "logging module" }, { q: "Memory error handling.", hint: "Resource mgmt" }] },
          assignment: { title: "Safe Calculator", reqs: ["Handle divide by zero.", "Handle non-numeric input."], output: "Invalid Input." },
          tips: "Don't use bare 'except:'. It hides bugs."
     },
     {
          id: 11,
          phase: "Phase 1: Core Python",
          title: "Modules & Packages",
          goal: "Code organization aur reuse.",
          topics: ["Importing Modules", "Standard Library (math, random, datetime)", "Pip Install", "Virtual Environments", "Creating own Module"],
          detailed_plan: [
               { title: "1. Standard Modules", content: "Python batteries included.", code: "import random\nprint(random.randint(1, 10))" },
               { title: "2. Packages", content: "External libraries.", code: "# Terminal: pip install requests\nimport requests" }
          ],
          resources: [{ name: "Modules (Tech With Tim)", link: "https://www.youtube.com/watch?v=HoNAJrZeke0", reason: "Clear basics." }],
          questions: { normal: [{ q: "Import math.", hint: "import math" }, { q: "Use sqrt.", hint: "math.sqrt" }, { q: "Get current date.", hint: "datetime" }, { q: "Random choice from list.", hint: "random.choice" }, { q: "Import specific function.", hint: "from x import y" }], medium: [{ q: "Alias import.", hint: "import numpy as np" }, { q: "List installed packages.", hint: "pip list" }, { q: "Create requirements.txt.", hint: "pip freeze" }, { q: "OS module (cwd).", hint: "os.getcwd()" }, { q: "Sys module (args).", hint: "sys.argv" }], hard: [{ q: "Create package structure.", hint: "__init__.py" }, { q: "Relative imports.", hint: ".module" }, { q: "Virtual env creation.", hint: "python -m venv" }, { q: "Custom module import.", hint: "File import" }, { q: "Explore pathlib.", hint: "OOP paths" }] },
          assignment: { title: "Password Generator", reqs: ["Random module.", "String module.", "Length input."], output: "xY9#zL" },
          tips: "Use Virtual Environments for every project."
     },
     {
          id: 12,
          phase: "Phase 1: Core Python",
          title: "List Comprehensions & Generators",
          goal: "Pythonic code likhna (Short & Efficient).",
          topics: ["List Comprehension Syntax", "Dict Comprehension", "Set Comprehension", "Generator Functions", "Yield Keyword"],
          detailed_plan: [
               { title: "1. Comprehensions", content: "One-liner loops.", code: "nums = [1,2,3,4]\nsquares = [n*n for n in nums]" },
               { title: "2. Generators", content: "Memory efficient iterators.", code: "def gen():\n    yield 1\n    yield 2" }
          ],
          resources: [{ name: "Comprehensions (Corey)", link: "https://www.youtube.com/watch?v=3dt4OGnU5sM", reason: "Advanced logic." }],
          questions: { normal: [{ q: "Square all numbers.", hint: "[x**2 for x in l]" }, { q: "Filter even numbers.", hint: "if x%2==0" }, { q: "List to upper case.", hint: "x.upper()" }, { q: "Dict from two lists.", hint: "dict comp" }, { q: "Create generator.", hint: "yield" }], medium: [{ q: "Nested comprehension (matrix).", hint: "Double loop" }, { q: "If-else in comprehension.", hint: "Logic order" }, { q: "Flatten list.", hint: "Double loop" }, { q: "Generator expression.", hint: "() instead of []" }, { q: "Infinite generator.", hint: "While True" }], hard: [{ q: "Prime numbers generator.", hint: "Logic" }, { q: "Palindrome filter.", hint: "Comp" }, { q: "Dictionary flattening.", hint: "Nested comp" }, { q: "Chained generators.", hint: "Pipeline" }, { q: "Performance check (List vs Gen).", hint: "Memory usage" }] },
          assignment: { title: "Data Filter", reqs: ["List of dicts.", "Filter by salary > 50k."], output: "Filtered List" },
          tips: "Don't overuse comprehensions. Readability comes first."
     },
     {
          id: 13,
          phase: "Phase 1: Core Python",
          title: "Decorators",
          goal: "Functionality modify karna without changing code.",
          topics: ["Functions as Objects", "Closures", "Decorator Syntax", "functools.wraps", "Practical Use Cases"],
          detailed_plan: [
               { title: "1. Basics", content: "@wrapper syntax.", code: "def my_decorator(func):\n    def wrapper():\n        print('Before')\n        func()\n    return wrapper\n\n@my_decorator\ndef say_hello():\n    print('Hello')" }
          ],
          resources: [{ name: "Decorators (Corey)", link: "https://www.youtube.com/watch?v=FsAPt_9Bf3U", reason: "Complex topic simplified." }],
          questions: { normal: [{ q: "Simple decorator.", hint: "Wrapper func" }, { q: "Call decorated func.", hint: "func()" }, { q: "Pass args to wrapper.", hint: "*args" }, { q: "Return value from wrapper.", hint: "return func()" }, { q: "Use @syntax.", hint: "@dec" }], medium: [{ q: "Time execution decorator.", hint: "time module" }, { q: "Logger decorator.", hint: "Print args" }, { q: "Debug function calls.", hint: "Print details" }, { q: "Use wraps().", hint: "Metadata" }, { q: "Class as decorator.", hint: "__call__" }], hard: [{ q: "Decorator with arguments.", hint: "Nesting" }, { q: "Multiple decorators.", hint: "Stacking" }, { q: "Registering plugins.", hint: "List append" }, { q: "Type enforcement.", hint: "Inspect args" }, { q: "Flask route style decorator.", hint: "Advanced" }] },
          assignment: { title: "Timer", reqs: ["Create @timer.", "Print time taken."], output: "Function took 0.5s" },
          tips: "Decorators are heavily used in Web Frameworks (Flask/Django)."
     },
     {
          id: 14,
          phase: "Phase 1: Core Python",
          title: "Regex & Advanced Strings",
          goal: "Pattern matching in text.",
          topics: ["re module", "Search vs Match", "Substitution", "Patterns (d, w, +)", "Groups"],
          detailed_plan: [
               { title: "1. Regex Basics", content: "Text mining.", code: "import re\npattern = r'\\d+'\ntext = 'Order 123'\nresult = re.search(pattern, text)" }
          ],
          resources: [{ name: "Regex (Corey)", link: "https://www.youtube.com/watch?v=K8L6KVGG-7o", reason: "Pattern logic." }],
          questions: { normal: [{ q: "Find all digits.", hint: "d" }, { q: "Find all words.", hint: "w" }, { q: "Check if string starts with 'A'.", hint: "^A" }, { q: "Split by space.", hint: "re.split" }, { q: "Replace 'a' with 'b'.", hint: "re.sub" }], medium: [{ q: "Validate email format.", hint: "Pattern" }, { q: "Extract phone numbers.", hint: "Groups" }, { q: "Find all URLs.", hint: "http pattern" }, { q: "Password strength check.", hint: "Pattern logic" }, { q: "Ignore case.", hint: "re.I" }], hard: [{ q: "Parse log file.", hint: "Complex regex" }, { q: "Find duplicate words.", hint: "Backreference" }, { q: "HTML tag stripper.", hint: "<.*?>" }, { q: "Date extractor.", hint: "Format variations" }, { q: "Credit card validator.", hint: "Luhn + Regex" }] },
          assignment: { title: "Data Cleaner", reqs: ["Extract emails from text.", "Remove special chars."], output: "Clean list of emails." },
          tips: "Use raw strings (r'') for regex patterns."
     },
     {
          id: 15,
          phase: "Phase 1: Core Python",
          title: "Git & GitHub Basics",
          goal: "Code version control (Industry Standard).",
          topics: ["Git Init/Add/Commit", "Push/Pull", "Branching", "Merge Conflicts", ".gitignore"],
          detailed_plan: [
               { title: "1. Git Commands", content: "Save history.", code: "git init\ngit add .\ngit commit -m 'First commit'\ngit push origin main" }
          ],
          resources: [{ name: "Git (CodeWithHarry)", link: "https://www.youtube.com/watch?v=gwWKnnCMQDc", reason: "Hindi explanation." }],
          questions: { normal: [{ q: "Initialize git.", hint: "git init" }, { q: "Check status.", hint: "git status" }, { q: "Add file.", hint: "git add" }, { q: "Commit.", hint: "git commit -m" }, { q: "Check log.", hint: "git log" }], medium: [{ q: "Create branch.", hint: "git branch" }, { q: "Switch branch.", hint: "git checkout" }, { q: "Merge branch.", hint: "git merge" }, { q: "Clone repo.", hint: "git clone" }, { q: "Create .gitignore.", hint: "File names" }], hard: [{ q: "Resolve merge conflict.", hint: "Manual edit" }, { q: "Stash changes.", hint: "git stash" }, { q: "Reset commit.", hint: "git reset" }, { q: "SSH key setup.", hint: "Auth" }, { q: "Rebase vs Merge.", hint: "Concept" }] },
          assignment: { title: "First Repo", reqs: ["Create GitHub repo.", "Push Python code."], output: "Code on GitHub." },
          tips: "Commit often. Push daily."
     },

     // --- PHASE 2: OBJECT ORIENTED PROGRAMMING (Days 16-25) ---
     {
          id: 16,
          phase: "Phase 2: OOP",
          title: "Classes, Objects & Self",
          goal: "Real world entities ko code me model karna. 'self' keyword aur constructor ko deeply samajhna.",
          topics: ["Class Definition Syntax", "Objects Creation", "__init__ Constructor", "self keyword depth", "Instance vs Class Attributes"],
          detailed_plan: [
               { title: "1. Class Blueprint", content: "Class ek template hai. Object uska instance.", code: "class Car:\n    wheels = 4 # Class Attribute\n    \n    def __init__(self, brand):\n        self.brand = brand # Instance Attribute\n\n    def drive(self):\n        print(f'{self.brand} is driving')" },
               { title: "2. The 'self' Keyword", content: "'self' current object ko point karta hai. Bina self ke method object ka data access nahi kar sakta.", mistakes: ["Forgetting to pass 'self' in method definition."] },
               { title: "3. Constructor (__init__)", content: "Ye method tab chalta hai jab object banta hai. Initialization ke liye use hota hai." }
          ],
          resources: [{ name: "OOP Part 1 (Corey Schafer)", link: "https://www.youtube.com/watch?v=ZDa-Z5JzLYM", reason: "Best explanation of self." }],
          questions: {
               normal: [
                    { q: "Define a class 'Student'.", hint: "class Student:" },
                    { q: "Create an object of class 'Student'.", hint: "s1 = Student()" },
                    { q: "Add a simple method 'show' in class.", hint: "def show(self):" },
                    { q: "Access class attribute using object.", hint: "obj.wheels" },
                    { q: "Explain why we use __init__.", hint: "To initialize variables." }
               ],
               medium: [
                    { q: "Difference between Class and Instance variable.", hint: "Shared vs Unique." },
                    { q: "Create a class 'Laptop' with price and brand init.", hint: "__init__(self, brand, price)" },
                    { q: "Modify a class attribute using Class name.", hint: "Car.wheels = 5" },
                    { q: "Count number of objects created for a class.", hint: "Counter in init." },
                    { q: "Can we have a class without __init__?", hint: "Yes, default exists." }
               ],
               hard: [
                    { q: "Implement a class that restricts attribute creation to specific names (Use __slots__ concept).", hint: "Advanced" },
                    { q: "What happens if we define __init__ with return statement?", hint: "TypeError" },
                    { q: "Design a 'Vector' class with x,y coordinates.", hint: "Math logic" },
                    { q: "Explain 'self' binding in depth.", hint: "Method binding" },
                    { q: "Access instance attribute inside class method.", hint: "self.attr" }
               ]
          },
          assignment: { title: "Bank Account Class", reqs: ["Attributes: owner, balance.", "Methods: deposit(), withdraw().", "Print balance."], output: "Balance: 5000" },
          tips: "Think of Class as a Cookie Cutter and Objects as Cookies."
     },
     {
          id: 17,
          phase: "Phase 2: OOP",
          title: "Inheritance & Super()",
          goal: "Code reusability. Parent-Child relationship samajhna.",
          topics: ["Single Inheritance", "Multilevel Inheritance", "Multiple Inheritance", "super() function", "Method Overriding"],
          detailed_plan: [
               { title: "1. Inheritance Types", content: "Child class Parent ki properties le leti hai.", code: "class Animal:\n    def __init__(self, name):\n        self.name = name\n\nclass Dog(Animal):\n    def speak(self):\n        print('Bark!')" },
               { title: "2. Super() Function", content: "Parent class ke methods ko call karne ke liye.", code: "class Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)\n        self.breed = breed" }
          ],
          resources: [{ name: "Inheritance (Corey Schafer)", link: "https://www.youtube.com/watch?v=RSl87lqOXDE", reason: "Visual explanation of MRO." }],
          questions: {
               normal: [{ q: "Syntax to inherit class B from A.", hint: "class B(A):" }, { q: "Call parent method from child.", hint: "super().method()" }, { q: "Override a method in child class.", hint: "Same name definition." }, { q: "Check if B is subclass of A.", hint: "issubclass(B, A)" }, { q: "Access parent attribute.", hint: "self.attr (if public)" }],
               medium: [{ q: "Multiple Inheritance example.", hint: "class C(A, B)" }, { q: "Method Resolution Order (MRO).", hint: "ClassName.mro()" }, { q: "Diamond Problem explanation.", hint: "Conflict resolution." }, { q: "Use super() in __init__.", hint: "Initialize parent vars." }, { q: "isinstance() vs type().", hint: "Inheritance support" }],
               hard: [{ q: "Hybrid Inheritance implementation.", hint: "Complex tree" }, { q: "Why super() is better than ParentClass.__init__().", hint: "MRO compliance" }, { q: "Abstract Base Classes enforcement.", hint: "ABC module" }, { q: "Mixin Classes usage.", hint: "Utility inheritance" }, { q: "Composition vs Inheritance debate.", hint: "Has-A vs Is-A" }]
          },
          assignment: { title: "Employee Hierarchy", reqs: ["Parent: Employee (name, id).", "Child: Manager (dept).", "Override display method."], output: "Manager: Raj, Dept: IT" },
          tips: "Don't inherit just to reuse code. Inherit only if 'Is-A' relationship exists."
     },
     {
          id: 18,
          phase: "Phase 2: OOP",
          title: "Encapsulation & Abstraction",
          goal: "Data hiding (Private variables) aur complexity hiding.",
          topics: ["Public, Protected, Private", "Getter & Setter Methods", "@property Decorator", "Abstract Classes (ABC)", "Information Hiding"],
          detailed_plan: [
               { title: "1. Access Modifiers", content: "Naming conventions for visibility.", code: "class A:\n    def __init__(self):\n        self.public = 10\n        self._protected = 20\n        self.__private = 30 # Name Mangling" },
               { title: "2. Property Decorator", content: "Pythonic way of getters/setters.", code: "@property\n def age(self):\n     return self._age\n \n @age.setter\n def age(self, value):\n     if value > 0: self._age = value" }
          ],
          resources: [{ name: "Encapsulation (Programiz)", link: "https://www.youtube.com/watch?v=b67h5bHzCLI", reason: "Simple example." }],
          questions: {
               normal: [{ q: "Define a private variable.", hint: "__var" }, { q: "Access private variable outside (Hack).", hint: "_Class__var" }, { q: "Define a protected variable.", hint: "_var" }, { q: "Use @property.", hint: "Getter" }, { q: "Why use encapsulation?", hint: "Security/Control" }],
               medium: [{ q: "Implement read-only property.", hint: "Only getter." }, { q: "Validation in setter method.", hint: "If logic" }, { q: "Create abstract class.", hint: "from abc import ABC" }, { q: "Force child to implement method.", hint: "@abstractmethod" }, { q: "Difference between abstraction and encapsulation.", hint: "Hiding vs Access Control" }],
               hard: [{ q: "Bank Account with secure balance (Encap).", hint: "Private + Setter" }, { q: "Constant class using encapsulation.", hint: "Read only" }, { q: "Use __slots__ to restrict attributes.", hint: "Memory optimization" }, { q: "Deep concept: Name Mangling internals.", hint: "Python compiler" }, { q: "Proxy Pattern implementation.", hint: "Protection proxy" }]
          },
          assignment: { title: "Secure Login", reqs: ["Private password.", "Method to set password (validation).", "Method to check password."], output: "Access Granted" },
          tips: "Python doesn't have true private variables; it relies on conventions."
     },
     {
          id: 19,
          phase: "Phase 2: OOP",
          title: "Polymorphism & Magic Methods",
          goal: "Same interface, different behavior. Operator overloading.",
          topics: ["Duck Typing", "Operator Overloading", "Magic Methods (__str__, __len__)", "Method Overriding", "Polymorphism in Functions"],
          detailed_plan: [
               { title: "1. Polymorphism", content: "One function working with multiple types.", code: "def animal_sound(obj):\n    obj.speak()\n\nclass Dog:\n    def speak(self): print('Bark')\n\nclass Cat:\n    def speak(self): print('Meow')" },
               { title: "2. Magic Methods", content: "Customize class behavior for built-in functions.", code: "class Book:\n    def __init__(self, pages):\n        self.pages = pages\n    def __add__(self, other):\n        return Book(self.pages + other.pages)" }
          ],
          resources: [{ name: "Magic Methods (ArjanCodes)", link: "https://www.youtube.com/watch?v=3ohzBxoFsWs", reason: "Deep dive." }],
          questions: {
               normal: [{ q: "Implement __str__ method.", hint: "return string" }, { q: "Implement __len__ method.", hint: "return int" }, { q: "Explain Duck Typing.", hint: "If it walks like a duck..." }, { q: "Override __add__ for a class.", hint: "Define logic" }, { q: "Print object nicely.", hint: "__repr__" }],
               medium: [{ q: "Vector addition using operator overloading.", hint: "__add__" }, { q: "Compare two objects using __gt__.", hint: "Greater than" }, { q: "Make object callable.", hint: "__call__" }, { q: "Support iteration in class.", hint: "__iter__" }, { q: "Polymorphism with inheritance.", hint: "Override base method" }],
               hard: [{ q: "Context Manager using magic methods.", hint: "__enter__ __exit__" }, { q: "Implement __getitem__ for custom container.", hint: "Indexing" }, { q: "Boolean casting for object.", hint: "__bool__" }, { q: "Attribute access interception.", hint: "__getattr__" }, { q: "Descriptor protocol.", hint: "__get__ __set__" }]
          },
          assignment: { title: "Custom String", reqs: ["Class 'MyStr'.", "Overload + to concatenate.", "Overload len() support."], output: "Custom operations" },
          tips: "Magic methods make your classes feel like built-in types."
     },
     {
          id: 20,
          phase: "Phase 2: OOP",
          title: "Iterators & Generators",
          goal: "Creating custom sequences and memory efficient loops.",
          topics: ["Iterator Protocol", "__iter__ & __next__", "StopIteration", "Generator Functions (yield)", "Generator Expressions"],
          detailed_plan: [
               { title: "1. Custom Iterator", content: "Object that can be iterated.", code: "class Counter:\n    def __init__(self, limit):\n        self.limit = limit\n        self.count = 0\n    def __iter__(self): return self\n    def __next__(self):\n        if self.count < self.limit:\n            self.count += 1\n            return self.count\n        raise StopIteration" },
               { title: "2. Generators", content: "Simple way to create iterator using 'yield'.", code: "def simple_gen():\n    yield 1\n    yield 2" }
          ],
          resources: [{ name: "Generators (Corey Schafer)", link: "https://www.youtube.com/watch?v=bD7hOarD3QI", reason: "Clear logic." }],
          questions: {
               normal: [{ q: "Create a generator function.", hint: "yield keyword" }, { q: "Iterate a generator.", hint: "for loop" }, { q: "Difference yield vs return.", hint: "State pause" }, { q: "Generator expression syntax.", hint: "(x for x in list)" }, { q: "What is StopIteration?", hint: "End signal" }],
               medium: [{ q: "Fibonacci generator.", hint: "Yield next term" }, { q: "Memory comparison: List vs Generator.", hint: "Size check" }, { q: "Infinite sequence generator.", hint: "While True" }, { q: "Pipeline using generators.", hint: "yield from" }, { q: "Read large file using generator.", hint: "Lazy loading" }],
               hard: [{ q: "Implement range() class using iterator protocol.", hint: "Class logic" }, { q: "Send data to generator (.send()).", hint: "Coroutine" }, { q: "Close a generator.", hint: ".close()" }, { q: "Yield from sub-generator.", hint: "Delegation" }, { q: "Chained generators.", hint: "Efficiency" }]
          },
          assignment: { title: "Custom Range", reqs: ["Create class MyRange(start, stop).", "Support iteration."], output: "1, 2, 3..." },
          tips: "Generators are lazy. They compute values only when asked."
     },
     {
          id: 21,
          phase: "Phase 2: OOP",
          title: "Decorators in Depth",
          goal: "Modifying function behavior dynamically.",
          topics: ["Functions as Objects", "Closures", "@wraps", "Decorators with Arguments", "Class Decorators"],
          detailed_plan: [
               { title: "1. Decorator Logic", content: "Wrapper function.", code: "import functools\ndef my_decorator(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print('Before')\n        result = func(*args, **kwargs)\n        print('After')\n        return result\n    return wrapper" },
               { title: "2. Practical Use", content: "Logging, Timing, Authentication.", code: "@my_decorator\ndef say_hello():\n    print('Hello')" }
          ],
          resources: [{ name: "Decorators (Corey Schafer)", link: "https://www.youtube.com/watch?v=FsAPt_9Bf3U", reason: "Step-by-step." }],
          questions: {
               normal: [{ q: "Simple decorator definition.", hint: "def dec(func):" }, { q: "Apply decorator to function.", hint: "@dec" }, { q: "Why use @wraps?", hint: "Preserve metadata" }, { q: "Call original function inside wrapper.", hint: "func()" }, { q: "Decorator that prints 'Hi' before function.", hint: "Print statement" }],
               medium: [{ q: "Decorator to measure execution time.", hint: "time module" }, { q: "Decorator with arguments.", hint: "Nesting" }, { q: "Class based decorator.", hint: "__call__" }, { q: "Debugging decorator.", hint: "Print args" }, { q: "Register functions in a list using decorator.", hint: "List append" }],
               hard: [{ q: "Singleton pattern using decorator.", hint: "Closure logic" }, { q: "Type enforcement decorator.", hint: "Inspect args" }, { q: "Rate limiting decorator.", hint: "Time logic" }, { q: "Flask route style decorator.", hint: "Dict mapping" }, { q: "Memoization decorator.", hint: "Cache args" }]
          },
          assignment: { title: "Timer Decorator", reqs: ["Calculate time taken by function.", "Print it."], output: "Function took 0.01s" },
          tips: "Decorators are just syntactic sugar for: func = decorator(func)."
     },
     {
          id: 22,
          phase: "Phase 2: OOP",
          title: "Concurrency: Threading",
          goal: "Running multiple tasks simultaneously (I/O bound).",
          topics: ["Thread vs Process", "threading Module", "GIL (Global Interpreter Lock)", "Race Conditions", "Locks"],
          detailed_plan: [
               { title: "1. Threading Basics", content: "Useful for Network calls, File I/O.", code: "import threading\n\ndef task():\n    print('Running')\n\nt = threading.Thread(target=task)\nt.start()" },
               { title: "2. Synchronization", content: "Preventing race conditions.", code: "lock = threading.Lock()\nwith lock:\n    # Critical section" }
          ],
          resources: [{ name: "Threading (Corey Schafer)", link: "https://www.youtube.com/watch?v=IEEhzQo0tA4", reason: "Visual demo." }],
          questions: {
               normal: [{ q: "Start a thread.", hint: ".start()" }, { q: "Wait for thread to finish.", hint: ".join()" }, { q: "Pass args to thread target.", hint: "args=()" }, { q: "Check active threads.", hint: "active_count()" }, { q: "What is GIL?", hint: "One thread at a time" }],
               medium: [{ q: "Download images using threads.", hint: "Requests + Thread" }, { q: "Race condition example.", hint: "Shared var increment" }, { q: "Use Lock to fix race condition.", hint: "acquire/release" }, { q: "Daemon threads.", hint: "Background task" }, { q: "Thread Pool Executor.", hint: "concurrent.futures" }],
               hard: [{ q: "Producer-Consumer problem.", hint: "Queue + Threads" }, { q: "Web Crawler using threading.", hint: "Speed up" }, { q: "Custom Thread class.", hint: "Inherit Thread" }, { q: "Barrier synchronization.", hint: "threading.Barrier" }, { q: "Event object usage.", hint: "Flag set" }]
          },
          assignment: { title: "Concurrent Downloader", reqs: ["Download 5 URLs at once."], output: "Files saved." },
          tips: "Python threads are good for I/O, bad for CPU heavy tasks due to GIL."
     },
     {
          id: 23,
          phase: "Phase 2: OOP",
          title: "Multiprocessing",
          goal: "True parallelism for CPU intensive tasks.",
          topics: ["multiprocessing Module", "Process class", "Shared Memory (Value, Array)", "Pipes & Queues", "Pool"],
          detailed_plan: [
               { title: "1. Process Creation", content: "Separate memory space.", code: "from multiprocessing import Process\n\ndef square(n):\n    print(n*n)\n\nif __name__ == '__main__':\n    p = Process(target=square, args=(10,))\n    p.start()" }
          ],
          resources: [{ name: "Multiprocessing (Tech With Tim)", link: "https://www.youtube.com/watch?v=fKl2JW_qCso", reason: "Simplified." }],
          questions: {
               normal: [{ q: "Create a Process.", hint: "Process(target=)" }, { q: "Process vs Thread.", hint: "Memory space" }, { q: "Get process ID.", hint: "os.getpid()" }, { q: "Why use if __name__ == '__main__'?", hint: "Windows safety" }, { q: "Start process.", hint: ".start()" }],
               medium: [{ q: "Share Value between processes.", hint: "Value('i', 0)" }, { q: "Share Array.", hint: "Array('i', [1,2])" }, { q: "Process Pool.", hint: "Pool()" }, { q: "Map function over pool.", hint: "pool.map()" }, { q: "Queue for inter-process comms.", hint: "multiprocessing.Queue()" }],
               hard: [{ q: "Calculate Pi using multiprocessing.", hint: "Split work" }, { q: "Image processing parallel.", hint: "Numpy + Process" }, { q: "Pipe vs Queue.", hint: "Duplex" }, { q: "Async apply.", hint: "apply_async" }, { q: "Synchronization primitives.", hint: "Lock, Event" }]
          },
          assignment: { title: "Parallel Factorial", reqs: ["Calculate factorials of list using Pool."], output: "[1, 2, 6, 24...]" },
          tips: "Multiprocessing bypasses GIL. Use for heavy math/data processing."
     },
     {
          id: 24,
          phase: "Phase 2: OOP",
          title: "Unit Testing (PyTest)",
          goal: "Writing robust and bug-free code.",
          topics: ["unittest vs pytest", "Assertions", "Fixtures", "Parametrize", "Coverage"],
          detailed_plan: [
               { title: "1. Pytest Basics", content: "Simplest testing framework.", code: "# test_calc.py\ndef test_add():\n    assert 1 + 1 == 2" },
               { title: "2. Fixtures", content: "Setup code before tests.", code: "@pytest.fixture\ndef data():\n    return [1, 2, 3]\n\ndef test_len(data):\n    assert len(data) == 3" }
          ],
          resources: [{ name: "Pytest (Corey Schafer)", link: "https://www.youtube.com/watch?v=byaxg00Gf9I", reason: "Industry standard." }],
          questions: {
               normal: [{ q: "Write basic assert.", hint: "assert a == b" }, { q: "Run pytest.", hint: "pytest filename" }, { q: "Test file naming convention.", hint: "test_*.py" }, { q: "Check for exception.", hint: "pytest.raises" }, { q: "Mark test as skip.", hint: "@pytest.mark.skip" }],
               medium: [{ q: "Use Fixture for DB connection.", hint: "yield" }, { q: "Parametrize test (Run multiple inputs).", hint: "@pytest.mark.parametrize" }, { q: "Test class methods.", hint: "Scope" }, { q: "Mocking API calls.", hint: "unittest.mock" }, { q: "Generate coverage report.", hint: "pytest-cov" }],
               hard: [{ q: "Test Driven Development (TDD) workflow.", hint: "Red-Green-Refactor" }, { q: "Integration testing.", hint: "Multiple units" }, { q: "Continuous Integration (CI) setup.", hint: "GitHub Actions" }, { q: "Monkeypatching in tests.", hint: "Modify env" }, { q: "Testing Flask app.", hint: "Test client" }]
          },
          assignment: { title: "Test Calculator", reqs: ["Write test cases for Add, Div."], output: "All Passed" },
          tips: "If it's not tested, it's broken."
     },
     {
          id: 25,
          phase: "Phase 2: OOP",
          title: "Logging & Debugging",
          goal: "Professional debugging instead of print statements.",
          topics: ["logging Module", "Log Levels (DEBUG, INFO, ERROR)", "File Handlers", "Rotating Files", "Debugging Tools (pdb)"],
          detailed_plan: [
               { title: "1. Logging Setup", content: "Better than print.", code: "import logging\nlogging.basicConfig(level=logging.INFO, filename='app.log')\nlogging.info('User logged in')" },
               { title: "2. Debugging", content: "Using pdb.", code: "import pdb; pdb.set_trace()" }
          ],
          resources: [{ name: "Logging (Corey Schafer)", link: "https://www.youtube.com/watch?v=g8nQ90Hk3TQ", reason: "Practical usage." }],
          questions: {
               normal: [{ q: "Log an error message.", hint: "logging.error()" }, { q: "Set log level to DEBUG.", hint: "basicConfig" }, { q: "Log to file instead of console.", hint: "filename param" }, { q: "Format log string.", hint: "format param" }, { q: "Difference logging.info vs print.", hint: "Level control, File output" }],
               medium: [{ q: "Rotating file handler.", hint: "RotatingFileHandler" }, { q: "Log exceptions with stack trace.", hint: "exc_info=True" }, { q: "Create custom logger.", hint: "getLogger()" }, { q: "Use JSON format for logs.", hint: "json formatter" }, { q: "Sentry integration concept.", hint: "Error tracking" }],
               hard: [{ q: "Log aggregation (ELK stack).", hint: "Industry tool" }, { q: "Async logging.", hint: "QueueHandler" }, { q: "Debugging with pdb commands.", hint: "n, c, p" }, { q: "Remote debugging.", hint: "debugpy" }, { q: "Memory profiling.", hint: "Memory leaks" }]
          },
          assignment: { title: "App Logger", reqs: ["Log function start/end.", "Log errors to errors.log."], output: "Log file created." },
          tips: "Logs are eyes for developers in production."
     },

     // --- PHASE 3: DATA STRUCTURES (Days 26-45) ---
     {
          id: 26,
          phase: "Phase 3: DS & Algo",
          title: "Big O Notation",
          goal: "Analyzing algorithm efficiency.",
          topics: ["Time Complexity", "Space Complexity", "O(1), O(log n), O(n), O(n log n), O(n^2)", "Best/Worst/Average Case", "Amortized Analysis"],
          detailed_plan: [
               { title: "1. Complexity Analysis", content: "Measuring scalability.", code: "# O(N) - Linear\nfor i in range(n): print(i)\n\n# O(N^2) - Quadratic\nfor i in range(n):\n    for j in range(n): print(i, j)" }
          ],
          resources: [{ name: "Big O (Codebasics)", link: "https://www.youtube.com/watch?v=KLrRN-cOBKU", reason: "Best visual explanation." }],
          questions: {
               normal: [{ q: "Identify O(1) operation.", hint: "Index access" }, { q: "Identify O(n) operation.", hint: "Single loop" }, { q: "Identify O(n^2).", hint: "Nested loop" }, { q: "Space complexity of list of size n.", hint: "O(n)" }, { q: "Time complexity of Binary Search.", hint: "O(log n)" }],
               medium: [{ q: "Complexity of len(list).", hint: "O(1)" }, { q: "Complexity of 'in' operator for list.", hint: "O(n)" }, { q: "Complexity of sort().", hint: "O(n log n)" }, { q: "Drop constants rule.", hint: "O(2n) -> O(n)" }, { q: "Space complexity of recursion.", hint: "Stack frames" }],
               hard: [{ q: "Complexity of recursive Fibonacci.", hint: "O(2^n)" }, { q: "Analyze complex function.", hint: "Step count" }, { q: "Logarithm math basics.", hint: "Base 2" }, { q: "P vs NP concept.", hint: "Theory" }, { q: "Amortized analysis of append.", hint: "Array resize" }]
          },
          assignment: { title: "Complexity Checker", reqs: ["Analyze 5 code snippets."], output: "O(n), O(log n)..." },
          tips: "Big O doesn't measure speed in seconds, it measures growth rate."
     },
     {
          id: 27,
          phase: "Phase 3: DS & Algo",
          title: "Arrays & Two Pointers",
          goal: "Mastering array manipulation.",
          topics: ["Array Memory Layout", "Two Pointers Technique", "Sliding Window", "Prefix Sum", "Kadane's Algorithm"],
          detailed_plan: [
               { title: "1. Two Pointers", content: "Efficient search/traversal.", code: "# Reverse Array\nleft, right = 0, len(arr)-1\nwhile left < right:\n    arr[left], arr[right] = arr[right], arr[left]\n    left += 1; right -= 1" },
               { title: "2. Sliding Window", content: "Subarray problems.", code: "# Max Sum Subarray of size K\n# Maintain window sum" }
          ],
          resources: [{ name: "Arrays (NeetCode)", link: "https://www.youtube.com/watch?v=4n3or49HYzA", reason: "Pattern based." }],
          questions: {
               normal: [{ q: "Find max element.", hint: "Linear scan" }, { q: "Find average.", hint: "Sum / n" }, { q: "Check if array is sorted.", hint: "Compare neighbors" }, { q: "Remove element in place.", hint: "Two pointers" }, { q: "Find duplicate.", hint: "Set or sort" }],
               medium: [{ q: "Two Sum II (Sorted).", hint: "Two pointers" }, { q: "Container With Most Water.", hint: "Two pointers" }, { q: "Max Consecutive Ones.", hint: "Sliding window" }, { q: "Minimum Size Subarray Sum.", hint: "Sliding window" }, { q: "Product of Array Except Self.", hint: "Prefix/Suffix" }],
               hard: [{ q: "Trapping Rain Water.", hint: "Left/Right Max" }, { q: "Sliding Window Maximum.", hint: "Deque" }, { q: "First Missing Positive.", hint: "Index marking" }, { q: "Merge Sorted Arrays (In-place).", hint: "Fill from end" }, { q: "Spiral Matrix.", hint: "Boundaries" }]
          },
          assignment: { title: "Two Sum", reqs: ["Find indices that sum to target."], output: "[0, 1]" },
          tips: "Two Pointers turns O(n^2) into O(n)."
     },
     {
          id: 28,
          phase: "Phase 3: DS & Algo",
          title: "Strings & Hashing",
          goal: "Text processing and fast lookups.",
          topics: ["String Manipulation", "Anagrams", "Palindrome", "Hash Maps (Frequency)", "Sliding Window on Strings"],
          detailed_plan: [
               { title: "1. String Algorithms", content: "Pattern matching.", code: "# Anagram Check\nreturn sorted(s1) == sorted(s2)\n# OR Frequency Counter" },
               { title: "2. Hashing", content: "O(1) Lookups.", code: "from collections import Counter\nfreq = Counter('hello') # {'l': 2, ...}" }
          ],
          resources: [{ name: "Strings (NeetCode)", link: "https://www.youtube.com/watch?v=84PwrHTPh9E", reason: "Good problems." }],
          questions: {
               normal: [{ q: "Reverse string.", hint: "Slicing" }, { q: "Check palindrome.", hint: "Two pointers" }, { q: "Count vowels.", hint: "Set lookup" }, { q: "Is Anagram?", hint: "Counter" }, { q: "Remove duplicates.", hint: "Set" }],
               medium: [{ q: "Group Anagrams.", hint: "Sorted string key" }, { q: "Longest Substring Without Repeating.", hint: "Sliding Window + Set" }, { q: "Longest Palindrome.", hint: "Center expand" }, { q: "Valid Parentheses.", hint: "Stack" }, { q: "Encode and Decode Strings.", hint: "Length prefix" }],
               hard: [{ q: "Minimum Window Substring.", hint: "Sliding Window Hard" }, { q: "Find All Anagrams in String.", hint: "Window match" }, { q: "Palindrome Pairs.", hint: "Trie + Map" }, { q: "Substring with Concatenation of All Words.", hint: "Complex sliding" }, { q: "Word Ladder.", hint: "BFS" }]
          },
          assignment: { title: "Anagram Grouper", reqs: ["Group list of words by anagrams."], output: "[['eat', 'tea'], ['tan']]" },
          tips: "For string problems, sorting or hashing is often the first step."
     },
     {
          id: 29,
          phase: "Phase 3: DS & Algo",
          title: "Matrices & 2D Arrays",
          goal: "Grid based problem solving.",
          topics: ["Traversal Patterns", "Island Problems (DFS/BFS)", "Rotate Matrix", "Set Matrix Zeroes", "Search in 2D"],
          detailed_plan: [
               { title: "1. Traversal", content: "Rows and Columns.", code: "# Transpose\nfor i in range(n):\n    for j in range(i, n):\n        mat[i][j], mat[j][i] = mat[j][i], mat[i][j]" },
               { title: "2. DFS in Grid", content: "Island problems.", code: "def dfs(grid, r, c):\n    if out_of_bounds or water: return\n    grid[r][c] = '0' # Visited\n    dfs(r+1, c)..." }
          ],
          resources: [{ name: "Matrices (NeetCode)", link: "https://www.youtube.com/watch?v=4I9UrbhcdZc", reason: "Visual DFS." }],
          questions: {
               normal: [{ q: "Print matrix diagonally.", hint: "Sum of indices" }, { q: "Rotate Image 90 deg.", hint: "Transpose + Reverse" }, { q: "Set Matrix Zeroes.", hint: "Marker row/col" }, { q: "Search in sorted matrix.", hint: "Start from corner" }, { q: "Row with max 1s.", hint: "Binary search" }],
               medium: [{ q: "Number of Islands.", hint: "DFS/BFS" }, { q: "Max Area of Island.", hint: "Count size" }, { q: "Surrounded Regions.", hint: "Border DFS" }, { q: "Pacific Atlantic Water Flow.", hint: "DFS from ocean" }, { q: "Word Search.", hint: "DFS + Backtrack" }],
               hard: [{ q: "Sudoku Solver.", hint: "Backtracking" }, { q: "N-Queens.", hint: "Backtracking" }, { q: "Shortest Path in Binary Matrix.", hint: "BFS" }, { q: "Snake and Ladders.", hint: "BFS" }, { q: "Best Meeting Point.", hint: "Median math" }]
          },
          assignment: { title: "Island Counter", reqs: ["Count islands in grid."], output: "3" },
          tips: "DFS is natural for grids (up, down, left, right)."
     },
     {
          id: 30,
          phase: "Phase 3: DS & Algo",
          title: "Linked List",
          goal: "Node based linear structures.",
          topics: ["Singly Linked List", "Dummy Node Technique", "Fast & Slow Pointers", "Reversal", "Merge Lists"],
          detailed_plan: [
               { title: "1. Node Structure", content: "Data + Next pointer.", code: "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next" },
               { title: "2. Fast/Slow Pointers", content: "Cycle detection, Middle finding.", code: "slow, fast = head, head\nwhile fast and fast.next:\n    slow = slow.next\n    fast = fast.next.next" }
          ],
          resources: [{ name: "LL (NeetCode)", link: "https://www.youtube.com/watch?v=Hj_rA0dhl2I", reason: "Clear diagrams." }],
          questions: {
               normal: [{ q: "Reverse Linked List.", hint: "Iterative pointers" }, { q: "Find Middle.", hint: "Fast/Slow" }, { q: "Detect Cycle.", hint: "Fast/Slow collision" }, { q: "Delete Node.", hint: "Copy next val" }, { q: "Merge Two Sorted Lists.", hint: "Dummy node" }],
               medium: [{ q: "Remove Nth Node from End.", hint: "Gap of n" }, { q: "Reorder List.", hint: "Mid + Reverse + Merge" }, { q: "Copy List with Random Pointer.", hint: "Map/Interweave" }, { q: "Add Two Numbers.", hint: "Math carry" }, { q: "Odd Even Linked List.", hint: "Separate lists" }],
               hard: [{ q: "Reverse Nodes in K Group.", hint: "Reverse logic" }, { q: "Merge K Sorted Lists.", hint: "Heap/Divide Conquer" }, { q: "LRU Cache.", hint: "Dict + DLL" }, { q: "Sort List.", hint: "Merge sort" }, { q: "Rotate List.", hint: "Circle" }]
          },
          assignment: { title: "Reverse LL", reqs: ["Reverse singly linked list."], output: "5->4->3->None" },
          tips: "Use a Dummy Node to simplify edge cases (like head deletion)."
     },
     {
          id: 31,
          phase: "Phase 3: DS & Algo",
          title: "Stacks & Queues",
          goal: "LIFO and FIFO structures.",
          topics: ["Stack Implementation", "Queue Implementation", "Monotonic Stack", "Circular Queue", "Deque"],
          detailed_plan: [
               { title: "1. Stack Patterns", content: "Next Greater Element, Valid Parentheses.", code: "stack = []\nfor char in s:\n    if char == '(': stack.append(char)\n    elif stack: stack.pop()" },
               { title: "2. Monotonic Stack", content: "Maintaining sorted order in stack.", code: "# Next Greater\nfor n in nums:\n    while stack and stack[-1] < n:\n        res[stack.pop()] = n\n    stack.append(n)" }
          ],
          resources: [{ name: "Stacks (Abdul Bari)", link: "https://www.youtube.com/watch?v=B31LgI4Y4DQ", reason: "Theory + Practice." }],
          questions: {
               normal: [{ q: "Valid Parentheses.", hint: "Stack" }, { q: "Next Greater Element I.", hint: "Monotonic Stack" }, { q: "Min Stack.", hint: "Aux stack" }, { q: "Implement Queue using Stacks.", hint: "Two stacks" }, { q: "Backspace String Compare.", hint: "Build string stack" }],
               medium: [{ q: "Daily Temperatures.", hint: "Monotonic Stack" }, { q: "Largest Rectangle in Histogram.", hint: "Stack" }, { q: "Evaluate Reverse Polish Notation.", hint: "Stack calc" }, { q: "Sliding Window Maximum.", hint: "Deque" }, { q: "Car Fleet.", hint: "Stack logic" }],
               hard: [{ q: "Trapping Rain Water.", hint: "Stack" }, { q: "Basic Calculator.", hint: "Stack signs" }, { q: "Remove K Digits.", hint: "Monotonic Stack" }, { q: "Decode String.", hint: "Stack counts" }, { q: "Asteroid Collision.", hint: "Stack direction" }]
          },
          assignment: { title: "Valid Parens", reqs: ["Check {}()[] string."], output: "True" },
          tips: "Think of Stack for 'Undo' or 'History' features."
     },
     {
          id: 32,
          phase: "Phase 3: DS & Algo",
          title: "Trees (Binary Tree)",
          goal: "Hierarchical data structure.",
          topics: ["Tree Terminology", "Recursive Traversals", "Level Order (BFS)", "Maximum Depth", "Path Sum"],
          detailed_plan: [
               { title: "1. DFS Traversals", content: "Inorder, Preorder, Postorder.", code: "def inorder(root):\n    if not root: return\n    inorder(root.left)\n    print(root.val)\n    inorder(root.right)" },
               { title: "2. BFS Traversal", content: "Level by level.", code: "from collections import deque\nq = deque([root])\nwhile q:\n    node = q.popleft()\n    if node.left: q.append(node.left)" }
          ],
          resources: [{ name: "Trees (Codebasics)", link: "https://www.youtube.com/watch?v=H5JubkIy_p8", reason: "Visuals." }],
          questions: {
               normal: [{ q: "Preorder traversal.", hint: "Root-Left-Right" }, { q: "Postorder traversal.", hint: "Left-Right-Root" }, { q: "Max Depth.", hint: "Recursion max" }, { q: "Invert Binary Tree.", hint: "Swap children" }, { q: "Count nodes.", hint: "Sum of children" }],
               medium: [{ q: "Level Order Traversal.", hint: "BFS" }, { q: "Symmetric Tree.", hint: "Compare left/right" }, { q: "Path Sum.", hint: "DFS subtract" }, { q: "Diameter of Tree.", hint: "Height + Edge" }, { q: "Lowest Common Ancestor.", hint: "DFS path" }],
               hard: [{ q: "Serialize and Deserialize.", hint: "String convert" }, { q: "Construct from Preorder + Inorder.", hint: "Index map" }, { q: "Path Sum III.", hint: "Backtrack prefix sum" }, { q: "Flatten Binary Tree to Linked List.", hint: "Pointer manipulation" }, { q: "Balance a BST.", hint: "Inorder + build" }]
          },
          assignment: { title: "Tree Traversal", reqs: ["Print Inorder, Preorder, Postorder."], output: "1 2 3..." },
          tips: "Most Tree problems are solved using DFS (Recursion) or BFS (Queue)."
     },
     {
          id: 33,
          phase: "Phase 3: DS & Algo",
          title: "Heaps & Priority Queue",
          goal: "Accessing min/max efficiently.",
          topics: ["Min Heap vs Max Heap", "Heapify", "Python heapq", "Kth Largest/Smallest", "Median of Stream"],
          detailed_plan: [
               { title: "1. Heap Operations", content: "Insert O(log n), Extract Min O(log n).", code: "import heapq\nheap = []\nheapq.heappush(heap, 10)\nheapq.heappush(heap, 1)\nprint(heapq.heappop(heap)) # 1" },
               { title: "2. Kth Largest", content: "Keep size K.", code: "heap = []\nfor n in nums:\n    heapq.heappush(heap, n)\n    if len(heap) > k: heapq.heappop(heap)\nreturn heap[0]" }
          ],
          resources: [{ name: "Heaps (Tech Dose)", link: "https://www.youtube.com/watch?v=t0Cq6tVNRBA", reason: "Interview focused." }],
          questions: {
               normal: [{ q: "Find Kth Largest.", hint: "Min heap size k" }, { q: "Find Kth Smallest.", hint: "Max heap (invert nums)" }, { q: "Heap Sort logic.", hint: "Push all Pop all" }, { q: "Check if array is heap.", hint: "Parent vs child" }, { q: "Top K Frequent.", hint: "Counter + Heap" }],
               medium: [{ q: "K Closest Points to Origin.", hint: "Dist key in heap" }, { q: "Merge K Sorted Lists.", hint: "Push heads to heap" }, { q: "Task Scheduler.", hint: "Max heap + idle" }, { q: "Rotten Oranges (BFS Heap?).", hint: "Actually BFS queue" }, { q: "Reorganize String.", hint: "Most freq first" }],
               hard: [{ q: "Median of Data Stream.", hint: "Two Heaps" }, { q: "Sliding Window Median.", hint: "Two Heaps Delayed" }, { q: "IPO.", hint: "Max Heap Cap" }, { q: "Find K Pairs with Largest Sums.", hint: "Heap optimization" }, { q: "Kth Smallest in Sorted Matrix.", hint: "Heap push start" }]
          },
          assignment: { title: "Top K Elements", reqs: ["Return top 3 frequent numbers."], output: "[1, 2, 3]" },
          tips: "Use Heaps when you need the 'Best' or 'Worst' element repeatedly."
     },
     {
          id: 34,
          phase: "Phase 3: DS & Algo",
          title: "Graphs (BFS & DFS)",
          goal: "Network traversal.",
          topics: ["Adjacency List vs Matrix", "BFS (Shortest Path Unweighted)", "DFS (Path Finding)", "Connected Components", "Cycle Detection"],
          detailed_plan: [
               { title: "1. Graph Representation", content: "Neighbors list.", code: "graph = {\n    'A': ['B', 'C'],\n    'B': ['A', 'D']\n}" },
               { title: "2. BFS Template", content: "Shortest path.", code: "q = deque([start])\nvisited = set()\nwhile q:\n    node = q.popleft()\n    for neighbor in graph[node]:\n        if neighbor not in visited: q.append(neighbor)" }
          ],
          resources: [{ name: "Graphs (Abdul Bari)", link: "https://www.youtube.com/watch?v=pcKY4hjDrx0", reason: "Academic clarity." }],
          questions: {
               normal: [{ q: "BFS Traversal.", hint: "Queue" }, { q: "DFS Traversal.", hint: "Stack/Recursion" }, { q: "Number of Islands (Grid).", hint: "DFS Mark visited" }, { q: "Find if path exists.", hint: "BFS/DFS" }, { q: "Count connected components.", hint: "DFS count" }],
               medium: [{ q: "Shortest Path in Binary Matrix.", hint: "BFS" }, { q: "Rotting Oranges.", hint: "BFS time" }, { q: "Clone Graph.", hint: "Map + DFS" }, { q: "Pacific Atlantic Water Flow.", hint: "DFS from ocean" }, { q: "Course Schedule (Cycle Detection).", hint: "Topo Sort/DFS" }],
               hard: [{ q: "Word Ladder.", hint: "BFS neighbors" }, { q: "Alien Dictionary.", hint: "Topo Sort" }, { q: "Cheapest Flights Within K Stops.", hint: "Bellman Ford/DFS" }, { q: "Reconstruct Itinerary.", hint: "Euler Path" }, { q: "Min Cost to Connect All Points (MST).", hint: "Prim/Kruskal" }]
          },
          assignment: { title: "Island Finder", reqs: ["Count islands in grid."], output: "Count" },
          tips: "BFS = Shortest Path (Unweighted). DFS = Exhaustive Search."
     },
     {
          id: 35,
          phase: "Phase 3: DS & Algo",
          title: "Trie (Prefix Tree)",
          goal: "Efficient string search.",
          topics: ["Trie Node Structure", "Insert/Search/StartsWith", "Word Dictionary", "Autocomplete", "XOR Trie"],
          detailed_plan: [
               { title: "1. Trie Implementation", content: "Nested nodes.", code: "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.end = False\n\nclass Trie:\n    def insert(self, word):\n        node = self.root\n        for char in word:\n            if char not in node.children:\n                node.children[char] = TrieNode()\n            node = node.children[char]\n        node.end = True" }
          ],
          resources: [{ name: "Trie (Tech Dose)", link: "https://www.youtube.com/watch?v=YP1bVW1sPQE", reason: "Clear implementation." }],
          questions: {
               normal: [{ q: "Implement Trie (Insert, Search).", hint: "Node traversal" }, { q: "StartsWith prefix check.", hint: "Traverse don't need end" }, { q: "Count words with prefix.", hint: "Counter" }, { q: "Longest Common Prefix.", hint: "Trie path" }, { q: "Index of word.", hint: "Store index" }],
               medium: [{ q: "Word Search II.", hint: "Trie + Board DFS" }, { q: "Design Add and Search Words (Regex).", hint: "DFS for dot" }, { q: "Replace Words.", hint: "Find prefix replace" }, { q: "Search Suggestions System.", hint: "Sort + Trie/Binary Search" }, { q: "Camelcase Matching.", hint: "Pointer logic" }],
               hard: [{ q: "Maximum XOR of Two Numbers in an Array.", hint: "Bit Trie" }, { q: "Concatenated Words.", hint: "Trie + DP" }, { q: "Palindrome Pairs.", hint: "Trie + Reverse logic" }, { q: "Stream of Characters.", hint: "Reversed Trie" }, { q: "Word Squares.", hint: "Trie + Backtrack" }]
          },
          assignment: { title: "AutoComplete", reqs: ["Suggest words for prefix."], output: "['app', 'apple']" },
          tips: "Trie is O(L) for search where L is length of word."
     },
     {
          id: 36,
          phase: "Phase 3: DS & Algo",
          title: "Dynamic Programming Intro",
          goal: "Solving subproblems once.",
          topics: ["Recursion + Memoization", "Tabulation", "State Definition", "Transition", "Base Cases"],
          detailed_plan: [
               { title: "1. Fibonacci Memo", content: "Top-down approach.", code: "memo = {}\ndef fib(n):\n    if n in memo: return memo[n]\n    if n <= 1: return n\n    memo[n] = fib(n-1) + fib(n-2)\n    return memo[n]" },
               { title: "2. Tabulation", content: "Bottom-up approach.", code: "dp = [0] * (n+1)\ndp[1] = 1\nfor i in range(2, n+1):\n    dp[i] = dp[i-1] + dp[i-2]" }
          ],
          resources: [{ name: "DP (Aditya Verma)", link: "https://www.youtube.com/watch?v=nqowUJzG-iM", reason: "Hindi basics." }],
          questions: {
               normal: [{ q: "Fibonacci Number.", hint: "Recursion + Memo" }, { q: "Climbing Stairs.", hint: "DP[i] = DP[i-1] + DP[i-2]" }, { q: "Frog Jump (Min Energy).", hint: "Min of two options" }, { q: "House Robber.", hint: "Max(prev, curr+prev_prev)" }, { q: "N-th Tribonacci.", hint: "Fib variant" }],
               medium: [{ q: "Unique Paths.", hint: "Grid DP" }, { q: "Coin Change (Min Coins).", hint: "Min logic" }, { q: "Minimum Path Sum.", hint: "Grid min path" }, { q: "Decode Ways.", hint: "String check" }, { q: "Jump Game.", hint: "Reachability" }],
               hard: [{ q: "Longest Common Subsequence.", hint: "2D DP" }, { q: "Edit Distance.", hint: "3 operations" }, { q: "Longest Palindromic Subsequence.", hint: "Reverse LCS" }, { q: "Coin Change 2 (Ways).", hint: "Unbounded knapsack" }, { q: "Target Sum.", hint: "Subset sum diff" }]
          },
          assignment: { title: "Climbing Stairs", reqs: ["Find ways to reach top."], output: "Ways: 5" },
          tips: "DP is just optimized Brute Force."
     },
     {
          id: 37,
          phase: "Phase 3: DS & Algo",
          title: "DP Patterns (Knapsack/LCS)",
          goal: "Standard DP problems.",
          topics: ["0/1 Knapsack", "Unbounded Knapsack", "LCS Variants", "LIS (Longest Increasing)", "Subset Sum"],
          detailed_plan: [
               { title: "1. 0/1 Knapsack", content: "Include or Exclude item.", code: "# dp[i][w] = max(val[i-1] + dp[i-1][w-wt[i-1]], dp[i-1][w])" },
               { title: "2. LCS", content: "String matching.", code: "if s1[i] == s2[j]: dp[i][j] = 1 + dp[i-1][j-1]\nelse: dp[i][j] = max(dp[i-1][j], dp[i][j-1])" }
          ],
          resources: [{ name: "DP Series (Aditya Verma)", link: "https://www.youtube.com/playlist?list=PL_z_8CaSLPWekqhdCPmKohSxWqnlQVYjG", reason: "Playlist." }],
          questions: {
               normal: [{ q: "Subset Sum.", hint: "Knapsack var" }, { q: "Equal Sum Partition.", hint: "Total/2 subset" }, { q: "Count of Subsets with Sum X.", hint: "Count logic" }, { q: "Rod Cutting.", hint: "Unbounded Knapsack" }, { q: "LCS (Simple).", hint: "2D DP" }],
               medium: [{ q: "Longest Common Substring.", hint: "Continuous" }, { q: "Print LCS.", hint: "Backtrack" }, { q: "Shortest Common Supersequence.", hint: "LCS logic" }, { q: "Minimum Insertions to Palindrome.", hint: "LPS logic" }, { q: "Longest Increasing Subsequence.", hint: "DP or Binary Search" }],
               hard: [{ q: "Maximum Profit in Job Scheduling.", hint: "DP + Binary Search" }, { q: "Distinct Subsequences.", hint: "Count ways" }, { q: "Edit Distance.", hint: "Operations" }, { q: "Boolean Parenthesization.", hint: "Complex state" }, { q: "Palindrome Partitioning II.", hint: "Cuts DP" }]
          },
          assignment: { title: "Knapsack", reqs: ["Find max value for weight W."], output: "Max Profit: 100" },
          tips: "Identify the state (Variables changing at each step)."
     },
     {
          id: 38,
          phase: "Phase 3: DS & Algo",
          title: "Greedy Algorithms",
          goal: "Local optimal choices.",
          topics: ["Activity Selection", "Fractional Knapsack", "Gas Station", "Jump Game", "Candy"],
          detailed_plan: [
               { title: "1. Greedy Approach", content: "Sort + Iterate.", code: "# Activity Selection\npairs.sort(key=lambda x: x[1]) # Sort by end time\ncount = 1\nlast_end = pairs[0][1]" }
          ],
          resources: [{ name: "Greedy (Abdul Bari)", link: "https://www.youtube.com/watch?v=ARvQcqJ_-NY", reason: "Theory proof." }],
          questions: {
               normal: [{ q: "Assign Cookies.", hint: "Sort + Greedy" }, { q: "Maximum Units on Truck.", hint: "Sort ratio" }, { q: "Lemonade Change.", hint: "Count bills" }, { q: "N Meetings in One Room.", hint: "Sort end time" }, { q: "Minimum Platforms.", hint: "Sort arr/dep" }],
               medium: [{ q: "Jump Game.", hint: "Max reach" }, { q: "Jump Game II.", hint: "Steps count" }, { q: "Gas Station.", hint: "Total diff check" }, { q: "Candy.", hint: "Two passes" }, { q: "Task Scheduler.", hint: "Idle slots" }],
               hard: [{ q: "Split Array into Consecutive Subs.", hint: "Freq map" }, { q: "Reorganize String.", hint: "Most frequent" }, { q: "Course Schedule III.", hint: "Sort + MaxHeap" }, { q: "IPO.", hint: "Cap + MaxHeap" }, { q: "Cinema Seat Allocation.", hint: "Bitmask" }]
          },
          assignment: { title: "Activity Selection", reqs: ["Max meetings."], output: "Count: 3" },
          tips: "Greedy works when local optimum leads to global optimum."
     },
     {
          id: 39,
          phase: "Phase 3: DS & Algo",
          title: "Backtracking",
          goal: "Trying all possibilities (Recursion + Undo).",
          topics: ["N-Queens", "Sudoku Solver", "Subsets", "Permutations", "Combinations"],
          detailed_plan: [
               { title: "1. Template", content: "Do, Recurse, Undo.", code: "def backtrack(start, path):\n    result.append(path[:])\n    for i in range(start, len(nums)):\n        path.append(nums[i])\n        backtrack(i+1, path)\n        path.pop() # Undo" }
          ],
          resources: [{ name: "Backtracking (Striver)", link: "https://www.youtube.com/watch?v=orHcQHvwPoM", reason: "Recursion tree visualization." }],
          questions: {
               normal: [{ q: "Subsets.", hint: "Include/Exclude" }, { q: "Permutations.", hint: "Swap/Visited" }, { q: "Combinations.", hint: "Choose K" }, { q: "Letter Combinations of Phone.", hint: "DFS" }, { q: "All Paths from Source to Target.", hint: "DFS path" }],
               medium: [{ q: "Combination Sum.", hint: "Reuse elements" }, { q: "Combination Sum II.", hint: "Skip duplicates" }, { q: "Generate Parentheses.", hint: "Open/Close count" }, { q: "Word Search.", hint: "DFS + Visited" }, { q: "Partition Equal Subset.", hint: "Backtrack/Dp" }],
               hard: [{ q: "N-Queens.", hint: "Check validity" }, { q: "Sudoku Solver.", hint: "Check validity" }, { q: "Palindrome Partitioning.", hint: "Check + Recur" }, { q: "Word Break II.", hint: "Memo + Backtrack" }, { q: "Expression Add Operators.", hint: "Math eval" }]
          },
          assignment: { title: "Subsets", reqs: ["Return all subsets."], output: "[[], [1], [1,2]...]" },
          tips: "Backtracking is Brute Force with Pruning."
     },
     {
          id: 40,
          phase: "Phase 3: DS & Algo",
          title: "Bit Manipulation",
          goal: "Binary math operations.",
          topics: ["Bitwise Operators", "XOR Tricks", "Masks", "Counting Bits", "Power of Two"],
          detailed_plan: [
               { title: "1. Operations", content: "& | ^ ~ << >>", code: "x = 5 # 101\nprint(x << 1) # 1010 (10)\nprint(x & 1) # 1 (Odd)" },
               { title: "2. XOR Magic", content: "A ^ A = 0, A ^ 0 = A.", code: "# Find single number\nres = 0\nfor n in nums:\n    res ^= n" }
          ],
          resources: [{ name: "Bits (Codebasics)", link: "https://www.youtube.com/watch?v=5zhXm3_JuPs", reason: "Beginner friendly." }],
          questions: {
               normal: [{ q: "Check Odd/Even.", hint: "& 1" }, { q: "Find Single Number (Unique).", hint: "XOR" }, { q: "Count set bits.", hint: "Brian Kernighan" }, { q: "Check Power of Two.", hint: "n & (n-1) == 0" }, { q: "Get ith bit.", hint: "& (1 << i)" }],
               medium: [{ q: "Single Number II.", hint: "Bit count mod" }, { q: "Reverse Bits.", hint: "Shift logic" }, { q: "Range Bitwise AND.", hint: "Common prefix" }, { q: "Binary Watch.", hint: "Count bits" }, { q: "Divide Two Integers.", hint: "Bit shift" }],
               hard: [{ q: "Maximum XOR of Two Numbers.", hint: "Bit Trie" }, { q: "Counting Bits (DP).", hint: "DP + Bit" }, { q: "Single Number III.", hint: "Two groups XOR" }, { q: "Minimum Flips.", hint: "Compare bits" }, { q: "Gray Code.", hint: "i ^ (i >> 1)" }]
          },
          assignment: { title: "Unique No", reqs: ["Find missing number."], output: "3" },
          tips: "XOR is the most useful operator in problems."
     },
     {
          id: 41,
          phase: "Phase 3: DS & Algo",
          title: "Sorting Algorithms",
          goal: "Ordering data efficiently.",
          topics: ["Merge Sort", "Quick Sort", "Heap Sort", "Counting Sort", "Sort Stability"],
          detailed_plan: [
               { title: "1. Merge Sort", content: "Divide and Conquer O(N log N).", code: "def merge_sort(arr):\n    if len(arr) > 1:\n        mid = len(arr)//2\n        L = arr[:mid]\n        R = arr[mid:]\n        merge_sort(L)\n        merge_sort(R)\n        # Merge logic..." }
          ],
          resources: [{ name: "Sorting (MIT)", link: "https://www.youtube.com/watch?v=Kg4bq9AEndo", reason: "Deep dive." }],
          questions: {
               normal: [{ q: "Implement Merge Sort.", hint: "Recursive split" }, { q: "Sort Colors (0,1,2).", hint: "Dutch Flag" }, { q: "Merge Sorted Arrays.", hint: "Two pointers" }, { q: "Largest Number.", hint: "Custom sort" }, { q: "Sort by Parity.", hint: "Two pointers" }],
               medium: [{ q: "Sort List (Linked List).", hint: "Merge sort" }, { q: "Kth Largest Element.", hint: "Quick Select" }, { q: "Maximum Gap.", hint: "Bucket sort" }, { q: "H-Index.", hint: "Sort logic" }, { q: "Wiggle Sort.", hint: "Median logic" }],
               hard: [{ q: "Reverse Pairs.", hint: "Merge sort count" }, { q: "Count of Smaller Numbers After Self.", hint: "Merge sort idx" }, { q: "External Sort.", hint: "Disk merge" }, { q: "Insertion Sort List.", hint: "LL logic" }, { q: "Cyclic Sort (Missing Numbers).", hint: "Index placement" }]
          },
          assignment: { title: "Merge Sort", reqs: ["Sort array."], output: "[1, 2, 3...]" },
          tips: "Python's sort is TimSort (Hybrid). Know Merge/Quick for interviews."
     },
     {
          id: 42,
          phase: "Phase 3: DS & Algo",
          title: "Binary Search",
          goal: "Efficient search O(log N).",
          topics: ["Classic Binary Search", "Lower/Upper Bound", "Search in Rotated Array", "Peak Element", "Binary Search on Answer"],
          detailed_plan: [
               { title: "1. Template", content: "Low, High, Mid.", code: "while low <= high:\n    mid = (low + high) // 2\n    if arr[mid] == target: return mid\n    elif arr[mid] < target: low = mid + 1\n    else: high = mid - 1" }
          ],
          resources: [{ name: "Binary Search (Aditya Verma)", link: "https://www.youtube.com/watch?v=QNGL_t_o4JQ", reason: "Concept clearing." }],
          questions: {
               normal: [{ q: "Classic Binary Search.", hint: "Mid compare" }, { q: "Floor/Ceil in sorted array.", hint: "Store candidate" }, { q: "First and Last Position.", hint: "Lower/Upper bound" }, { q: "Peak Index in Mountain Array.", hint: "Slope check" }, { q: "Search Insert Position.", hint: "Low pointer" }],
               medium: [{ q: "Search in Rotated Sorted Array.", hint: "Identify sorted half" }, { q: "Find Minimum in Rotated Array.", hint: "Compare with high" }, { q: "Single Element in Sorted Array.", hint: "Pair index logic" }, { q: "Median of Two Sorted Arrays.", hint: "Partition logic" }, { q: "Capacity To Ship Packages.", hint: "Binary search on ans" }],
               hard: [{ q: "Aggressive Cows.", hint: "Binary search on min distance" }, { q: "Allocate Books.", hint: "Binary search on max pages" }, { q: "Split Array Largest Sum.", hint: "Binary search" }, { q: "Koko Eating Bananas.", hint: "Speed search" }, { q: "Find K Closest Elements.", hint: "Binary search start" }]
          },
          assignment: { title: "Rotated Search", reqs: ["Search target in rotated arr."], output: "Index" },
          tips: "Binary Search works on Monotonic functions (Increasing/Decreasing)."
     },
     {
          id: 43,
          phase: "Phase 3: DS & Algo",
          title: "Math & Geometry",
          goal: "Interview math problems.",
          topics: ["GCD/LCM", "Prime Numbers (Sieve)", "Modular Arithmetic", "Random Points", "Convex Hull (Intro)"],
          detailed_plan: [
               { title: "1. Number Theory", content: "GCD, Primes.", code: "import math\nprint(math.gcd(10, 5))\n\n# Sieve of Eratosthenes\nis_prime = [True] * (n+1)" }
          ],
          resources: [{ name: "Math (LeetCode Patterns)", link: "https://www.youtube.com/watch?v=I4V0ayMxinY", reason: "Common problems." }],
          questions: {
               normal: [{ q: "Count Primes.", hint: "Sieve" }, { q: "GCD of two numbers.", hint: "Euclidean" }, { q: "Happy Number.", hint: "Loop detection" }, { q: "Factorial Trailing Zeroes.", hint: "Count 5s" }, { q: "Excel Sheet Column Title.", hint: "Base 26" }],
               medium: [{ q: "Pow(x, n).", hint: "Binary Exponentiation" }, { q: "Multiply Strings.", hint: "Manual math" }, { q: "Detect Squares.", hint: "Map of points" }, { q: "Max Points on a Line.", hint: "Slope map" }, { q: "Random Point in Circle.", hint: "Polar coords" }],
               hard: [{ q: "Consecutive Numbers Sum.", hint: "Math formula" }, { q: "Integer to English Words.", hint: "Recursion chunk" }, { q: "Reaching Points.", hint: "Reverse math" }, { q: "Cracking the Safe.", hint: "De Bruijn sequence" }, { q: "Transform to Chessboard.", hint: "Pattern math" }]
          },
          assignment: { title: "Prime Counter", reqs: ["Count primes <= N."], output: "Count" },
          tips: "Don't forget integer overflow (though Python handles big ints)."
     },
     {
          id: 44,
          phase: "Phase 3: DS & Algo",
          title: "Design & Intuition",
          goal: "Designing data structures.",
          topics: ["LRU Cache", "Min Stack", "Insert Delete GetRandom", "Design Twitter", "Rate Limiter"],
          detailed_plan: [
               { title: "1. LRU Cache", content: "Dict + Doubly Linked List.", code: "class Node: ...\nclass LRUCache:\n    def __init__(self, capacity):\n        self.cap = capacity\n        self.map = {}\n        self.head, self.tail = Node(0,0), Node(0,0)\n        self.head.next = self.tail\n        self.tail.prev = self.head" }
          ],
          resources: [{ name: "Design (NeetCode)", link: "https://www.youtube.com/watch?v=7ABFKPK2hD4", reason: "Explanation." }],
          questions: {
               normal: [{ q: "Min Stack.", hint: "Aux stack" }, { q: "Implement Stack using Queues.", hint: "Two queues" }, { q: "Implement Queue using Stacks.", hint: "Two stacks" }, { q: "Design HashSet.", hint: "Array/Bucket" }, { q: "Design HashMap.", hint: "Array/Bucket" }],
               medium: [{ q: "LRU Cache.", hint: "DLL + Map" }, { q: "Insert Delete GetRandom O(1).", hint: "List + Map index" }, { q: "Design Underground System.", hint: "Nested maps" }, { q: "Design Tic-Tac-Toe.", hint: "Row/Col count arrays" }, { q: "Flatten Nested List Iterator.", hint: "Stack" }],
               hard: [{ q: "Design Twitter.", hint: "Heap + Map" }, { q: "All O`one Data Structure.", hint: "DLL + Map" }, { q: "Design Search Autocomplete.", hint: "Trie + Heap" }, { q: "LFU Cache.", hint: "Freq map + DLL" }, { q: "RandomizedCollection.", hint: "List + Set map" }]
          },
          assignment: { title: "Min Stack", reqs: ["O(1) min retrieval."], output: "Stack ops" },
          tips: "Focus on Time Complexity constraints."
     },
     {
          id: 45,
          phase: "Phase 3: DS & Algo",
          title: "DS/Algo Final Drill",
          goal: "Speed practice.",
          topics: ["Blind 75 List", "Random Problems", "Time Management", "Code Cleanliness", "Edge Cases"],
          detailed_plan: [
               { title: "1. Strategy", content: "Pick 5 random problems daily.", code: "# Focus on weak areas.\n# Arrays, Strings, DP, Graphs." }
          ],
          resources: [{ name: "NeetCode.io", link: "https://neetcode.io/", reason: "Best practice tool." }],
          questions: {
               normal: [{ q: "Two Sum.", hint: "Map" }, { q: "Valid Parentheses.", hint: "Stack" }, { q: "Merge Two Lists.", hint: "Pointers" }, { q: "Best Time to Buy Stock.", hint: "Min price" }, { q: "Climbing Stairs.", hint: "DP" }],
               medium: [{ q: "Maximum Subarray.", hint: "Kadane" }, { q: "Longest Substring.", hint: "Window" }, { q: "Number of Islands.", hint: "DFS" }, { q: "Coin Change.", hint: "DP" }, { q: "Validate BST.", hint: "Range" }],
               hard: [{ q: "Median of Two Sorted Arrays.", hint: "Binary Search" }, { q: "Trapping Rain Water.", hint: "Pointers" }, { q: "Merge K Lists.", hint: "Heap" }, { q: "Word Ladder.", hint: "BFS" }, { q: "Serialize/Deserialize Tree.", hint: "DFS" }]
          },
          assignment: { title: "Blind 75 - 5 Qs", reqs: ["Solve 5 Blind 75 problems."], output: "Completed" },
          tips: "Consistency is key. Solve daily."
     },

     // --- PHASE 4: PROJECTS & APPLICATIONS (Days 46-55) ---
     {
          id: 46,
          phase: "Phase 4: Projects",
          title: "Project 1: CLI Tool (To-Do App)",
          goal: "Command Line Interface application banana using Argparse.",
          topics: ["argparse Module", "File I/O (JSON)", "CRUD Logic in CLI", "User Experience", "Error Handling"],
          detailed_plan: [
               { title: "1. Argparse Setup", content: "Arguments handle karna.", code: "import argparse\nparser = argparse.ArgumentParser(description='To-Do App')\nparser.add_argument('--add', help='Add task')\nargs = parser.parse_args()" },
               { title: "2. Logic Implementation", content: "Add, Delete, View tasks in JSON file.", code: "import json\ndef save_task(task):\n    with open('todo.json', 'w') as f:\n        json.dump(task, f)" }
          ],
          resources: [{ name: "CLI in Python", link: "https://www.youtube.com/watch?v=mXL5MPDy3oE", reason: "Tech With Tim" }],
          questions: {
               normal: [{ q: "Create argument parser.", hint: "argparse.ArgumentParser()" }, { q: "Add argument 'add'.", hint: "add_argument" }, { q: "Parse arguments.", hint: "parse_args()" }, { q: "Write list to JSON.", hint: "json.dump" }, { q: "Read JSON file.", hint: "json.load" }],
               medium: [{ q: "Handle 'delete' argument.", hint: "Filter list logic" }, { q: "Handle file not found error.", hint: "try/except" }, { q: "Format output in table.", hint: "String formatting" }, { q: "Add due date feature.", hint: "Dictionary structure" }, { q: "Sort tasks by date.", hint: "sort key" }],
               hard: [{ q: "Create pip installable package.", hint: "setup.py" }, { q: "Add color to terminal output.", hint: "colorama module" }, { q: "Database support (SQLite).", hint: "sqlite3" }, { q: "Interactive mode (Menu).", hint: "input() loop" }, { q: "Log changes.", hint: "logging" }]
          },
          assignment: { title: "CLI To-Do", reqs: ["Add, List, Delete tasks via terminal."], output: "Task added successfully." },
          tips: "CLI tools are the first step towards automation and backend dev."
     },
     {
          id: 47,
          phase: "Phase 4: Projects",
          title: "Project 2: Web Scraper",
          goal: "Data extraction from websites using BeautifulSoup.",
          topics: ["requests Module", "BeautifulSoup Parsing", "HTML Structure", "Handling Pagination", "Ethics (robots.txt)"],
          detailed_plan: [
               { title: "1. Request & Parse", content: "Get HTML and parse.", code: "import requests\nfrom bs4 import BeautifulSoup\nres = requests.get(url)\nsoup = BeautifulSoup(res.text, 'html.parser')\nprint(soup.find('h1').text)" },
               { title: "2. Data Extraction", content: "Extract specific classes/ids.", code: "prices = soup.find_all('span', class_='price')\nfor p in prices: print(p.text)" }
          ],
          resources: [{ name: "Web Scraping", link: "https://www.youtube.com/watch?v=XXQN9DBm2Ok", reason: "Keith Galli" }],
          questions: {
               normal: [{ q: "Get HTML content.", hint: "requests.get()" }, { q: "Parse HTML.", hint: "BeautifulSoup" }, { q: "Find element by ID.", hint: "find(id='...')" }, { q: "Find all links.", hint: "find_all('a')" }, { q: "Extract text.", hint: ".text" }],
               medium: [{ q: "Handle HTTP errors.", hint: "res.status_code" }, { q: "Save data to CSV.", hint: "csv module" }, { q: "Scrape multiple pages.", hint: "Loop url pattern" }, { q: "Deal with User-Agent headers.", hint: "headers param" }, { q: "Clean dirty text.", hint: "strip()" }],
               hard: [{ q: "Scrape JavaScript rendered sites (Selenium).", hint: "webdriver" }, { q: "Bypass Captcha.", hint: "Slow down / Services" }, { q: "Proxy rotation.", hint: "proxies dict" }, { q: "Login to website.", hint: "Session/post" }, { q: "Avoid IP ban.", hint: "Random sleep" }]
          },
          assignment: { title: "Job Scraper", reqs: ["Scrape job titles from a site.", "Save to CSV."], output: "jobs.csv" },
          tips: "Always respect robots.txt and do not overload the server."
     },
     {
          id: 48,
          phase: "Phase 4: Projects",
          title: "Project 3: Automation Script",
          goal: "Automating repetitive tasks (Files/Email).",
          topics: ["os & shutil Modules", "File Organization", "smtplib (Email)", "schedule Module", "watchdog"],
          detailed_plan: [
               { title: "1. File Manager", content: "Organize files by extension.", code: "import os, shutil\nfor f in os.listdir('.'):\n    if f.endswith('.jpg'):\n        shutil.move(f, 'Images/')" },
               { title: "2. Email Sender", content: "Send emails automatically.", code: "import smtplib\nserver = smtplib.SMTP('smtp.gmail.com', 587)\nserver.starttls()\nserver.login(user, pwd)\nserver.sendmail(from, to, msg)" }
          ],
          resources: [{ name: "Automation", link: "https://www.youtube.com/watch?v=sob9HtPpADY", reason: "Al Sweigart style" }],
          questions: {
               normal: [{ q: "List files in directory.", hint: "os.listdir()" }, { q: "Create folder.", hint: "os.mkdir()" }, { q: "Move file.", hint: "shutil.move()" }, { q: "Rename file.", hint: "os.rename()" }, { q: "Delete file.", hint: "os.remove()" }],
               medium: [{ q: "Organize downloads folder.", hint: "Check extn" }, { q: "Send email alert.", hint: "smtplib" }, { q: "Schedule script daily.", hint: "schedule" }, { q: "Monitor folder for changes.", hint: "watchdog" }, { q: "Read Excel file.", hint: "openpyxl" }],
               hard: [{ q: "System monitoring bot.", hint: "psutil" }, { q: "WhatsApp automation.", hint: "pywhatkit/selenium" }, { q: "PDF Merger.", hint: "PyPDF2" }, { q: "Image Watermarking.", hint: "Pillow" }, { q: "Auto Apply Bot.", hint: "Selenium complex" }]
          },
          assignment: { title: "Cleaner Bot", reqs: ["Organize folder by file type."], output: "Files moved." },
          tips: "Automation saves hours of manual work."
     },
     {
          id: 49,
          phase: "Phase 4: Projects",
          title: "Project 4: Flask REST API",
          goal: "Building Backend APIs.",
          topics: ["Flask Setup", "Routing", "HTTP Methods (GET, POST)", "JSON Response", "Postman Testing"],
          detailed_plan: [
               { title: "1. Basic Server", content: "Hello World API.", code: "from flask import Flask, jsonify\napp = Flask(__name__)\n\n@app.route('/')\ndef home():\n    return jsonify({'message': 'Hello'})\n\nif __name__ == '__main__': app.run(debug=True)" },
               { title: "2. CRUD Operations", content: "Create, Read, Update, Delete.", code: "books = []\n\n@app.route('/books', methods=['POST'])\ndef add_book():\n    data = request.get_json()\n    books.append(data)\n    return jsonify(data)" }
          ],
          resources: [{ name: "Flask", link: "https://www.youtube.com/watch?v=Z1RJmh_OqeA", reason: "Tech With Tim" }],
          questions: {
               normal: [{ q: "Run Flask app.", hint: "app.run()" }, { q: "Define route.", hint: "@app.route('...')" }, { q: "Return JSON.", hint: "jsonify()" }, { q: "Debug mode.", hint: "debug=True" }, { q: "Get query param.", hint: "request.args" }],
               medium: [{ q: "Handle POST request.", hint: "methods=['POST']" }, { q: "Get JSON body.", hint: "request.get_json()" }, { q: "Dynamic route.", hint: "<int:id>" }, { q: "Error handling 404.", hint: "abort(404)" }, { q: "Return status code.", hint: "return ..., 201" }],
               hard: [{ q: "Connect Database (SQLAlchemy).", hint: "db.Model" }, { q: "User Authentication (JWT).", hint: "Flask-JWT" }, { q: "Deploy on Render/Heroku.", hint: "Cloud deploy" }, { q: "CORS handling.", hint: "flask-cors" }, { q: "REST Best Practices.", hint: "Resource naming" }]
          },
          assignment: { title: "Books API", reqs: ["GET all, POST new book."], output: "JSON list of books." },
          tips: "APIs are the backbone of Web and Mobile Apps."
     },
     {
          id: 50,
          phase: "Phase 4: Projects",
          title: "Project 5: Data Analysis",
          goal: "Analyzing real-world datasets.",
          topics: ["Pandas DataFrames", "Data Cleaning", "Filtering/Sorting", "Matplotlib Visualization", "Insights Extraction"],
          detailed_plan: [
               { title: "1. Load & Clean", content: "Read CSV and handle missing data.", code: "import pandas as pd\ndf = pd.read_csv('data.csv')\ndf.dropna(inplace=True)" },
               { title: "2. Visualization", content: "Plotting trends.", code: "import matplotlib.pyplot as plt\ndf['Age'].hist()\nplt.show()" }
          ],
          resources: [{ name: "Pandas", link: "https://www.youtube.com/watch?v=vmEHCJofslg", reason: "Keith Galli" }],
          questions: {
               normal: [{ q: "Read CSV.", hint: "read_csv()" }, { q: "Show first 5 rows.", hint: "head()" }, { q: "Check column types.", hint: "dtypes" }, { q: "Filter rows (Age > 30).", hint: "df[df['Age'] > 30]" }, { q: "Calculate mean.", hint: "mean()" }],
               medium: [{ q: "Group by category.", hint: "groupby()" }, { q: "Merge two dataframes.", hint: "merge()" }, { q: "Plot bar chart.", hint: "df.plot(kind='bar')" }, { q: "Export to Excel.", hint: "to_excel()" }, { q: "Pivot table.", hint: "pivot_table()" }],
               hard: [{ q: "Time series analysis.", hint: "to_datetime" }, { q: "Correlation matrix.", hint: "df.corr()" }, { q: "Advanced plotting (Seaborn).", hint: "seaborn" }, { q: "Streamlit Dashboard.", hint: "streamlit" }, { q: "Handle large data (Chunking).", hint: "chunksize" }]
          },
          assignment: { title: "Sales Analysis", reqs: ["Analyze sales data.", "Plot top products."], output: "Graphs" },
          tips: "Data Analysis is the first step towards Data Science."
     },
     {
          id: 51,
          phase: "Phase 4: Projects",
          title: "Project 6: GUI App (Tkinter)",
          goal: "Desktop application development.",
          topics: ["Tkinter Widgets", "Geometry Management", "Event Handling", "MessageBox", "Connecting Logic"],
          detailed_plan: [
               { title: "1. Window Setup", content: "Basic GUI window.", code: "import tkinter as tk\nroot = tk.Tk()\nroot.title('My App')\nroot.geometry('400x400')\nlabel = tk.Label(root, text='Hello')\nlabel.pack()\nroot.mainloop()" },
               { title: "2. Button Events", content: "Click actions.", code: "def click():\n    print('Clicked')\nbtn = tk.Button(root, text='Click', command=click)\nbtn.pack()" }
          ],
          resources: [{ name: "Tkinter", link: "https://www.youtube.com/watch?v=YXPyB4XeYLA", reason: "Codebasics" }],
          questions: {
               normal: [{ q: "Create main window.", hint: "tk.Tk()" }, { q: "Add Label.", hint: "Label()" }, { q: "Add Button.", hint: "Button()" }, { q: "Pack widget.", hint: ".pack()" }, { q: "Run loop.", hint: "mainloop()" }],
               medium: [{ q: "Get text from Entry.", hint: "entry.get()" }, { q: "Show message box.", hint: "messagebox" }, { q: "Grid layout.", hint: ".grid()" }, { q: "Change label text.", hint: "config(text=)" }, { q: "Create calculator UI.", hint: "Grid buttons" }],
               hard: [{ q: "Notepad clone.", hint: "Text widget + Menu" }, { q: "Weather App GUI.", hint: "API + Tkinter" }, { q: "Database connectivity.", hint: "SQLite" }, { q: "Styles/Templates.", hint: "ttk" }, { q: "Convert to .exe.", hint: "PyInstaller" }]
          },
          assignment: { title: "Calc UI", reqs: ["Simple calculator UI."], output: "Desktop Window" },
          tips: "GUI makes your Python scripts usable by non-tech people."
     },
     {
          id: 52,
          phase: "Phase 4: Projects",
          title: "Project 7: Game Dev (Pygame)",
          goal: "Building basic games.",
          topics: ["Pygame Init", "Game Loop", "Events (Quit/Key)", "Drawing Shapes", "Collision Logic"],
          detailed_plan: [
               { title: "1. Game Loop", content: "Heart of game.", code: "import pygame\npygame.init()\nscreen = pygame.display.set_mode((800, 600))\nrunning = True\nwhile running:\n    for event in pygame.event.get():\n        if event.type == pygame.QUIT: running = False\n    screen.fill((0,0,0))\n    pygame.display.update()" }
          ],
          resources: [{ name: "Pygame", link: "https://www.youtube.com/watch?v=jO6qQDNa2UY", reason: "Tech With Tim" }],
          questions: {
               normal: [{ q: "Init pygame.", hint: "pygame.init()" }, { q: "Create screen.", hint: "set_mode()" }, { q: "Handle quit event.", hint: "pygame.QUIT" }, { q: "Update display.", hint: "display.update()" }, { q: "Draw rectangle.", hint: "draw.rect()" }],
               medium: [{ q: "Move player on key press.", hint: "KEYDOWN" }, { q: "Add background image.", hint: "image.load" }, { q: "Check collision.", hint: "colliderect()" }, { q: "Display score.", hint: "font.render" }, { q: "Add sound.", hint: "mixer" }],
               hard: [{ q: "Snake Game complete.", hint: "Logic + Draw" }, { q: "Pong Game.", hint: "2 player" }, { q: "Enemy AI (Follow).", hint: "Coordinate logic" }, { q: "Sprite class usage.", hint: "pygame.Sprite" }, { q: "Physics (Gravity/Jump).", hint: "Velocity" }]
          },
          assignment: { title: "Snake", reqs: ["Basic snake game."], output: "Game Over screen" },
          tips: "Game dev teaches you logic, math, and real-time systems."
     },
     {
          id: 53,
          phase: "Phase 4: Projects",
          title: "Project 8: Excel Automation",
          goal: "Mastering Spreadsheet operations.",
          topics: ["openpyxl Library", "Reading Cells", "Writing Data", "Styling Cells", "Formulas"],
          detailed_plan: [
               { title: "1. Excel Ops", content: "Automate reports.", code: "import openpyxl\nwb = openpyxl.load_workbook('data.xlsx')\nsheet = wb.active\ncell = sheet['A1']\nprint(cell.value)" }
          ],
          resources: [{ name: "Excel Auto", link: "https://www.youtube.com/watch?v=7nq9ngZL_sM", reason: "Automation" }],
          questions: {
               normal: [{ q: "Load workbook.", hint: "load_workbook()" }, { q: "Access active sheet.", hint: "wb.active" }, { q: "Read cell A1.", hint: "sheet['A1']" }, { q: "Write value to cell.", hint: "cell.value = 'X'" }, { q: "Save workbook.", hint: "wb.save()" }],
               medium: [{ q: "Iterate rows.", hint: "iter_rows()" }, { q: "Create new sheet.", hint: "create_sheet()" }, { q: "Apply font style.", hint: "Font()" }, { q: "Insert chart.", hint: "Reference + Chart" }, { q: "Merge cells.", hint: "merge_cells()" }],
               hard: [{ q: "Generate Invoice PDF.", hint: "Excel + FPDF" }, { q: "Email Excel file.", hint: "smtplib" }, { q: "Pivot table automation.", hint: "Complex logic" }, { q: "Protection/Security.", hint: "sheet.protection" }, { q: "Read multiple files.", hint: "Loop dir" }]
          },
          assignment: { title: "Report Gen", reqs: ["Read data, Write summary."], output: "report.xlsx" },
          tips: "Excel is used everywhere. Automating it is a superpower."
     },
     {
          id: 54,
          phase: "Phase 4: Projects",
          title: "System Design Basics",
          goal: "How scalable systems are built.",
          topics: ["Client-Server Model", "HTTP/HTTPS", "Databases (SQL vs NoSQL)", "Caching (Redis)", "Scalability (Horizontal/Vertical)"],
          detailed_plan: [
               { title: "1. Architecture", content: "Big picture.", code: "# Concepts:\n# Monolith vs Microservices\n# Load Balancers\n# API Gateway" }
          ],
          resources: [{ name: "System Design", link: "https://www.youtube.com/watch?v=ZgdU0xPLAzM", reason: "Gaurav Sen" }],
          questions: {
               normal: [{ q: "What is an API?", hint: "Interface" }, { q: "SQL vs NoSQL examples.", hint: "MySQL vs MongoDB" }, { q: "What is a server?", hint: "Computer serving requests" }, { q: "What is Caching?", hint: "Fast memory" }, { q: "What is Load Balancer?", hint: "Traffic distribution" }],
               medium: [{ q: "Vertical vs Horizontal Scaling.", hint: "Upgrade vs Add machines" }, { q: "CAP Theorem.", hint: "Tradeoff" }, { q: "Indexing in DB.", hint: "Speed up reads" }, { q: "Rate Limiting.", hint: "Security" }, { q: "REST vs GraphQL.", hint: "Data fetching" }],
               hard: [{ q: "Design URL Shortener.", hint: "Hashing + Key Gen" }, { q: "Design Chat App.", hint: "WebSockets" }, { q: "Design Instagram.", hint: "Storage + Feed" }, { q: "Database Sharding.", hint: "Partitioning" }, { q: "Message Queues.", hint: "Async processing" }]
          },
          assignment: { title: "Design URL Shortener", reqs: ["Draw diagram."], output: "Architecture explained" },
          tips: "System Design is asked for Senior roles, but knowing basics helps everyone."
     },
     {
          id: 55,
          phase: "Phase 4: Projects",
          title: "Portfolio Building (GitHub)",
          goal: "Making your profile job-ready.",
          topics: ["README Writing", "Project Pinning", "LinkedIn Optimization", "Resume Projects Section", "Open Source Contribution"],
          detailed_plan: [
               { title: "1. GitHub Profile", content: "Your new resume.", code: "# README Template\n# Project Title\n# Description\n# Installation\n# Usage\n# Screenshots" }
          ],
          resources: [{ name: "GitHub Portfolio", link: "https://www.youtube.com/watch?v=AC_uzMor4-A", reason: "Tina Huang" }],
          questions: {
               normal: [{ q: "Pin 6 repositories.", hint: "Profile settings" }, { q: "Add profile README.", hint: "Create repo with your name" }, { q: "Add topics to repo.", hint: "Tags" }, { q: "Write clear project title.", hint: "Descriptive" }, { q: "Add license.", hint: "MIT/Apache" }],
               medium: [{ q: "Make repo public.", hint: "Settings" }, { q: "Write 'How to Run' section.", hint: "Instructions" }, { q: "Add Demo GIF.", hint: "Visuals" }, { q: "Link to Live Demo.", hint: "Render/Heroku link" }, { q: "Clean up old code.", hint: "Professionalism" }],
               hard: [{ q: "Contribute to Open Source.", hint: "Fork + PR" }, { q: "Create personal website.", hint: "HTML/Flask" }, { q: "Write a blog post.", hint: "Medium/Dev.to" }, { q: "Create video walkthrough.", hint: "Loom/YouTube" }, { q: "Get recommendations.", hint: "LinkedIn" }]
          },
          assignment: { title: "Perfect Profile", reqs: ["Update 3 project READMEs."], output: "Professional Look" },
          tips: "Your GitHub shows HOW you code, not just what you know."
     },

     // --- PHASE 5: FINAL REVISION & CAREER PREP (Days 56-60) ---
     {
          id: 56,
          phase: "Phase 5: Revision",
          title: "Python Core Rapid Fire",
          goal: "Brushing up all concepts quickly.",
          topics: ["Syntax Nuances", "OOP Quick Review", "Memory Management", "Common Pitfalls", "Built-in Functions"],
          detailed_plan: [
               { title: "1. Quick Revision", content: "Flashcards style.", code: "# List vs Tuple vs Set\n# Deep vs Shallow Copy\n# *args vs **kwargs\n# Decorator Logic" }
          ],
          resources: [{ name: "Cheatsheet", link: "https://www.youtube.com/watch?v=mWR0L2MnT1U", reason: "Quick overview" }],
          questions: {
               normal: [{ q: "Reverse a list.", hint: "[::-1]" }, { q: "Remove duplicates.", hint: "set()" }, { q: "Difference is/isntance.", hint: "Identity vs Type" }, { q: "Check file exists.", hint: "os.path.exists" }, { q: "Get current time.", hint: "datetime.now()" }],
               medium: [{ q: "Explain GIL.", hint: "Thread limit" }, { q: "How to make class immutable.", hint: "Slots/Override setattr" }, { q: "List comprehension vs map.", hint: "Readability/Speed" }, { q: "Shallow vs Deep copy.", hint: "copy module" }, { q: "Difference __init__ vs __new__.", hint: "Creation vs Init" }],
               hard: [{ q: "Memory leak causes.", hint: "Global refs" }, { q: "Optimization techniques.", hint: "Builtins, Generators" }, { q: "Multi-processing shared state.", hint: "Value/Array" }, { q: "Context Managers custom.", hint: "__enter__/exit" }, { q: "Metaclasses use case.", hint: "ORM/Validation" }]
          },
          assignment: { title: "Quiz App", reqs: ["Quick 10 question quiz."], output: "Score 10/10" },
          tips: "Don't cram. Understand concepts."
     },
     {
          id: 57,
          phase: "Phase 5: Revision",
          title: "DS & Algo Rapid Fire",
          goal: "Solving standard problems quickly.",
          topics: ["Blind 75 List", "Code Speed", "Edge Cases", "Naming Conventions", "Dry Run"],
          detailed_plan: [
               { title: "1. Mock Drill", content: "Solve 5 problems in 1 hour.", code: "# Focus on:\n# Arrays, HashMap, DFS, BFS, DP" }
          ],
          resources: [{ name: "NeetCode.io", link: "https://neetcode.io/", reason: "Best roadmap" }],
          questions: {
               normal: [{ q: "Two Sum.", hint: "Map" }, { q: "Valid Anagram.", hint: "Sort/Count" }, { q: "Max Subarray.", hint: "Kadane" }, { q: "Merge Two Lists.", hint: "Iterative" }, { q: "Invert Tree.", hint: "Swap recursion" }],
               medium: [{ q: "Product Except Self.", hint: "Prefix/Suffix" }, { q: "Validate BST.", hint: "Range" }, { q: "Number of Islands.", hint: "DFS/BFS" }, { q: "Coin Change.", hint: "DP" }, { q: "Lowest Common Ancestor.", hint: "DFS" }],
               hard: [{ q: "Median of Two Sorted Arrays.", hint: "Binary Search" }, { q: "Trapping Rain Water.", hint: "Two Pointers" }, { q: "Word Ladder.", hint: "BFS" }, { q: "Serialize/Deserialize.", hint: "DFS" }, { q: "Merge K Lists.", hint: "Heap" }]
          },
          assignment: { title: "3 Mediums", reqs: ["Solve 3 LeetCode Mediums."], output: "Done" },
          tips: "Speed comes with practice."
     },
     {
          id: 58,
          phase: "Phase 5: Revision",
          title: "Mock Interview: Behavioral",
          goal: "Soft skills and communication.",
          topics: ["STAR Method", "Project Explanation", "Teamwork Stories", "Weakness/Strength", "Why This Company?"],
          detailed_plan: [
               { title: "1. STAR Method", content: "Situation, Task, Action, Result.", code: "# Question: Tell me about a challenge.\n# S: We had a deadline.\n# T: I had to refactor code.\n# A: I used OOP patterns...\n# R: Performance improved by 20%." }
          ],
          resources: [{ name: "Behavioral", link: "https://www.youtube.com/watch?v=OT9mLGGhPTU", reason: "Expert talk" }],
          questions: {
               normal: [{ q: "Tell me about yourself.", hint: "Current -> Past -> Future" }, { q: "Why Python?", hint: "Versatile, community" }, { q: "Biggest strength.", hint: "Problem solving" }, { q: "Where do you see yourself in 5 years?", hint: "Growth" }, { q: "Why this company?", hint: "Values match" }],
               medium: [{ q: "Conflict with teammate.", hint: "Resolution story" }, { q: "Failed project story.", hint: "Learning" }, { q: "Leadership example.", hint: "Initiative" }, { q: "Handling pressure.", hint: "Prioritization" }, { q: "Favorite project.", hint: "Deep dive" }],
               hard: [{ q: "Salary negotiation.", hint: "Market research" }, { q: "Explaining complex tech to non-tech.", hint: "Simplification" }, { q: "Gap in resume.", hint: "Honest learning" }, { q: "Why are you leaving current job?", hint: "Growth seeking" }, { q: "Multiple offers decision.", hint: "Values" }]
          },
          assignment: { title: "STAR Stories", reqs: ["Write 3 STAR stories."], output: "Prepared" },
          tips: "Be honest. Interviewers are humans too."
     },
     {
          id: 59,
          phase: "Phase 5: Revision",
          title: "Mock Coding Interview",
          goal: "Live coding simulation.",
          topics: ["Thinking Out Loud", "Asking Questions", "Edge Cases", "Testing Code", "Time Management"],
          detailed_plan: [
               { title: "1. Simulation", content: "Real interview feel.", code: "# Step 1: Understand Question\n# Step 2: Clarify Inputs/Outputs\n# Step 3: Discuss Brute Force\n# Step 4: Optimize\n# Step 5: Write Code\n# Step 6: Dry Run/Test" }
          ],
          resources: [{ name: "Mock Interview", link: "https://www.youtube.com/watch?v=Ya-LIfQ5lVg", reason: "Kevin Naughton Jr" }],
          questions: {
               normal: [{ q: "Solve problem (Easy).", hint: "Focus on clarity" }, { q: "Explain approach first.", hint: "Don't jump to code" }, { q: "Name variables clearly.", hint: "Clean code" }, { q: "Handle empty input.", hint: "Edge case" }, { q: "Write clean code.", hint: "Indentation" }],
               medium: [{ q: "Solve problem (Medium).", hint: "Algorithm needed" }, { q: "Optimize from O(N^2) to O(N).", hint: "Hashing" }, { q: "Test your own code.", hint: "Sample inputs" }, { q: "Fix bug found.", hint: "Debugging" }, { q: "Explain Time/Space complexity.", hint: "Analysis" }],
               hard: [{ q: "Solve problem (Hard).", hint: "Complex logic" }, { q: "Follow up: What if large input?", hint: "Scalability" }, { q: "Follow up: Multithreaded?", hint: "Concurrency" }, { q: "Design a system.", hint: "Architecture" }, { q: "Critique your own solution.", hint: "Improvement" }]
          },
          assignment: { title: "Live Mock", reqs: ["1 Hour timer, 2 problems."], output: "Pass/Fail Analysis" },
          tips: "Communication is as important as the code."
     },
     {
          id: 60,
          phase: "Phase 5: Revision",
          title: "Graduation Day & Future Path",
          goal: "Planning the career ahead.",
          topics: ["Next Steps (Web/ML/Data)", "Community Building", "Lifelong Learning", "Freelancing", "Consistency"],
          detailed_plan: [
               { title: "1. Future Paths", content: "Where to go from here?", code: "# Path A: Web Dev (Django/FastAPI)\n# Path B: Data Science (NumPy/Pandas)\n# Path C: Automation/RPA\n# Path D: Machine Learning" }
          ],
          resources: [{ name: "What Next?", link: "https://www.youtube.com/watch?v=rQ1Q2MxS2_M", reason: "Roadmap" }],
          questions: {
               normal: [{ q: "Choose your domain.", hint: "Interest" }, { q: "Join a community.", hint: "Discord/Reddit" }, { q: "Follow tech blogs.", hint: "Medium/Dev.to" }, { q: "Practice daily.", hint: "Habit" }, { q: "Teach others.", hint: "Learn by teaching" }],
               medium: [{ q: "Learn SQL basics.", hint: "Database" }, { q: "Learn Git advanced.", hint: "Collaboration" }, { q: "Read 'Clean Code' book.", hint: "Quality" }, { q: "Contribute to OSS.", hint: "Real world code" }, { q: "Build a brand.", hint: "LinkedIn" }],
               hard: [{ q: "Start freelancing.", hint: "Upwork/Fiverr" }, { q: "Build a SaaS product.", hint: "Startup" }, { q: "Get AWS/Azure cert.", hint: "Cloud" }, { q: "Mentor juniors.", hint: "Leadership" }, { q: "Never stop learning.", hint: "Growth mindset" }]
          },
          assignment: { title: "The End", reqs: ["Celebrate your journey!"], output: "Python Master 2026" },
          tips: "The most successful developers are those who never stop learning. Good luck!"
     }
];


// 2. INTERVIEW BANK DATA (100+ Questions)
const interviewBank = [
     // --- CORE PYTHON (Basics & Syntax) ---
     { id: 101, category: "Core Python", q: "What is Python?", hint: "General purpose, high-level language.", ans: "Python is a high-level, interpreted, general-purpose programming language. It emphasizes code readability with its use of significant indentation." },
     { id: 102, category: "Core Python", q: "What is a dynamically typed language?", hint: "Type checking at runtime.", ans: "A language where variable types are determined at runtime rather than compile time. You don't need to declare the type of a variable (e.g., `x = 5` works without declaring `int x`)." },
     { id: 103, category: "Core Python", q: "What is an Interpreted language?", hint: "Line by line execution.", ans: "A language where instructions are executed directly without compiling them into machine code beforehand. Python executes code line by line using an interpreter." },
     { id: 104, category: "Core Python", q: "What is PEP 8 and why is it important?", hint: "Style guide.", ans: "PEP 8 is a document that provides guidelines and best practices on how to write Python code. It improves code readability and consistency across the community." },
     { id: 105, category: "Core Python", q: "What is the purpose of the `pass` statement?", hint: "Used as a placeholder.", ans: "The `pass` statement is a null operation. It is used as a placeholder when a statement is syntactically required but you don't want to execute any code." },
     { id: 106, category: "Core Python", q: "What is Scope in Python?", hint: "Visibility of variables.", ans: "A scope is a block of code where an object in Python remains relevant. Examples include Local scope (inside a function), Enclosing scope, Global scope, and Built-in scope." },
     { id: 107, category: "Core Python", q: "What is Scope Resolution in Python?", hint: "LEGB rule.", ans: "Scope resolution determines the order in which variables are searched. The order is Local (L), Enclosing (E), Global (G), and Built-in (B)." },
     { id: 108, category: "Core Python", q: "What is a Namespace in Python?", hint: "A mapping from names to objects.", ans: "A namespace is a system that ensures all names in a program are unique and can be used without conflict. Examples: Local, Global, Built-in namespaces." },
     { id: 109, category: "Core Python", q: "What is the difference between .py and .pyc files?", hint: "Source vs Bytecode.", ans: "`.py` files contain human-readable source code.\n`.pyc` files contain compiled bytecode generated by Python to improve startup speed." },
     { id: 110, category: "Core Python", q: "How Python is interpreted?", hint: "Source -> Bytecode -> PVM.", ans: "Python source code is first compiled into bytecode (.pyc), which is then executed by the Python Virtual Machine (PVM). This makes it an interpreted language." },
     { id: 111, category: "Core Python", q: "What is the purpose of `__name__ == '__main__'`?", hint: "Entry point control.", ans: "This block allows a script to be imported as a module OR run as a standalone script. Code inside this block runs only when the script is executed directly." },
     { id: 112, category: "Core Python", q: "Define PIP.", hint: "Package installer.", ans: "PIP stands for 'Pip Installs Packages'. It is the standard package manager for Python used to install and manage software packages from PyPI." },
     { id: 113, category: "Core Python", q: "What is a Virtual Environment?", hint: "An isolated environment for Python projects.", ans: "A virtual environment is a tool that helps keep dependencies required by different projects separate by creating isolated python virtual environments for them." },
     { id: 114, category: "Core Python", q: "What are the common built-in data types in Python?", hint: "Numeric, Sequence, Mapping, Set, Boolean.", ans: "Common types include: \n1. Numeric: int, float, complex.\n2. Sequence: list, tuple, range, str.\n3. Mapping: dict.\n4. Set: set, frozenset.\n5. Boolean: bool." },

     // --- CORE PYTHON (Operators & Variables) ---
     { id: 115, category: "Core Python", q: "What is the difference between 'is' and '=='?", hint: "One compares identity, the other compares value.", ans: "'is' checks if two variables refer to the same object in memory (Identity).\n'==' checks if the values of two variables are equal (Equality)." },
     { id: 116, category: "Core Python", q: "Explain Mutable vs Immutable objects in Python with examples.", hint: "Object whose state can be modified vs Object that cannot.", ans: "Mutable: List, Dict, Set. You can change their content without changing their identity.\nImmutable: int, float, str, tuple. Operations on them create new objects." },
     { id: 117, category: "Core Python", q: "What are global, protected and private attributes in Python?", hint: "Access modifiers.", ans: "Global: Variables defined at module level.\nProtected: Prefixed with single underscore `_var` (convention for internal use).\nPrivate: Prefixed with double underscore `__var` (name mangling enforced)." },
     { id: 118, category: "Core Python", q: "How are arguments passed by value or by reference in Python?", hint: "Call by Object Reference.", ans: "Python uses 'Call by Object Reference'. Immutable objects (like int) are passed by value (effectively). Mutable objects (like list) are passed by reference." },
     { id: 119, category: "Core Python", q: "What is the difference between break, continue and pass?", hint: "Loop control and placeholders.", ans: "`break`: Terminates the loop entirely.\n`continue`: Skips the current iteration and moves to the next.\n`pass`: A null statement used as a placeholder." },

     // --- CORE PYTHON (Strings & Collections) ---
     { id: 120, category: "Core Python", q: "What is the difference between List and Tuple?", hint: "Think about mutability and hashable properties.", ans: "Lists are mutable (can be changed), whereas Tuples are immutable (cannot be changed after creation). Tuples can be used as dictionary keys because they are hashable, but lists cannot." },
     { id: 121, category: "Core Python", q: "What is the difference between Python Arrays and lists?", hint: "Data types and import.", ans: "Lists are built-in, can store different data types, and are dynamic.\nArrays (from `array` module) can only store elements of the same numeric type and are more memory efficient for numbers." },
     { id: 122, category: "Core Python", q: "What is slicing?", hint: "Extracting parts of sequences like lists, tuples, strings.", ans: "Slicing is used to extract a portion of a sequence. Syntax: `sequence[start:stop:step]`." },
     { id: 123, category: "Core Python", q: "How to reverse a string in Python?", hint: "Slicing is the fastest way.", ans: "`string[::-1]` or using `reversed()` function: `''.join(reversed(string))`." },
     { id: 124, category: "Core Python", q: "Explain split() and join() functions in Python?", hint: "String manipulation.", ans: "`split(sep)` splits a string into a list based on a separator.\n`join(iterable)` joins elements of a list into a string with a specified separator." },
     { id: 125, category: "Core Python", q: "Can you easily check if all characters in the given string are alphanumeric?", hint: "String method.", ans: "Yes, use the `isalnum()` method. It returns `True` if all characters are letters or numbers, `False` otherwise." },
     { id: 126, category: "Core Python", q: "Difference between `remove()`, `pop()`, and `del` for lists.", hint: "Value removal vs Index removal vs Keyword deletion.", ans: "`remove()` removes the first matching value.\n`pop()` removes an element at a specific index (or last) and returns it.\n`del` is a keyword that deletes an element or a slice." },
     { id: 127, category: "Core Python", q: "What is a Set?", hint: "Unordered collection of unique elements.", ans: "A collection data type that is unordered, mutable, and contains no duplicate elements." },
     { id: 128, category: "Core Python", q: "How to check if a list has duplicates?", hint: "Convert to Set and compare length.", ans: "return len(my_list) != len(set(my_list))" },

     // --- CORE PYTHON (Functions & Lambdas) ---
     { id: 129, category: "Core Python", q: "What is the difference between `range()` and `xrange()`?", hint: "Python 2 vs Python 3 distinction.", ans: "In Python 2, `range()` returned a list (memory heavy), `xrange()` returned an iterator.\nIn Python 3, `xrange()` is removed, and `range()` behaves like the old `xrange()` (returns an iterator)." },
     { id: 130, category: "Core Python", q: "What are generators?", hint: "Functions that yield items one by one using `yield`.", ans: "Generators are functions that return an iterator. They generate values on the fly using `yield` instead of storing them all in memory, making them memory efficient." },
     { id: 131, category: "Core Python", q: "What is `yield` vs `return`?", hint: "Pauses vs Exits.", ans: "`return` sends a value back to the caller and terminates the function.\n`yield` sends a value back but pauses the function state, allowing it to resume later." },
     { id: 132, category: "Core Python", q: "Explain the difference between Iterator and Iterable.", hint: "Iterable has `__iter__`, Iterator has `__next__`.", ans: "An Iterable is an object capable of returning its members one at a time (like lists).\nAn Iterator is an object representing a stream of data; it returns the next element when `next()` is called." },
     { id: 133, category: "Core Python", q: "What is the difference between `iter()` and `next()`?", hint: "Getting iterator vs getting next value.", ans: "`iter(object)` returns an iterator object.\n`next(iterator)` returns the next value from the iterator." },
     { id: 134, category: "Core Python", q: "Explain *args and **kwargs.", hint: "Used in function definitions to accept variable arguments.", ans: "*args allows a function to accept any number of positional arguments (tuple).\n**kwargs allows a function to accept any number of keyword arguments (dictionary)." },
     { id: 135, category: "Core Python", q: "How does Python handle function arguments?", hint: "Positional, Keyword, Default, Variable-length.", ans: "Python supports positional arguments, keyword arguments, default arguments, and variable-length arguments (*args, **kwargs)." },
     { id: 136, category: "Core Python", q: "What is the `lambda` keyword used for?", hint: "Anonymous functions.", ans: "Lambda is used to create small anonymous functions without a name. `lambda x: x + 1`." },
     { id: 137, category: "Core Python", q: "Explain the `map()` function.", hint: "Applies a function to all items in an iterable.", ans: "`map(func, iterable)` applies the function `func` to every item in `iterable` and returns a map object (iterator)." },
     { id: 138, category: "Core Python", q: "Explain the `filter()` function.", hint: "Filters elements based on a condition.", ans: "`filter(func, iterable)` constructs an iterator from elements of `iterable` for which `func` returns True." },
     { id: 139, category: "Core Python", q: "Explain List Comprehension with an example.", hint: "Concise way to create lists using [].", ans: "List comprehension provides a concise way to create lists.\nExample: `[x**2 for x in range(10)]` generates a list of squares." },
     { id: 140, category: "Core Python", q: "What are Dict and List comprehensions?", hint: "Concise creation.", ans: "List Comprehension: `[x for x in iterable]` creates a list concisely.\nDict Comprehension: `{k:v for k,v in iterable}` creates a dictionary concisely." },
     { id: 141, category: "Core Python", q: "What is a Closure?", hint: "Function inside a function remembering state.", ans: "A function object that remembers values in enclosing scopes even if they are not present in memory." },
     { id: 142, category: "Core Python", q: "What are decorators in Python?", hint: "Functions that modify the behavior of other functions. Use @syntax.", ans: "Decorators are functions that take another function as an argument and extend its behavior without explicitly modifying it. They are often used for logging, timing, or authentication checks." },
     { id: 143, category: "Core Python", q: "What is a docstring?", hint: "First statement in a function/class for documentation.", ans: "A docstring is a string literal that occurs as the first statement in a module, function, class, or method definition. Used for documentation." },

     // --- CORE PYTHON (Memory & Internals) ---
     { id: 144, category: "Core Python", q: "How is memory managed in Python?", hint: "Think Reference Counting and Garbage Collection.", ans: "Python uses reference counting and a garbage collector. When an object's reference count drops to zero, the memory is freed. The GC also handles circular references." },
     { id: 145, category: "Core Python", q: "What is the Global Interpreter Lock (GIL)?", hint: "A mutex that allows only one thread to hold the control of the Python interpreter.", ans: "The GIL is a mutex that protects access to Python objects, preventing multiple threads from executing Python bytecodes at once. This makes multi-threading in Python less effective for CPU-bound tasks." },
     { id: 146, category: "Core Python", q: "How do you copy an object in Python?", hint: "Assignment vs copy module.", ans: "Simple assignment (`y = x`) creates a reference. To copy, use `copy.copy()` for shallow copy or `copy.deepcopy()` for deep copy." },
     { id: 147, category: "Core Python", q: "What is the difference between `deepcopy` and `shallow copy`?", hint: "Nested objects copying.", ans: "Shallow Copy: Creates a new object but inserts references into it to the objects found in the original.\nDeep Copy: Creates a new object and recursively copies all objects found in the original." },
     { id: 148, category: "Core Python", q: "What are pickling and unpickling?", hint: "Serializing and de-serializing Python objects.", ans: "Pickling is the process of converting a Python object into a byte stream. Unpickling is the reverse operation. Use the `pickle` module." },

     // --- CORE PYTHON (OOP Basics) ---
     { id: 149, category: "Core Python", q: "What is the `__init__` method?", hint: "Constructor.", ans: "`__init__` is a reserved method in Python classes. It is the constructor method called automatically when a new object (instance) is created." },
     { id: 150, category: "Core Python", q: "What is `self` in Python classes?", hint: "Reference to the current instance.", ans: "`self` represents the instance of the class. It is used to access variables and methods belonging to the class." },
     { id: 151, category: "Core Python", q: "What is the difference between Class Variable and Instance Variable?", hint: "Shared vs Unique.", ans: "Class variables are shared by all instances of the class.\nInstance variables are unique to each instance (defined in `__init__` using `self`)." },
     { id: 152, category: "Core Python", q: "How do you create a singleton class in Python?", hint: "Override `__new__` or use a module.", ans: "You can override `__new__` method to ensure only one instance is ever created, or simply use a Python module as a singleton naturally." },

     // --- CORE PYTHON (Exception & File Handling) ---
     { id: 153, category: "Core Python", q: "How do you handle exceptions?", hint: "try, except, finally blocks.", ans: "Using `try` block to wrap code that might raise an error. `except` block handles the error. `finally` block executes code regardless of error." },
     { id: 154, category: "Core Python", q: "What is the `with` statement used for?", hint: "Resource management, usually files.", ans: "The `with` statement is used for resource management. It ensures that resources like files or network connections are properly cleaned up (closed) after use, even if exceptions occur." },
     { id: 155, category: "Core Python", q: "What are context managers?", hint: "`with` statement support.", ans: "Objects that define `__enter__` and `__exit__` methods. Used for resource management (files, locks)." },
     { id: 156, category: "Core Python", q: "Explain how to delete a file in Python?", hint: "OS module.", ans: "Use `os.remove(file_path)` to delete a file permanently. Always check if the file exists before deleting to avoid errors." },
     { id: 157, category: "Core Python", q: "What is the use of help() and dir() functions?", hint: "Introspection.", ans: "`help(object)`: Shows documentation and help related to the object.\n`dir(object)`: Returns a list of valid attributes and methods for the object." },
     { id: 158, category: "Core Python", q: "What are some of the most commonly used built-in modules in Python?", hint: "os, sys, math, datetime.", ans: "Common modules include: `os` (OS interaction), `sys` (system specific), `math` (math functions), `datetime` (date handling), `random` (random numbers), `json` (JSON parsing)." },
     { id: 159, category: "Core Python", q: "How can you generate random numbers?", hint: "random module.", ans: "Use the `random` module. `random.random()` generates floats between 0 and 1. `random.randint(a, b)` generates integers between a and b." },
     { id: 160, category: "Core Python", q: "What is JSON and how does Python handle it?", hint: "JavaScript Object Notation, text format.", ans: "JSON is a text format for data exchange. Python uses the `json` module to parse (`json.load()`) and serialize (`json.dump()`) data." },

     // --- DATA STRUCTURES (General) ---
     { id: 201, category: "Data Structures", q: "What is Big O Notation?", hint: "Upper bound of complexity.", ans: "A mathematical notation that describes the limiting behavior of a function when the argument tends towards a particular value or infinity. Used to classify algorithms by their run time." },
     { id: 202, category: "Data Structures", q: "Time complexity of accessing an element in a list by index.", hint: "O(?).", ans: "O(1) - Constant time. Arrays have contiguous memory." },
     { id: 203, category: "Data Structures", q: "Time complexity of inserting an element at the beginning of a list.", hint: "Requires shifting all other elements.", ans: "O(n) - Linear time. All subsequent elements must be shifted." },
     { id: 204, category: "Data Structures", q: "Why are dictionaries faster for lookup than lists?", hint: "Underlying technology.", ans: "Dictionaries are implemented as Hash Tables. They provide O(1) average time complexity for lookups, whereas lists take O(n) for searching." },
     { id: 205, category: "Data Structures", q: "What is a collision in a hash table? How is it handled?", hint: "Two keys hash to the same index.", ans: "A collision occurs when two keys produce the same hash. It is handled using Chaining (storing items in a list at that index) or Open Addressing (probing for the next empty slot)." },
     { id: 206, category: "Data Structures", q: "What is the difference between Linear Search and Binary Search?", hint: "Sorted input requirement.", ans: "Linear Search checks every element O(n).\nBinary Search requires a sorted array and divides the search interval in half O(log n)." },

     // --- DATA STRUCTURES (Linked Lists, Stacks, Queues) ---
     { id: 207, category: "Data Structures", q: "Difference between Stack and Queue.", hint: "LIFO vs FIFO.", ans: "Stack is Last-In-First-Out (push/pop).\nQueue is First-In-First-Out (enqueue/dequeue)." },
     { id: 208, category: "Data Structures", q: "How to implement a Queue using two Stacks?", hint: "Use one for enqueue, one for dequeue.", ans: "Enqueue: Push to stack1. Dequeue: If stack2 is empty, transfer all from stack1 to stack2, then pop from stack2." },
     { id: 209, category: "Data Structures", q: "What is a Linked List?", hint: "Nodes connected via pointers.", ans: "A linear data structure where elements are not stored in contiguous memory locations. Each element (node) points to the next." },
     { id: 210, category: "Data Structures", q: "Advantage of Linked List over Array.", hint: "Insertion/Deletion cost.", ans: "Insertion and deletion are O(1) if the pointer to the location is known (no shifting needed). Dynamic size." },
     { id: 211, category: "Data Structures", q: "What is a Circular Linked List?", hint: "Last node points to head.", ans: "A linked list where the last node points back to the first node, forming a circle." },
     { id: 212, category: "Data Structures", q: "How to find the middle element of a linked list in one pass?", hint: "Fast and Slow pointers.", ans: "Use two pointers. Move 'slow' one step and 'fast' two steps. When 'fast' reaches end, 'slow' is at middle." },
     { id: 213, category: "Data Structures", q: "How to detect a cycle in a Linked List?", hint: "Floyd's Cycle-Finding Algorithm.", ans: "Use Fast and Slow pointers. If they meet, there is a cycle. If Fast reaches null, there is no cycle." },

     // --- DATA STRUCTURES (Trees & Graphs) ---
     { id: 214, category: "Data Structures", q: "What is a Binary Search Tree (BST)?", hint: "Left child < Root < Right child.", ans: "A tree data structure where each node has at most two children. The left subtree contains values less than the node, the right contains values greater." },
     { id: 215, category: "Data Structures", q: "Time complexity of search in a balanced BST.", hint: "Divide and conquer.", ans: "O(log n)." },
     { id: 216, category: "Data Structures", q: "What is the worst-case time complexity of BST operations?", hint: "Skewed tree.", ans: "O(n) - If the tree is completely unbalanced (like a linked list)." },
     { id: 217, category: "Data Structures", q: "What is a Balanced Tree?", hint: "Height is minimized.", ans: "A tree structure where the height of the left and right subtrees of any node differ by not more than one. (e.g., AVL Tree, Red-Black Tree)." },
     { id: 218, category: "Data Structures", q: "What is a Heap?", hint: "Complete binary tree with min/max property.", ans: "A specialized tree-based data structure. In a Max-Heap, parent nodes are always greater than children. In a Min-Heap, parent nodes are smaller." },
     { id: 219, category: "Data Structures", q: "Where is Heap used?", hint: "Priority Queues.", ans: "Heaps are primarily used to implement Priority Queues, and in algorithms like Heap Sort." },
     { id: 220, category: "Data Structures", q: "What is a Graph?", hint: "Vertices and Edges.", ans: "A non-linear data structure consisting of nodes (vertices) and edges connecting them." },
     { id: 221, category: "Data Structures", q: "Difference between DFS and BFS.", hint: "Stack vs Queue.", ans: "BFS (Breadth-First Search) explores neighbors first (Level order). Uses Queue.\nDFS (Depth-First Search) explores as far as possible along each branch. Uses Stack/Recursion." },
     { id: 222, category: "Data Structures", q: "What is a Trie?", hint: "Prefix tree for strings.", ans: "A tree-like data structure used to store a dynamic set of strings. Keys are usually strings. Used for autocomplete, spell checkers." },

     // --- DATA STRUCTURES (Algorithms) ---
     { id: 223, category: "Data Structures", q: "What is recursion?", hint: "Function calling itself.", ans: "A method of solving a problem where the solution depends on solutions to smaller instances of the same problem." },
     { id: 224, category: "Data Structures", q: "What is the base case in recursion?", hint: "Stopping condition.", ans: "The condition that stops the recursion. Without it, the function calls itself infinitely (Stack Overflow)." },
     { id: 225, category: "Data Structures", q: "Space complexity of recursive function?", hint: "Stack frames.", ans: "O(n) in worst case for depth 'n' due to the call stack memory used." },
     { id: 226, category: "Data Structures", q: "Explain Dynamic Programming.", hint: "Overlapping subproblems + Memoization.", ans: "An optimization technique that solves complex problems by breaking them down into simpler subproblems and storing their solutions to avoid recomputation." },
     { id: 227, category: "Data Structures", q: "What is Memoization?", hint: "Top-down caching.", ans: "Storing the results of expensive function calls and returning the cached result when the same inputs occur again." },

     // --- OOP & ADVANCED (Concepts) ---
     { id: 301, category: "OOP & Advanced", q: "What are the 4 pillars of OOP?", hint: "Encapsulation, Abstraction, Inheritance, Polymorphism.", ans: "Encapsulation: Hiding data.\nAbstraction: Hiding complexity.\nInheritance: Acquiring properties.\nPolymorphism: Many forms." },
     { id: 302, category: "OOP & Advanced", q: "How do you create a class in Python?", hint: "class keyword.", ans: "Use the `class` keyword followed by the class name and a colon.\nExample: `class Dog:\n    pass`" },
     { id: 303, category: "OOP & Advanced", q: "What is Polymorphism?", hint: "Same interface, different implementation.", ans: "The ability of different classes to be treated as instances of the same general class through a common interface. E.g., Method Overriding." },
     { id: 304, category: "OOP & Advanced", q: "Difference between Overloading and Overriding.", hint: "Compile time vs Run time.", ans: "Overloading: Same method name, different parameters (not directly supported in Python for methods, but simulated).\nOverriding: Child class redefines a method from the parent class." },
     { id: 305, category: "OOP & Advanced", q: "What is Multiple Inheritance?", hint: "Child inherits from multiple parents.", ans: "A feature where a class can inherit attributes and methods from more than one parent class." },
     { id: 306, category: "OOP & Advanced", q: "How does inheritance work in python? Explain it with an example.", hint: "Parent class in parentheses.", ans: "Inheritance allows a class to derive properties from another class.\nExample: `class Child(Parent):` passes attributes and methods from Parent to Child." },
     { id: 307, category: "OOP & Advanced", q: "What is MRO (Method Resolution Order)?", hint: "Order in which base classes are searched.", ans: "The order in which Python looks for a method in a hierarchy of classes. Especially important in multiple inheritance. Can be checked via `ClassName.mro()`." },
     { id: 308, category: "OOP & Advanced", q: "What is the `super()` function used for?", hint: "Accessing parent class methods.", ans: "Used to call methods of the superclass from the subclass. Commonly used to call the parent's `__init__`." },
     { id: 309, category: "OOP & Advanced", q: "What is Encapsulation?", hint: "Private variables.", ans: "Bundling data (variables) and methods that operate on the data within one unit (class) and restricting access to some of the object's components." },
     { id: 310, category: "OOP & Advanced", q: "How to achieve data hiding in Python?", hint: "Prefix with underscores.", ans: "Using `__variable` (Name Mangling) for private access.\nUsing `_variable` for protected access (convention)." },
     { id: 311, category: "OOP & Advanced", q: "Are access specifiers used in python?", hint: "Convention, not enforcement.", ans: "Python doesn't have strict access specifiers like 'private'. It uses conventions: single underscore `_` for protected and double underscore `__` for private (name mangling)." },
     { id: 312, category: "OOP & Advanced", q: "What is an Abstract Class?", hint: "Cannot be instantiated, has abstract methods.", ans: "A class that cannot be instantiated and typically contains abstract methods (declared but have no implementation) that must be implemented by subclasses." },
     { id: 313, category: "OOP & Advanced", q: "What is an Interface?", hint: "Contract of methods.", ans: "An abstract class with only abstract methods. Python doesn't have a specific keyword but uses ABC (Abstract Base Classes) to simulate it." },
     { id: 314, category: "OOP & Advanced", q: "What is Composition?", hint: "Has-A relationship.", ans: "A design principle where a class contains an object of another class. 'Has-A' relationship (e.g., Car has an Engine) vs 'Is-A' (Inheritance)." },
     { id: 315, category: "OOP & Advanced", q: "What is Aggregation vs Composition?", hint: "Strong vs Weak ownership.", ans: "Composition: Strong association. Child cannot exist without Parent (Parent destroys Child).\nAggregation: Weak association. Child can exist independently." },
     { id: 316, category: "OOP & Advanced", q: "What is Duck Typing?", hint: "If it walks like a duck...", ans: "A concept where the type or class of an object is less important than the methods it defines. If an object has `read()` and `write()` methods, it can be treated as a file." },

     // --- OOP & ADVANCED (Python Specifics) ---
     { id: 317, category: "OOP & Advanced", q: "What are Dunder/Magic methods?", hint: "Methods starting and ending with __.", ans: "Special methods used to emulate built-in behavior. E.g., `__init__`, `__str__`, `__add__`." },
     { id: 318, category: "OOP & Advanced", q: "What is `__str__` vs `__repr__`?", hint: "User-readable vs Developer-readable.", ans: "`__str__`: Returns a string version of the object (for print()).\n`__repr__`: Returns a string that could theoretically be used to recreate the object (unambiguous)." },
     { id: 319, category: "OOP & Advanced", q: "What is the difference between `__new__()` and `__init__()`?", hint: "Creation vs Initialization.", ans: "`__new__()` is responsible for creating the instance (allocates memory).\n`__init__()` is responsible for initializing the created instance (sets attributes)." },
     { id: 320, category: "OOP & Advanced", q: "Explain @classmethod, @staticmethod, @property.", hint: "Class bound, Independent, Getter.", ans: "@classmethod: Takes `cls` as first arg, can modify class state.\n@staticmethod: Takes no `self` or `cls`, behaves like a regular function inside a class.\n@property: Turns a method into a read-only attribute." },
     { id: 321, category: "OOP & Advanced", q: "What is constructor overloading?", hint: "Python does not support it directly.", ans: "Python does not support multiple constructors. It can be simulated using default arguments or `*args` and `**kwargs`." },
     { id: 322, category: "OOP & Advanced", q: "How will you check if a class is a child of another class?", hint: "issubclass() function.", ans: "Use the built-in `issubclass(ChildClass, ParentClass)` function. It returns `True` if the first class is a subclass of the second." },
     { id: 323, category: "OOP & Advanced", q: "How to create an empty class in Python?", hint: "Use pass keyword.", ans: "An empty class can be created using the `pass` statement inside the class definition.\nExample: `class EmptyClass: pass`" },
     { id: 324, category: "OOP & Advanced", q: "What are first-class objects?", hint: "Functions treated like variables.", ans: "In Python, functions are first-class objects, meaning they can be assigned to variables, passed as arguments, and returned from other functions." },

     // --- OOP & ADVANCED (Advanced Concepts) ---
     { id: 325, category: "OOP & Advanced", q: "What is a Metaclass?", hint: "Class of a class.", ans: "In Python, everything is an object. A class is an object of a metaclass. Metaclasses define how classes behave." },
     { id: 326, category: "OOP & Advanced", q: "What is `__slots__`?", hint: "Memory optimization.", ans: "A class variable that limits the valid attribute names and can significantly save memory space by preventing the creation of `__dict__`." },
     { id: 327, category: "OOP & Advanced", q: "What are descriptors in Python?", hint: "Objects defining __get__, __set__, __delete__.", ans: "Descriptors are objects that define how attribute access is handled in other classes. They implement methods like `__get__`, `__set__`, or `__delete__`." },
     { id: 328, category: "OOP & Advanced", q: "What is monkey patching?", hint: "Modifying code at runtime.", ans: "Dynamically modifying or extending code at runtime (e.g., changing a method of a class while the program is running)." },
     { id: 329, category: "OOP & Advanced", q: "Why is finalize used?", hint: "Cleanup before destruction.", ans: "In Python, `__del__` acts as a finalizer. It is called when the object is about to be destroyed (garbage collected) to perform cleanup activities." },

     // --- OOP & ADVANCED (Concurrency) ---
     { id: 330, category: "OOP & Advanced", q: "Explain threading in Python.", hint: "Concurrent execution, I/O bound.", ans: "Threading allows multiple threads to run concurrently. In Python, due to GIL, threads run one at a time but are good for I/O bound tasks (network, file)." },
     { id: 331, category: "OOP & Advanced", q: "Explain Multiprocessing in Python.", hint: "Parallel execution, CPU bound.", ans: "Multiprocessing creates separate memory spaces (processes) for tasks. It bypasses the GIL and is used for CPU-bound tasks." },
     { id: 332, category: "OOP & Advanced", q: "When do you use multiprocessing vs multithreading?", hint: "CPU-bound vs I/O-bound tasks.", ans: "Use Multithreading for I/O-bound tasks (network requests, file I/O) to wait concurrently.\nUse Multiprocessing for CPU-bound tasks (heavy calculations) to bypass the GIL and use multiple cores." },
     { id: 333, category: "OOP & Advanced", q: "What is AsyncIO?", hint: "Event loop, coroutines, `async def`.", ans: "A library to write concurrent code using the async/await syntax. It uses a single-threaded event loop to handle tasks." },
     { id: 334, category: "OOP & Advanced", q: "What is async / await used for?", hint: "Asynchronous programming.", ans: "Used to write asynchronous code that looks synchronous. `async def` defines a coroutine, and `await` pauses execution until a result is available (good for I/O)." },

     // --- OOP & ADVANCED (Frameworks & Testing) ---
     { id: 335, category: "OOP & Advanced", q: "What is Flask?", hint: "Microframework.", ans: "A lightweight WSGI web application framework in Python. It is simple and flexible, used for web development." },
     { id: 336, category: "OOP & Advanced", q: "What is Django?", hint: "Batteries included framework.", ans: "A high-level Python web framework that encourages rapid development and clean, pragmatic design. Includes ORM, Admin panel, etc." },
     { id: 337, category: "OOP & Advanced", q: "What is an ORM?", hint: "Object-Relational Mapping.", ans: "A technique that lets you query and manipulate data from a database using an object-oriented paradigm (e.g., Django ORM, SQLAlchemy)." },
     { id: 338, category: "OOP & Advanced", q: "What are Unit Tests?", hint: "Testing individual components.", ans: "Testing individual units of source code to ensure they work correctly. Python has a `unittest` module and `pytest` framework." },
     { id: 339, category: "OOP & Advanced", q: "What is CI/CD?", hint: "Continuous Integration / Continuous Deployment.", ans: "Practices to automate the delivery of code changes. CI merges code changes, CD deploys them automatically." },

     // --- SCRIPTING & TOOLS ---
     { id: 401, category: "Scripting & Tools", q: "What is the purpose of a shebang (#!/usr/bin/env python3)?", hint: "Script executable directive.", ans: "The shebang line tells the operating system which interpreter to use to execute the script. It allows the script to be run directly (e.g., `./script.py`)." },
     { id: 402, category: "Scripting & Tools", q: "How do you read command-line arguments in Python?", hint: "sys.argv or argparse.", ans: "You can use `sys.argv` for simple arguments or the `argparse` module for robust parsing with flags and help messages." },
     { id: 403, category: "Scripting & Tools", q: "What is the difference between sys.argv and argparse?", hint: "Manual vs Structured.", ans: "`sys.argv` is a simple list of arguments. `argparse` is a robust module for parsing command line arguments with flags, types, and help messages." },
     { id: 404, category: "Scripting & Tools", q: "How do you handle environment variables in Python scripts?", hint: "os.environ.", ans: "Using the `os` module. `os.environ['KEY']` reads the variable, and `os.environ['KEY'] = 'value'` sets it." },
     { id: 405, category: "Scripting & Tools", q: "How do you run another command/program from a Python script?", hint: "subprocess module.", ans: "Use the `subprocess` module. e.g., `subprocess.run(['ls', '-l'])` allows you to spawn new processes and connect to their input/output pipes." },
     { id: 406, category: "Scripting & Tools", q: "How do you handle logging in scripts (instead of print)?", hint: "logging module.", ans: "Use the `logging` module. It provides flexible event logging with severity levels (DEBUG, INFO, WARNING, ERROR, CRITICAL) and output destinations." },
     { id: 407, category: "Scripting & Tools", q: "How do you read/write JSON and CSV files in Python?", hint: "json and csv modules.", ans: "JSON: Use `json.dump()` / `json.load()` with file objects.\nCSV: Use `csv.writer()` / `csv.reader()` or pandas `read_csv()`." },
     { id: 408, category: "Scripting & Tools", q: "How do you manage dependencies for scripts?", hint: "requirements.txt", ans: "Use `pip freeze > requirements.txt` to store dependencies and `pip install -r requirements.txt` to install them in a new environment." },
     { id: 409, category: "Scripting & Tools", q: "How do you handle script exit codes properly?", hint: "sys.exit().", ans: "Use `sys.exit(0)` for success and `sys.exit(1)` (or any non-zero) for failure. This allows other scripts/tools to know if execution was successful." },
     { id: 410, category: "Scripting & Tools", q: "What is PYTHONPATH?", hint: "Environment variable for module search.", ans: "PYTHONPATH is an environment variable that tells the Python interpreter where to locate module files imported into a program." },
     { id: 411, category: "Scripting & Tools", q: "Are there any tools for identifying bugs and performing static analysis in Python?", hint: "Linters and checkers.", ans: "Yes. Tools like `PyChecker`, `Pylint`, and `Flake8` are used for static analysis to find bugs and enforce coding standards." },

     // --- TRICKY PYTHON ---
     { id: 501, category: "Tricky Python", q: "Why are mutable default arguments dangerous?", hint: "Shared state across function calls.", ans: "In Python, default arguments are evaluated only once at function definition time. If you use a mutable object like a list (`def f(a=[]):`), it shares the same list across all calls, leading to bugs." },
     { id: 502, category: "Tricky Python", q: "What happens with list = [[0]] * 2 and why is it tricky?", hint: "Shallow copying of references.", ans: "It creates a list containing 2 references to the *same* inner list `[0]`. Modifying one inner list (e.g., `list[0][0] = 1`) will modify all of them." },
     { id: 503, category: "Tricky Python", q: "Why can x = x + [1] behave differently than x += [1]?", hint: "New object vs In-place modification.", ans: "`x = x + [1]` creates a new list object.\n`x += [1]` modifies the list in-place (extends it). This matters for mutable objects in function scopes." },
     { id: 504, category: "Tricky Python", q: "What is late binding in Python closures (lambda in loops issue)?", hint: "Value lookup at call time.", ans: "Closures in Python bind to variables by name, not value. In a loop using lambda, all functions might refer to the final value of the loop variable because they look it up when called, not when defined." },
     { id: 505, category: "Tricky Python", q: "Why does finally sometimes override a return?", hint: "Execution order.", ans: "The `finally` block is always executed. If `finally` contains a `return` statement, it will override any return value from the `try` or `except` blocks." },
     { id: 506, category: "Tricky Python", q: "What is the output of chained comparisons like a < b < c?", hint: "Transitive comparison.", ans: "It is evaluated as `a < b and b < c`. Unlike C, Python supports chaining comparisons naturally and efficiently." },
     { id: 507, category: "Tricky Python", q: "Why does modifying a list while iterating cause bugs?", hint: "Index shifting.", ans: "Removing or adding items changes the list length and indices. This causes the iterator to skip elements or go out of bounds. Iterate over a copy instead." },
     { id: 508, category: "Tricky Python", q: "What is the difference between dict.get() and indexing dict[key]?", hint: "Error handling.", ans: "`dict[key]` raises `KeyError` if the key is missing.\n`dict.get(key)` returns `None` (or a default value) if the key is missing, avoiding errors." },
     { id: 509, category: "Tricky Python", q: "What is name mangling (__var) and why does it matter?", hint: "Preventing name collisions in inheritance.", ans: "Python changes names of variables starting with `__` (double underscore) to `_ClassName__var`. This prevents accidental overriding in subclasses." },

     // --- DATA SCIENCE (Pandas & Numpy) ---
     { id: 601, category: "Data Science", q: "What do you know about pandas?", hint: "Data manipulation library.", ans: "Pandas is an open-source Python library used for data manipulation and analysis. It provides data structures like Series (1D) and DataFrame (2D) to handle structured data." },
     { id: 602, category: "Data Science", q: "Define pandas dataframe.", hint: "2D labeled data structure.", ans: "A DataFrame is a 2-dimensional labeled data structure with columns of potentially different types. It is similar to a spreadsheet or SQL table." },
     { id: 603, category: "Data Science", q: "Can you create a series from the dictionary object in pandas?", hint: "Keys become index.", ans: "Yes. When you pass a dictionary to `pd.Series()`, the keys become the index and the values become the data." },
     { id: 604, category: "Data Science", q: "How will you combine different pandas dataframes?", hint: "concat, merge, join.", ans: "Use `pd.concat()` for stacking along an axis.\nUse `pd.merge()` for database-style joins based on common columns." },
     { id: 605, category: "Data Science", q: "How to add new column to pandas dataframe?", hint: "df['new_col'] = ...", ans: "You can add a column by assigning values to a new column name: `df['new_column'] = values`." },
     { id: 606, category: "Data Science", q: "How will you delete indices, rows and columns from a dataframe?", hint: "drop method.", ans: "Use `df.drop()`. Specify `axis=0` to drop rows (indices) or `axis=1` to drop columns. Use `inplace=True` to modify the original dataframe." },
     { id: 607, category: "Data Science", q: "How will you identify and deal with missing values in a dataframe?", hint: "isnull() and fillna().", ans: "Identify using `df.isnull().sum()`.\nHandle by dropping (`df.dropna()`) or filling (`df.fillna(value)`)." },
     { id: 608, category: "Data Science", q: "Can you get items of series A that are not available in another series B?", hint: "Set difference ~isin.", ans: "Yes. Use `A[~A.isin(B)]`. This filters Series A to keep only elements not present in Series B." },
     { id: 609, category: "Data Science", q: "What do you understand by reindexing in pandas?", hint: "Conforming to a new axis label.", ans: "Reindexing changes the row labels and column labels of a DataFrame. It conforms the data to match a given set of labels, filling missing spots with NaN if necessary." },
     { id: 610, category: "Data Science", q: "While importing data from different sources, can the pandas library recognize dates?", hint: "parse_dates parameter.", ans: "Yes, functions like `read_csv()` have a `parse_dates` parameter to automatically convert columns to datetime objects." },
     { id: 611, category: "Data Science", q: "What do you understand by NumPy?", hint: "Numerical Python library.", ans: "NumPy is a fundamental package for scientific computing in Python. It provides support for arrays, matrices, and mathematical functions to operate on these structures efficiently." },
     { id: 612, category: "Data Science", q: "How are NumPy arrays advantageous over python lists?", hint: "Memory and Speed.", ans: "NumPy arrays are more memory efficient and faster because they store elements of the same type in contiguous memory blocks. They support vectorized operations." },
     { id: 613, category: "Data Science", q: "What are the steps to create 1D, 2D and 3D arrays?", hint: "np.array with nested lists.", ans: "Use `np.array()`. 1D: `[1, 2, 3]`. 2D: `[[1, 2], [3, 4]]`. 3D: `[[[1, 2], [3, 4]], [[5, 6], [7, 8]]]`." },
     { id: 614, category: "Data Science", q: "How will you find the shape of any given NumPy array?", hint: "Attribute of array object.", ans: "Use the `.shape` attribute. It returns a tuple representing the dimensions of the array (rows, columns)." },
     { id: 615, category: "Data Science", q: "How will you efficiently load data from a text file?", hint: "np.loadtxt or genfromtxt.", ans: "Use `np.loadtxt()` for simple numeric data or `np.genfromtxt()` if there are missing values or complex structure." },
     { id: 616, category: "Data Science", q: "How will you read CSV data into an array in NumPy?", hint: "np.genfromtxt.", ans: "Use `np.genfromtxt('file.csv', delimiter=',')` to read CSV data into a NumPy array." },
     { id: 617, category: "Data Science", q: "How will you delete the second column and replace the column with a new column value in NumPy?", hint: "Indexing and hstack or assignment.", ans: "Delete using `np.delete(arr, 1, axis=1)`. To replace, you can assign directly to the column index `arr[:, 1] = new_values`." },
     { id: 618, category: "Data Science", q: "How will you sort the array based on the Nth column?", hint: "argsort.", ans: "Use `arr[arr[:, n].argsort()]`. This sorts the rows of the array based on the values in the nth column." },
     { id: 619, category: "Data Science", q: "How will you find the nearest value in a given numpy array?", hint: "argmin and abs.", ans: "Use `array[(np.abs(array - value)).argmin()]`. It finds the absolute difference and returns the index of the minimum difference." },
     { id: 620, category: "Data Science", q: "How will you reverse the numpy array using one line of code?", hint: "Slicing.", ans: "Use slicing: `arr[::-1]` for 1D arrays. For multidimensional, use `arr[::-1, :]` to reverse rows." },

     // --- PROGRAMMING EXAMPLES ---
     { id: 701, category: "Programming Examples", q: "Write python function which takes a variable number of arguments.", hint: "*args.", ans: "Define function as `def my_func(*args):`. `args` becomes a tuple containing all passed arguments." },
     { id: 702, category: "Programming Examples", q: "WAP which takes a sequence of numbers and check if all numbers are unique.", hint: "Set length comparison.", ans: "Convert list to set. If `len(set(list)) == len(list)`, all elements are unique." },
     { id: 703, category: "Programming Examples", q: "Write a program for counting the number of every character of a given text file.", hint: "collections.Counter.", ans: "Read file, then use `collections.Counter(text)` to get counts of every character efficiently." },
     { id: 704, category: "Programming Examples", q: "Write a program to check and return the pairs of a given array A whose sum value is equal to a target value N.", hint: "Set to store seen values.", ans: "Iterate through array. For each element `x`, check if `target - x` is in a 'seen' set. If yes, print pair. Add `x` to 'seen'." },
     { id: 705, category: "Programming Examples", q: "Write a Program to add two integers >0 without using the plus operator.", hint: "Bit manipulation or sum() function.", ans: "Use bitwise operators (`&`, `^`, `<<`) or simply `sum([a, b])`." },
     { id: 706, category: "Programming Examples", q: "Write a Program to match a string that has the letter ‘a’ followed by 4 to 8 'b’s.", hint: "Regular Expressions.", ans: "Use `re` module: `re.match(r'ab{4,8}$', string)`. Checks for 'a' followed by 4 to 8 'b's." },
     { id: 707, category: "Programming Examples", q: "Write a Program to convert date from yyyy-mm-dd format to dd-mm-yyyy format.", hint: "datetime module.", ans: "Use `datetime.strptime(date_string, '%Y-%m-%d')` to parse, then `.strftime('%d-%m-%Y')` to format." },
     { id: 708, category: "Programming Examples", q: "Write a Program to combine two different dictionaries. While combining, if you find the same keys, you can add the values of these same keys.", hint: "Counter or loop.", ans: "Use `collections.Counter(dict1) + collections.Counter(dict2)`. It adds values for common keys." },
     { id: 709, category: "Programming Examples", q: "How will you access the dataset of a publicly shared spreadsheet in CSV format stored in Google Drive?", hint: "Pandas read_csv with URL.", ans: "Get the export link (URL with `export?format=csv`). Use `pd.read_csv(url)` to load it directly." },

     // --- CODING & ALGORITHMS ---
     { id: 801, category: "Coding", q: "Two Sum: How do you return the indices of two numbers that add up to a target?", hint: "Hash map for O(n).", ans: "Iterate through the list, store the difference (target - current) in a dictionary. If current number exists in dictionary, you found the pair." },
     { id: 802, category: "Coding", q: "Valid Parentheses: How do you check if a bracket string is balanced?", hint: "Stack data structure.", ans: "Use a stack. Push opening brackets onto stack. If a closing bracket appears, check if it matches the top of the stack. Stack must be empty at the end." },
     { id: 803, category: "Coding", q: "Longest Substring Without Repeating Characters: How do you find the longest unique-character substring?", hint: "Sliding window.", ans: "Use a sliding window with a set/dictionary to track characters. Move the right pointer to expand, and left pointer to shrink when a duplicate is found." },
     { id: 804, category: "Coding", q: "Merge Intervals: How do you merge overlapping intervals efficiently?", hint: "Sort then merge.", ans: "Sort intervals by start time. Iterate and merge: if current start <= previous end, merge them (update end). Otherwise, add to result list." },
     { id: 805, category: "Coding", q: "First Non-Repeating Character: How do you find the first unique character in a string?", hint: "Frequency count.", ans: "First pass: count frequency of every char. Second pass: return the first char with count 1." },
     { id: 806, category: "Coding", q: "Group Anagrams: How do you group words that are anagrams of each other?", hint: "Sort word as key or count array.", ans: "Use a dictionary where key is the sorted word (or character count tuple) and value is the list of anagrams. `sorted('cab')` becomes key for 'cab', 'abc'." },
     { id: 807, category: "Coding", q: "Top K Frequent Elements: How do you find the K most frequent items in a list?", hint: "Bucket sort or Heap.", ans: "Count frequencies. Use a min-heap of size K to keep top elements, or Bucket Sort where index is frequency." },
     { id: 808, category: "Coding", q: "LRU Cache: How would you design an LRU cache with O(1) get and put?", hint: "OrderedDict or HashMap + Doubly Linked List.", ans: "Use `collections.OrderedDict` in Python, or implement a HashMap pointing to nodes in a Doubly Linked List to manage usage order." },
     { id: 809, category: "Coding", q: "Binary Tree Level Order Traversal: How do you traverse a tree level-by-level (BFS)?", hint: "Queue.", ans: "Use a Queue. Add root, then while queue is not empty, pop node, add its children, and store node value. Process level by level." },
     { id: 810, category: "Coding", q: "Flatten a Nested Dictionary: How do you convert nested keys into dot notation?", hint: "Recursive iteration.", ans: "Traverse the dictionary. If a value is a dictionary, recurse and concatenate the parent key with child key using a dot (e.g., 'key1.key2')." },
     { id: 811, category: "Coding", q: "Most Frequent Word in a Large File: How do you find the most frequent word in a memory-safe way?", hint: "Trie or Hash Map with chunks.", ans: "Read the file in chunks (lines). Maintain a frequency dictionary. If memory is tight, use a Trie or external sorting (MapReduce concept)." }
];

// ==========================================
// STATE MANAGEMENT
// ==========================================

let currentDayIndex = 0;
let completedDays = JSON.parse(localStorage.getItem('python_completed_days')) || [];
let lastVisitedView = localStorage.getItem('python_last_view') || 'roadmap';

// ==========================================
// LOGIC ENGINE
// ==========================================

function init() {
     renderSidebar();

     if (lastVisitedView === 'bank') {
          loadInterviewBank();
     } else {
          const lastDay = parseInt(localStorage.getItem('python_last_day')) || 0;
          loadRoadmapDay(lastDay);
     }
     updateProgress();
}

// --- SIDEBAR RENDERING ---
function renderSidebar() {
     const navList = document.getElementById('nav-list');
     navList.innerHTML = '';

     let currentPhase = "";
     curriculum.forEach((day, index) => {
          if (day.phase !== currentPhase) {
               currentPhase = day.phase;
               const header = document.createElement('p');
               header.className = "text-xs text-slate-500 uppercase tracking-wider mb-2 mt-4";
               header.innerText = currentPhase;
               navList.appendChild(header);
          }

          const btn = document.createElement('button');
          const isCompleted = completedDays.includes(day.id);

          btn.className = `w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 transition flex items-center gap-2 group relative ${isCompleted ? 'day-completed' : ''}`;
          btn.innerHTML = `
                    <span class="day-num w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center group-hover:bg-blue-600 transition">${day.id}</span>
                    <span class="truncate flex-1 text-left">${day.title}</span>
                    ${isCompleted ? '<span class="absolute right-2 text-green-400 text-xs">✓</span>' : ''}
                `;
          btn.onclick = () => {
               saveState('roadmap', index);
               loadRoadmapDay(index);
               if (window.innerWidth < 768) toggleSidebar();
          };
          navList.appendChild(btn);
     });

     // Interview Bank Button
     const separator = document.createElement('div');
     separator.className = "border-t border-slate-700 my-4";
     navList.appendChild(separator);

     const bankBtn = document.createElement('button');
     bankBtn.className = "w-full text-center px-3 py-3 rounded-lg text-sm font-bold bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 transition shadow-lg";
     bankBtn.innerText = "📚 Interview Bank";
     bankBtn.onclick = () => {
          saveState('bank', 0);
          loadInterviewBank();
          if (window.innerWidth < 768) toggleSidebar();
     };
     navList.appendChild(bankBtn);
}

// --- ROADMAP LOADER ---
function loadRoadmapDay(index) {
     currentDayIndex = index;
     const day = curriculum[index];
     const container = document.getElementById('content-container');
     if (!day) return;

     const isCompleted = completedDays.includes(day.id);

     const formatCode = (code) => {
          if (!code) return '';
          return code.replace(/#(.*)/g, '<span class="comment">#$1</span>')
               .replace(/print/g, '<span class="function">print</span>');
     };

     let html = `
                <div class="fade-in">
                    <!-- Header -->
                    <div class="mb-8 border-b border-slate-700 pb-6">
                        <span class="px-2 py-1 text-xs font-bold uppercase tracking-wider rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">${day.phase}</span>
                        <div class="flex justify-between items-center mt-2">
                            <h1 class="text-3xl md:text-4xl font-bold text-white">Day ${day.id}: ${day.title}</h1>
                            ${isCompleted ? '<span class="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">Completed</span>' : ''}
                        </div>
                        <p class="text-slate-400 mt-3 text-lg">${day.goal}</p>
                    </div>

                    <!-- Topics -->
                    <div class="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8">
                        <h3 class="font-bold text-lg mb-3 text-white flex items-center gap-2">
                            <svg class="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
                            Topics Covered
                        </h3>
                        <ul class="grid grid-cols-1 md:grid-cols-2 gap-2">
                            ${day.topics.map(t => `<li class="flex items-center gap-2 text-slate-300 text-sm"><span class="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>${t}</li>`).join('')}
                        </ul>
                    </div>

                    <!-- Detailed Plan -->
                    <div class="space-y-6 mb-8">
                        <h2 class="text-2xl font-bold border-l-4 border-blue-500 pl-3">Detailed Learning Plan</h2>
                        ${day.detailed_plan.map(section => `
                            <div class="bg-slate-800/30 border border-slate-700 rounded-xl overflow-hidden">
                                <div class="p-5 border-b border-slate-700">
                                    <h3 class="text-xl font-bold text-white">${section.title}</h3>
                                    <p class="text-slate-400 mt-1">${section.content || ''}</p>
                                </div>
                                <div class="p-5 space-y-4">
                                    ${section.steps ? `
                                        <div>
                                            <h4 class="font-semibold text-green-400 mb-2">Steps:</h4>
                                            <ol class="list-decimal list-inside text-slate-300 text-sm space-y-1">
                                                ${section.steps.map(s => `<li>${s}</li>`).join('')}
                                            </ol>
                                        </div>
                                    ` : ''}
                                    ${section.code ? `
                                        <div>
                                            <h4 class="font-semibold text-purple-400 mb-2">Code Example:</h4>
                                            <pre class="bg-slate-900 rounded-lg p-3 overflow-x-auto"><code>${formatCode(section.code)}</code></pre>
                                        </div>
                                    ` : ''}
                                    ${section.task ? `
                                        <div class="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 text-blue-200 text-sm">
                                            <span class="font-bold">Task:</span> ${section.task}
                                        </div>
                                    ` : ''}
                                    ${section.mistakes ? `
                                        <div class="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-200 text-sm">
                                            <span class="font-bold block mb-1">⚠️ Common Mistakes:</span>
                                            ${section.mistakes.map(m => `<p>• ${m}</p>`).join('')}
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <!-- Resources -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold border-l-4 border-red-500 pl-3 mb-4">YouTube Resources</h2>
                        <div class="flex flex-wrap gap-3">
                            ${day.resources.map(r => `
                                <a href="${r.link}" target="_blank" class="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-sm transition">
                                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path></svg>
                                    ${r.name}
                                </a>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Questions -->
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold border-l-4 border-yellow-500 pl-3 mb-4">Practice Questions</h2>
                        <div class="flex border-b border-slate-700 mb-4">
                            <button onclick="showTab('normal')" id="tab-normal" class="px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-slate-500 transition">Normal</button>
                            <button onclick="showTab('medium')" id="tab-medium" class="px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-slate-500 transition">Medium</button>
                            <button onclick="showTab('hard')" id="tab-hard" class="px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-slate-500 transition">Hard</button>
                        </div>
                        <div id="questions-container"></div>
                    </div>

                    <!-- Assignment -->
                    <div class="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30 rounded-xl p-6 mb-8">
                        <h2 class="text-xl font-bold text-white mb-3">📝 Mini Assignment: ${day.assignment.title}</h2>
                        <ul class="list-disc list-inside text-slate-300 space-y-1 mb-3">
                            ${day.assignment.reqs.map(r => `<li>${r}</li>`).join('')}
                        </ul>
                    </div>

                    <!-- Navigation Buttons -->
                    <div class="flex justify-between items-center pt-4 border-t border-slate-700">
                        <button onclick="navigateDay(-1)" class="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded text-sm font-medium transition flex items-center gap-1 disabled:opacity-30" ${index === 0 ? 'disabled' : ''}>
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg> Previous
                        </button>
                        
                        <!-- CHANGE: Button text changed to indicate navigation, logic updated below -->
                        <button onclick="completeAndNext(${day.id})" class="px-6 py-2 rounded text-sm font-bold transition flex items-center gap-2 shadow-lg ${isCompleted ? 'bg-green-600 hover:bg-green-500' : 'bg-blue-600 hover:bg-blue-500'}">
                            ${isCompleted ? '✓ Completed' : 'Mark Complete & Next'} 
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                        </button>
                    </div>
                </div>
            `;
     container.innerHTML = html;
     showTab('normal');
     window.scrollTo(0, 0);
}

// --- INTERVIEW BANK LOADER ---
function loadInterviewBank() {
     const container = document.getElementById('content-container');
     const categories = [...new Set(interviewBank.map(q => q.category))];

     let html = `
                <div class="fade-in">
                    <div class="mb-8 border-b border-slate-700 pb-6">
                        <h1 class="text-3xl md:text-4xl font-bold text-white">Interview Preparation Bank</h1>
                        <p class="text-slate-400 mt-3 text-lg">100+ Questions with Hidden Answers.</p>
                    </div>
                    
                    <!-- Search -->
                    <div class="mb-6 sticky top-0 z-10 py-2 bg-slate-900/90 backdrop-blur-sm">
                        <input type="text" id="search-input" onkeyup="filterQuestions()" placeholder="Search..." class="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 outline-none transition">
                    </div>

                    <!-- Questions List -->
                    ${categories.map(cat => `
                        <div class="mb-8">
                            <h2 class="text-xl font-bold text-blue-400 mb-4 border-l-4 border-blue-500 pl-3">${cat}</h2>
                            <div class="space-y-3">
                                ${interviewBank.filter(q => q.category === cat).map(q => `
                                    <div class="question-card bg-slate-800/50 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition">
                                        <p class="font-semibold text-slate-100">${q.id}. ${q.q}</p>
                                        
                                        <!-- Hint -->
                                        <div class="mt-3">
                                            <button onclick="toggleContent('hint-${q.id}')" class="text-sm text-yellow-400 hover:underline">Show Hint</button>
                                            <div id="hint-${q.id}" class="hidden-content mt-2 text-yellow-200/80 text-sm bg-yellow-900/20 p-3 rounded border border-yellow-900/30">
                                                ${q.hint}
                                            </div>
                                        </div>

                                        <!-- Answer -->
                                        <div class="mt-3">
                                            <button onclick="toggleContent('ans-${q.id}')" class="text-sm text-green-400 hover:underline">Show Answer</button>
                                            <div id="ans-${q.id}" class="hidden-content mt-2 text-green-200/90 text-sm bg-green-900/20 p-3 rounded border border-green-900/30">
                                                <pre class="whitespace-pre-wrap font-sans">${q.ans}</pre>
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
     container.innerHTML = html;
}

// --- HELPER FUNCTIONS ---

function toggleContent(id) {
     const el = document.getElementById(id);
     el.style.display = el.style.display === 'block' ? 'none' : 'block';
}

function filterQuestions() {
     const input = document.getElementById('search-input').value.toLowerCase();
     const cards = document.querySelectorAll('.question-card');
     cards.forEach(card => {
          const text = card.innerText.toLowerCase();
          card.style.display = text.includes(input) ? 'block' : 'none';
     });
}

function showTab(level) {
     const day = curriculum[currentDayIndex];
     const qContainer = document.getElementById('questions-container');
     if (!day || !day.questions) return;

     document.querySelectorAll('[id^="tab-"]').forEach(t => t.className = "px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-slate-500 transition");
     document.getElementById(`tab-${level}`).className = "px-4 py-2 text-sm font-medium border-b-2 border-blue-500 text-blue-400 transition";

     const questions = day.questions[level];
     qContainer.innerHTML = questions.map((q, i) => `
                <div class="bg-slate-800/40 border border-slate-700 rounded-lg p-4 mb-2 hover:border-slate-600 transition">
                    <p class="font-medium text-slate-200">${i + 1}. ${q.q}</p>
                    <div class="mt-2 text-xs text-slate-400"><span class="text-yellow-400">Hint:</span> ${q.hint}</div>
                </div>
            `).join('');
}

// Navigation for Previous Button
function navigateDay(direction) {
     let newIndex = currentDayIndex + direction;
     if (newIndex >= 0 && newIndex < curriculum.length) {
          saveState('roadmap', newIndex);
          loadRoadmapDay(newIndex);
     }
}

// CHANGE: New function to handle Complete & Next Logic
function completeAndNext(dayId) {
     // 1. Mark Complete
     if (!completedDays.includes(dayId)) {
          completedDays.push(dayId);
          localStorage.setItem('python_completed_days', JSON.stringify(completedDays));
     }

     // 2. Update UI (Sidebar + Progress)
     renderSidebar();
     updateProgress();

     // 3. Calculate Next Index
     let nextIndex = currentDayIndex + 1;

     // 4. Navigate or Finish
     if (nextIndex < curriculum.length) {
          saveState('roadmap', nextIndex);
          loadRoadmapDay(nextIndex);
     } else {
          // If last day, just reload to show "Completed" state
          loadRoadmapDay(currentDayIndex);
          alert("🎉 Congratulations! You have completed the roadmap!");
     }
}

function updateProgress() {
     const percent = (completedDays.length / curriculum.length) * 100;
     document.getElementById('progress-bar').style.width = `${percent}%`;
     document.getElementById('progress-text').innerText = `${Math.round(percent)}%`;
}

function saveState(view, index) {
     localStorage.setItem('python_last_view', view);
     localStorage.setItem('python_last_day', index);
}

function toggleSidebar() {
     document.getElementById('sidebar').classList.toggle('open');
}

init();
