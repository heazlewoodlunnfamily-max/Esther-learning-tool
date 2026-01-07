// ============ CODING LESSONS ============
const CODING_LESSONS = [
    {
        id: 1,
        title: "What is Coding?",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>What is Coding?</strong> 💻</p>
                        <p>Coding is giving <strong>instructions</strong> to a computer!</p>
                        <p>Computers are smart but they only do EXACTLY what you tell them.</p>
                        <p>A list of instructions is called a <strong>program</strong> or <strong>algorithm</strong>.</p>
                    </div>
                    <div class="info-box example">
                        <strong>You already know algorithms!</strong><br>
                        A recipe is an algorithm for cooking!<br>
                        1. Get bread<br>
                        2. Put peanut butter on bread<br>
                        3. Put jelly on bread<br>
                        4. Put pieces together<br>
                        5. Eat sandwich! 🥪
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Sequences - Order Matters!</strong> 📋</p>
                        <p>In coding, the <strong>order</strong> of instructions is very important!</p>
                        <p>If you do things in the wrong order, you get the wrong result.</p>
                    </div>
                    <div class="info-box example">
                        <strong>Getting dressed - right order:</strong><br>
                        1. Put on socks ✅<br>
                        2. Put on shoes ✅<br><br>
                        <strong>Wrong order:</strong><br>
                        1. Put on shoes ❌<br>
                        2. Put on socks ❌ (Can't do it!)
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Remember:</strong> Computers follow your instructions EXACTLY in the order you give them!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Giving Directions</strong> 🗺️</p>
                        <p>Imagine you're coding a robot to move through a maze!</p>
                        <p>You need to give clear directions:</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">⬆️</div><div class="label">Move Forward</div></div>
                        <div class="visual-card"><div class="emoji">⬇️</div><div class="label">Move Back</div></div>
                        <div class="visual-card"><div class="emoji">⬅️</div><div class="label">Turn Left</div></div>
                        <div class="visual-card"><div class="emoji">➡️</div><div class="label">Turn Right</div></div>
                    </div>
                    <div class="info-box example">
                        <strong>Robot code to go around a square:</strong><br>
                        ⬆️ Forward → ➡️ Turn Right → ⬆️ Forward → ➡️ Turn Right → ⬆️ Forward → ➡️ Turn Right → ⬆️ Forward
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "What is coding?", opts: ["Playing games", "Giving instructions to computers", "Drawing pictures", "Reading books"], ans: 1 },
                    { q: "What is an algorithm?", opts: ["A type of food", "A computer game", "A list of instructions", "A robot"], ans: 2 },
                    { q: "In coding, does order matter?", opts: ["No, do anything first", "Yes, order is very important!", "Only sometimes", "Never"], ans: 1 },
                    { q: "Which is the RIGHT order?", opts: ["Shoes then socks", "Socks then shoes", "Both work", "Neither"], ans: 1 },
                    { q: "Computers follow instructions...", opts: ["However they want", "EXACTLY as you give them", "Backwards", "Randomly"], ans: 1 },
                    { q: "A recipe is like a...", opts: ["Game", "Algorithm", "Robot", "Computer"], ans: 1 }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Loops - Repeating Things",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>What is a Loop?</strong> 🔄</p>
                        <p>A <strong>loop</strong> tells the computer to repeat something!</p>
                        <p>Instead of writing the same instruction many times, we can use a loop.</p>
                    </div>
                    <div class="info-box example">
                        <strong>Without a loop (long way):</strong><br>
                        Jump, Jump, Jump, Jump, Jump<br><br>
                        <strong>With a loop (short way):</strong><br>
                        🔄 Repeat 5 times: Jump
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Loops save time!</strong> Programmers are lazy in a good way - they don't like typing the same thing over and over!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Loops in Real Life</strong> 🔄</p>
                        <p>We use loops every day without realising!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🚶</div><div class="label">Walking</div><div class="detail">Repeat: left, right</div></div>
                        <div class="visual-card"><div class="emoji">🎵</div><div class="label">Song Chorus</div><div class="detail">Repeat the catchy part!</div></div>
                        <div class="visual-card"><div class="emoji">🧱</div><div class="label">Building</div><div class="detail">Repeat: add brick</div></div>
                        <div class="visual-card"><div class="emoji">🎨</div><div class="label">Patterns</div><div class="detail">Repeat: red, blue, red...</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Drawing with Loops</strong> ✏️</p>
                        <p>Imagine drawing a square. Without loops:</p>
                        <p>Draw line → Turn → Draw line → Turn → Draw line → Turn → Draw line → Turn</p>
                        <p><strong>With a loop:</strong></p>
                        <p>🔄 Repeat 4 times: Draw line → Turn</p>
                    </div>
                    <div class="info-box example">
                        <strong>Drawing shapes:</strong><br>
                        🔄 Repeat 3 times: Draw line → Turn = Triangle △<br>
                        🔄 Repeat 4 times: Draw line → Turn = Square ⬜<br>
                        🔄 Repeat 6 times: Draw line → Turn = Hexagon ⬡
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "What does a loop do?", opts: ["Stops the program", "Repeats instructions", "Deletes code", "Breaks things"], ans: 1 },
                    { q: "Why do we use loops?", opts: ["To make code longer", "To save time and typing", "To confuse computers", "For fun only"], ans: 1 },
                    { q: "'Repeat 3 times: clap' means...", opts: ["Clap once", "Clap twice", "Clap three times", "Don't clap"], ans: 2 },
                    { q: "To draw a square you repeat how many times?", opts: ["2", "3", "4", "5"], ans: 2 },
                    { q: "Which is an example of a loop?", opts: ["Eating one apple", "Walking (left, right, left, right...)", "Sleeping", "Reading one page"], ans: 1 },
                    { q: "Loops make code...", opts: ["Longer and harder", "Shorter and easier", "Impossible", "Invisible"], ans: 1 }
                ]
            }
        ]
    }
];
