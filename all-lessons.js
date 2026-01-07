// ============ MATHS LESSONS ============
// 7-Day Schedule: Time (Days 1,3,5,7) & Multiplication (Days 2,4,6)

const MATHS_LESSONS = [
    // ========== DAY 1: TIME - O'Clock ==========
    {
        id: 1,
        title: "Time - O'Clock (Hour Hand)",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Let's Learn to Tell Time!</strong> ⏰</p>
                        <p>Look at this learning clock:</p>
                    </div>
                    <div style="text-align: center; margin: 20px 0;">
                        <img src="lessons/clock.webp" alt="Learning Clock" style="max-width: 300px; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
                    </div>
                    <div class="teaching-content">
                        <p>A clock has <strong>TWO main hands</strong>:</p>
                        <p>🔴 <strong>SHORT hand (red)</strong> = HOUR (which hour it is)</p>
                        <p>🔵 <strong>LONG hand (blue)</strong> = MINUTES (how many minutes past)</p>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Easy way to remember:</strong> SHORT hand = SHORT word (HOUR). The short hand is the boss - it tells us what hour we're in!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>O'Clock Times ⏰</strong></p>
                        <p>When the <strong>LONG hand points to 12</strong> (at the top), we say <strong>"o'clock"</strong>.</p>
                        <p>The SHORT hand tells us WHICH hour!</p>
                    </div>
                    <div style="text-align: center; margin: 20px 0;">
                        <img src="lessons/clock.webp" alt="Learning Clock" style="max-width: 250px; border-radius: 15px;">
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3b0, #ffe066);">
                            <div class="emoji">🕐</div>
                            <div class="label">1 o'clock</div>
                            <div class="detail">Short hand → 1<br>Long hand → 12</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3b0, #ffe066);">
                            <div class="emoji">🕒</div>
                            <div class="label">3 o'clock</div>
                            <div class="detail">Short hand → 3<br>Long hand → 12</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3b0, #ffe066);">
                            <div class="emoji">🕕</div>
                            <div class="label">6 o'clock</div>
                            <div class="detail">Short hand → 6<br>Long hand → 12</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3b0, #ffe066);">
                            <div class="emoji">🕘</div>
                            <div class="label">9 o'clock</div>
                            <div class="detail">Short hand → 9<br>Long hand → 12</div>
                        </div>
                    </div>
                    <div class="info-box remember">
                        <strong>🎯 O'Clock Rule:</strong> Long hand on 12 = O'CLOCK. Just read where the short hand points!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>O'Clock in Esther's Day!</strong> 🌟</p>
                        <p>Let's see when you do things:</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #ffecb3, #ffe082);">
                            <div class="emoji">🌅</div>
                            <div class="label">7 o'clock</div>
                            <div class="detail">Wake up time!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #c8e6c9, #a5d6a7);">
                            <div class="emoji">🏫</div>
                            <div class="label">9 o'clock</div>
                            <div class="detail">School starts!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #bbdefb, #90caf9);">
                            <div class="emoji">🍽️</div>
                            <div class="label">12 o'clock</div>
                            <div class="detail">Lunch time!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e1bee7, #ce93d8);">
                            <div class="emoji">🏠</div>
                            <div class="label">3 o'clock</div>
                            <div class="detail">Home time!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #ffe0b2, #ffcc80);">
                            <div class="emoji">🍝</div>
                            <div class="label">6 o'clock</div>
                            <div class="detail">Dinner time!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #d1c4e9, #b39ddb);">
                            <div class="emoji">😴</div>
                            <div class="label">8 o'clock</div>
                            <div class="detail">Bedtime!</div>
                        </div>
                    </div>
                `
            },
            {
                type: 'practice',
                content: `
                    <div class="teaching-content">
                        <p><strong>🎯 What O'Clock Is It?</strong></p>
                        <p>Look at where the SHORT hand is pointing!</p>
                    </div>
                    <div class="practice-box">
                        <p style="font-size: 3rem; text-align: center;">🕐</p>
                        <p>The short hand points to 1, the long hand is on 12. What time is it?</p>
                        <select class="practice-input" id="oc1" style="width:150px">
                            <option value="">Choose...</option>
                            <option value="correct">1 o'clock</option>
                            <option value="wrong">12 o'clock</option>
                            <option value="wrong">2 o'clock</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('oc1')">Check</button>
                        <span id="oc1-fb"></span>
                    </div>
                    <div class="practice-box">
                        <p style="font-size: 3rem; text-align: center;">🕔</p>
                        <p>The short hand points to 5, the long hand is on 12. What time is it?</p>
                        <select class="practice-input" id="oc2" style="width:150px">
                            <option value="">Choose...</option>
                            <option value="wrong">12 o'clock</option>
                            <option value="wrong">6 o'clock</option>
                            <option value="correct">5 o'clock</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('oc2')">Check</button>
                        <span id="oc2-fb"></span>
                    </div>
                    <div class="practice-box">
                        <p style="font-size: 3rem; text-align: center;">🕙</p>
                        <p>The short hand points to 10, the long hand is on 12. What time is it?</p>
                        <select class="practice-input" id="oc3" style="width:150px">
                            <option value="">Choose...</option>
                            <option value="wrong">12 o'clock</option>
                            <option value="correct">10 o'clock</option>
                            <option value="wrong">2 o'clock</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('oc3')">Check</button>
                        <span id="oc3-fb"></span>
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "Which hand shows the HOUR?", opts: ["Long hand", "Short hand", "Both hands", "The red numbers"], ans: 1 },
                    { q: "When it's o'clock, where is the LONG hand?", opts: ["On the 6", "On the 3", "On the 12", "On the 9"], ans: 2 },
                    { q: "🕒 What time is this?", opts: ["12 o'clock", "3 o'clock", "6 o'clock", "9 o'clock"], ans: 1 },
                    { q: "🕕 What time is this?", opts: ["12 o'clock", "3 o'clock", "6 o'clock", "9 o'clock"], ans: 2 },
                    { q: "School starts at 9 o'clock. Where is the short hand?", opts: ["On the 12", "On the 9", "On the 3", "On the 6"], ans: 1 },
                    { q: "🕛 What time is this?", opts: ["6 o'clock", "3 o'clock", "12 o'clock", "9 o'clock"], ans: 2 }
                ]
            }
        ]
    },

    // ========== DAY 2: MULTIPLICATION - The 2 Times Table ==========
    {
        id: 2,
        title: "Multiplication - The 2 Times Table",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>What is Multiplication?</strong> ✖️</p>
                        <p>Multiplication is a <strong>FAST way to add</strong> the same number many times!</p>
                        <p>Instead of: 2 + 2 + 2 + 2 = 8</p>
                        <p>We can say: <strong>4 × 2 = 8</strong> (4 groups of 2)</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #e8f5e9, #c8e6c9);">
                            <div class="emoji">🍎🍎</div>
                            <div class="label">1 × 2 = 2</div>
                            <div class="detail">1 group of 2</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e8f5e9, #c8e6c9);">
                            <div class="emoji">🍎🍎 🍎🍎</div>
                            <div class="label">2 × 2 = 4</div>
                            <div class="detail">2 groups of 2</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e8f5e9, #c8e6c9);">
                            <div class="emoji">🍎🍎🍎🍎🍎🍎</div>
                            <div class="label">3 × 2 = 6</div>
                            <div class="detail">3 groups of 2</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e8f5e9, #c8e6c9);">
                            <div class="emoji">🍎🍎🍎🍎🍎🍎🍎🍎</div>
                            <div class="label">4 × 2 = 8</div>
                            <div class="detail">4 groups of 2</div>
                        </div>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 The × symbol</strong> means "groups of" or "times". So 3 × 2 means "3 groups of 2"!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The 2 Times Table</strong> ✌️</p>
                        <p>Skip count by 2s: <strong>2, 4, 6, 8, 10, 12...</strong></p>
                        <p>These are called <strong>EVEN numbers</strong>!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background:#e3f2fd"><div style="font-size:1.5rem; font-weight:bold;">1 × 2</div><div class="label" style="font-size:2rem; color:#1565c0;">= 2</div></div>
                        <div class="visual-card" style="background:#e3f2fd"><div style="font-size:1.5rem; font-weight:bold;">2 × 2</div><div class="label" style="font-size:2rem; color:#1565c0;">= 4</div></div>
                        <div class="visual-card" style="background:#e3f2fd"><div style="font-size:1.5rem; font-weight:bold;">3 × 2</div><div class="label" style="font-size:2rem; color:#1565c0;">= 6</div></div>
                        <div class="visual-card" style="background:#e3f2fd"><div style="font-size:1.5rem; font-weight:bold;">4 × 2</div><div class="label" style="font-size:2rem; color:#1565c0;">= 8</div></div>
                        <div class="visual-card" style="background:#e3f2fd"><div style="font-size:1.5rem; font-weight:bold;">5 × 2</div><div class="label" style="font-size:2rem; color:#1565c0;">= 10</div></div>
                        <div class="visual-card" style="background:#e3f2fd"><div style="font-size:1.5rem; font-weight:bold;">6 × 2</div><div class="label" style="font-size:2rem; color:#1565c0;">= 12</div></div>
                    </div>
                    <div class="info-box remember">
                        <strong>🎯 Trick:</strong> The 2 times table always gives you EVEN numbers (numbers that end in 0, 2, 4, 6, or 8)!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>2 Times Table with Your Hands!</strong> ✋</p>
                        <p>Count your fingers in pairs:</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3e0, #ffe0b2);">
                            <div class="emoji">✌️</div>
                            <div class="label">1 pair = 2</div>
                            <div class="detail">1 × 2 = 2</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3e0, #ffe0b2);">
                            <div class="emoji">✌️✌️</div>
                            <div class="label">2 pairs = 4</div>
                            <div class="detail">2 × 2 = 4</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3e0, #ffe0b2);">
                            <div class="emoji">✌️✌️✌️</div>
                            <div class="label">3 pairs = 6</div>
                            <div class="detail">3 × 2 = 6</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3e0, #ffe0b2);">
                            <div class="emoji">✌️✌️✌️✌️</div>
                            <div class="label">4 pairs = 8</div>
                            <div class="detail">4 × 2 = 8</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3e0, #ffe0b2);">
                            <div class="emoji">✌️✌️✌️✌️✌️</div>
                            <div class="label">5 pairs = 10</div>
                            <div class="detail">5 × 2 = 10</div>
                        </div>
                    </div>
                    <div class="info-box example">
                        <strong>🧦 Real Life 2s:</strong> Socks come in pairs! 3 pairs of socks = 3 × 2 = 6 socks!
                    </div>
                `
            },
            {
                type: 'practice',
                content: `
                    <div class="teaching-content">
                        <p><strong>🎯 Solve the 2 Times Table!</strong></p>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">3 × 2 = <input type="number" class="practice-input" data-answer="6" id="m1"></div>
                        <button class="check-btn" onclick="checkPractice('m1')">Check</button>
                        <span id="m1-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">5 × 2 = <input type="number" class="practice-input" data-answer="10" id="m2"></div>
                        <button class="check-btn" onclick="checkPractice('m2')">Check</button>
                        <span id="m2-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">4 × 2 = <input type="number" class="practice-input" data-answer="8" id="m3"></div>
                        <button class="check-btn" onclick="checkPractice('m3')">Check</button>
                        <span id="m3-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">6 × 2 = <input type="number" class="practice-input" data-answer="12" id="m4"></div>
                        <button class="check-btn" onclick="checkPractice('m4')">Check</button>
                        <span id="m4-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">2 × 2 = <input type="number" class="practice-input" data-answer="4" id="m5"></div>
                        <button class="check-btn" onclick="checkPractice('m5')">Check</button>
                        <span id="m5-fb"></span>
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "What is 2 × 2?", opts: ["2", "4", "6", "8"], ans: 1 },
                    { q: "What is 5 × 2?", opts: ["7", "8", "10", "12"], ans: 2 },
                    { q: "What is 3 × 2?", opts: ["5", "6", "7", "8"], ans: 1 },
                    { q: "4 × 2 is the same as...", opts: ["4 + 2", "2 + 2 + 2 + 2", "4 - 2", "4 ÷ 2"], ans: 1 },
                    { q: "What is 6 × 2?", opts: ["10", "11", "12", "14"], ans: 2 },
                    { q: "The 2 times table always gives...", opts: ["Odd numbers", "Even numbers", "Big numbers", "Small numbers"], ans: 1 }
                ]
            }
        ]
    },

    // ========== DAY 3: TIME - Half Past ==========
    {
        id: 3,
        title: "Time - Half Past",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>What is Half Past?</strong> ⏰</p>
                        <p>Look at the clock - see where it says "Half Past" at the bottom?</p>
                    </div>
                    <div style="text-align: center; margin: 20px 0;">
                        <img src="lessons/clock.webp" alt="Learning Clock" style="max-width: 300px; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
                    </div>
                    <div class="teaching-content">
                        <p>When the <strong>LONG hand points to 6</strong> (at the bottom), it's <strong>HALF PAST</strong> the hour.</p>
                        <p>Half past means <strong>30 minutes</strong> past the hour (half of 60 minutes).</p>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Why "Half"?</strong> An hour has 60 minutes. Half of 60 is 30. When 30 minutes have passed, we're HALFWAY through the hour!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Half Past Times</strong> ⏰</p>
                        <p>At half past, the SHORT hand is <strong>BETWEEN two numbers</strong>!</p>
                        <p>It's moved halfway to the next hour.</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #e1bee7, #ce93d8);">
                            <div class="emoji">🕧</div>
                            <div class="label">Half past 12</div>
                            <div class="detail">12:30<br>Short hand between 12 & 1</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e1bee7, #ce93d8);">
                            <div class="emoji">🕜</div>
                            <div class="label">Half past 1</div>
                            <div class="detail">1:30<br>Short hand between 1 & 2</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e1bee7, #ce93d8);">
                            <div class="emoji">🕝</div>
                            <div class="label">Half past 2</div>
                            <div class="detail">2:30<br>Short hand between 2 & 3</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e1bee7, #ce93d8);">
                            <div class="emoji">🕞</div>
                            <div class="label">Half past 3</div>
                            <div class="detail">3:30<br>Short hand between 3 & 4</div>
                        </div>
                    </div>
                    <div class="info-box remember">
                        <strong>🎯 Half Past Rule:</strong> Long hand on 6 = HALF PAST. Look at the number the short hand just PASSED!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Half Past in Esther's Day!</strong> 🌟</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #ffecb3, #ffe082);">
                            <div class="emoji">🥣</div>
                            <div class="label">Half past 7</div>
                            <div class="detail">7:30 - Breakfast!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #c8e6c9, #a5d6a7);">
                            <div class="emoji">📚</div>
                            <div class="label">Half past 10</div>
                            <div class="detail">10:30 - Morning tea!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #bbdefb, #90caf9);">
                            <div class="emoji">🎨</div>
                            <div class="label">Half past 1</div>
                            <div class="detail">1:30 - Art time!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #ffe0b2, #ffcc80);">
                            <div class="emoji">📺</div>
                            <div class="label">Half past 5</div>
                            <div class="detail">5:30 - TV time!</div>
                        </div>
                    </div>
                `
            },
            {
                type: 'practice',
                content: `
                    <div class="teaching-content">
                        <p><strong>🎯 What Half Past Time Is It?</strong></p>
                    </div>
                    <div class="practice-box">
                        <p style="font-size: 3rem; text-align: center;">🕜</p>
                        <p>The long hand is on 6, the short hand is between 1 and 2. What time is it?</p>
                        <select class="practice-input" id="hp1" style="width:180px">
                            <option value="">Choose...</option>
                            <option value="wrong">1 o'clock</option>
                            <option value="correct">Half past 1</option>
                            <option value="wrong">2 o'clock</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('hp1')">Check</button>
                        <span id="hp1-fb"></span>
                    </div>
                    <div class="practice-box">
                        <p style="font-size: 3rem; text-align: center;">🕡</p>
                        <p>The long hand is on 6, the short hand is between 6 and 7. What time is it?</p>
                        <select class="practice-input" id="hp2" style="width:180px">
                            <option value="">Choose...</option>
                            <option value="wrong">6 o'clock</option>
                            <option value="wrong">7 o'clock</option>
                            <option value="correct">Half past 6</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('hp2')">Check</button>
                        <span id="hp2-fb"></span>
                    </div>
                    <div class="practice-box">
                        <p style="font-size: 3rem; text-align: center;">🕤</p>
                        <p>The long hand is on 6, the short hand is between 9 and 10. What time is it?</p>
                        <select class="practice-input" id="hp3" style="width:180px">
                            <option value="">Choose...</option>
                            <option value="correct">Half past 9</option>
                            <option value="wrong">9 o'clock</option>
                            <option value="wrong">Half past 10</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('hp3')">Check</button>
                        <span id="hp3-fb"></span>
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "When it's half past, where is the LONG hand?", opts: ["On the 12", "On the 3", "On the 6", "On the 9"], ans: 2 },
                    { q: "Half past means how many minutes?", opts: ["15 minutes", "30 minutes", "45 minutes", "60 minutes"], ans: 1 },
                    { q: "🕜 What time is this?", opts: ["1 o'clock", "Half past 1", "Half past 12", "2 o'clock"], ans: 1 },
                    { q: "🕞 What time is this?", opts: ["3 o'clock", "Half past 2", "Half past 3", "4 o'clock"], ans: 2 },
                    { q: "At half past, the short hand is...", opts: ["Exactly on a number", "Between two numbers", "On the 6", "On the 12"], ans: 1 },
                    { q: "What is another way to write half past 4?", opts: ["4:00", "4:15", "4:30", "4:45"], ans: 2 }
                ]
            }
        ]
    },

    // ========== DAY 4: MULTIPLICATION - The 5 Times Table ==========
    {
        id: 4,
        title: "Multiplication - The 5 Times Table",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The 5 Times Table!</strong> ✋</p>
                        <p>Count by 5s - it's easy because you have 5 fingers!</p>
                        <p><strong>5, 10, 15, 20, 25, 30...</strong></p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background:#fff9c4"><div style="font-size:1.5rem; font-weight:bold;">1 × 5</div><div class="label" style="font-size:2rem; color:#f57f17;">= 5</div></div>
                        <div class="visual-card" style="background:#fff9c4"><div style="font-size:1.5rem; font-weight:bold;">2 × 5</div><div class="label" style="font-size:2rem; color:#f57f17;">= 10</div></div>
                        <div class="visual-card" style="background:#fff9c4"><div style="font-size:1.5rem; font-weight:bold;">3 × 5</div><div class="label" style="font-size:2rem; color:#f57f17;">= 15</div></div>
                        <div class="visual-card" style="background:#fff9c4"><div style="font-size:1.5rem; font-weight:bold;">4 × 5</div><div class="label" style="font-size:2rem; color:#f57f17;">= 20</div></div>
                        <div class="visual-card" style="background:#fff9c4"><div style="font-size:1.5rem; font-weight:bold;">5 × 5</div><div class="label" style="font-size:2rem; color:#f57f17;">= 25</div></div>
                        <div class="visual-card" style="background:#fff9c4"><div style="font-size:1.5rem; font-weight:bold;">6 × 5</div><div class="label" style="font-size:2rem; color:#f57f17;">= 30</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Easy Pattern:</strong> The 5 times table ALWAYS ends in 0 or 5!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Use Your Hands!</strong> ✋✋</p>
                        <p>Each hand has 5 fingers - perfect for the 5 times table!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #ffe0b2, #ffcc80);">
                            <div class="emoji">✋</div>
                            <div class="label">1 hand = 5</div>
                            <div class="detail">1 × 5 = 5</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #ffe0b2, #ffcc80);">
                            <div class="emoji">✋✋</div>
                            <div class="label">2 hands = 10</div>
                            <div class="detail">2 × 5 = 10</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #ffe0b2, #ffcc80);">
                            <div class="emoji">✋✋✋</div>
                            <div class="label">3 hands = 15</div>
                            <div class="detail">3 × 5 = 15</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #ffe0b2, #ffcc80);">
                            <div class="emoji">✋✋✋✋</div>
                            <div class="label">4 hands = 20</div>
                            <div class="detail">4 × 5 = 20</div>
                        </div>
                    </div>
                    <div class="info-box example">
                        <strong>💰 Real Life 5s:</strong> 5-cent coins! 4 × 5 cents = 20 cents!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The 5s Pattern</strong> 🔢</p>
                        <p>Look at what happens:</p>
                    </div>
                    <div class="info-box example" style="font-size: 1.2rem;">
                        1 × 5 = <strong>5</strong> (ends in 5)<br>
                        2 × 5 = 1<strong>0</strong> (ends in 0)<br>
                        3 × 5 = 1<strong>5</strong> (ends in 5)<br>
                        4 × 5 = 2<strong>0</strong> (ends in 0)<br>
                        5 × 5 = 2<strong>5</strong> (ends in 5)<br>
                        6 × 5 = 3<strong>0</strong> (ends in 0)
                    </div>
                    <div class="info-box remember">
                        <strong>🎯 Pattern:</strong> Odd numbers × 5 end in <strong>5</strong>. Even numbers × 5 end in <strong>0</strong>!
                    </div>
                `
            },
            {
                type: 'practice',
                content: `
                    <div class="teaching-content">
                        <p><strong>🎯 Solve the 5 Times Table!</strong></p>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">2 × 5 = <input type="number" class="practice-input" data-answer="10" id="f1"></div>
                        <button class="check-btn" onclick="checkPractice('f1')">Check</button>
                        <span id="f1-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">4 × 5 = <input type="number" class="practice-input" data-answer="20" id="f2"></div>
                        <button class="check-btn" onclick="checkPractice('f2')">Check</button>
                        <span id="f2-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">3 × 5 = <input type="number" class="practice-input" data-answer="15" id="f3"></div>
                        <button class="check-btn" onclick="checkPractice('f3')">Check</button>
                        <span id="f3-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">5 × 5 = <input type="number" class="practice-input" data-answer="25" id="f4"></div>
                        <button class="check-btn" onclick="checkPractice('f4')">Check</button>
                        <span id="f4-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">6 × 5 = <input type="number" class="practice-input" data-answer="30" id="f5"></div>
                        <button class="check-btn" onclick="checkPractice('f5')">Check</button>
                        <span id="f5-fb"></span>
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "What is 3 × 5?", opts: ["10", "15", "20", "25"], ans: 1 },
                    { q: "What is 4 × 5?", opts: ["15", "20", "25", "30"], ans: 1 },
                    { q: "The 5 times table always ends in...", opts: ["0 only", "5 only", "0 or 5", "Any number"], ans: 2 },
                    { q: "How many fingers on 3 hands?", opts: ["10", "15", "20", "25"], ans: 1 },
                    { q: "What is 6 × 5?", opts: ["25", "30", "35", "40"], ans: 1 },
                    { q: "5 × 5 = ?", opts: ["20", "25", "30", "35"], ans: 1 }
                ]
            }
        ]
    },

    // ========== DAY 5: TIME - Quarter Past ==========
    {
        id: 5,
        title: "Time - Quarter Past",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>What is Quarter Past?</strong> ⏰</p>
                        <p>Look at the clock - see where it says "Quarter Past" on the right side?</p>
                    </div>
                    <div style="text-align: center; margin: 20px 0;">
                        <img src="lessons/clock.webp" alt="Learning Clock" style="max-width: 300px; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
                    </div>
                    <div class="teaching-content">
                        <p>A clock can be divided into <strong>4 quarters</strong> (like a pizza cut into 4 slices!):</p>
                        <p>Each quarter = <strong>15 minutes</strong></p>
                        <p>When the <strong>LONG hand points to 3</strong>, it's <strong>QUARTER PAST</strong> the hour.</p>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Why "Quarter"?</strong> 60 minutes ÷ 4 = 15 minutes. When 15 minutes pass, you've gone a QUARTER of the way around!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Quarter Past Times</strong> ⏰</p>
                        <p>Long hand on <strong>3</strong> = Quarter Past = <strong>15 minutes</strong></p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #c8e6c9, #a5d6a7);">
                            <div class="emoji">🕐</div>
                            <div class="label">Quarter past 1</div>
                            <div class="detail">1:15<br>Long hand on 3</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #c8e6c9, #a5d6a7);">
                            <div class="emoji">🕑</div>
                            <div class="label">Quarter past 2</div>
                            <div class="detail">2:15<br>Long hand on 3</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #c8e6c9, #a5d6a7);">
                            <div class="emoji">🕓</div>
                            <div class="label">Quarter past 4</div>
                            <div class="detail">4:15<br>Long hand on 3</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #c8e6c9, #a5d6a7);">
                            <div class="emoji">🕗</div>
                            <div class="label">Quarter past 8</div>
                            <div class="detail">8:15<br>Long hand on 3</div>
                        </div>
                    </div>
                    <div class="info-box remember">
                        <strong>🎯 Quarter Past Rule:</strong> Long hand on 3 = QUARTER PAST. Read where the short hand is pointing!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The Clock Pizza! 🍕</strong></p>
                        <p>Think of the clock as a pizza cut into 4 slices:</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3e0, #ffe0b2);">
                            <div class="emoji">12</div>
                            <div class="label">O'Clock</div>
                            <div class="detail">0 minutes<br>Top of pizza</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #c8e6c9, #a5d6a7);">
                            <div class="emoji">3</div>
                            <div class="label">Quarter Past</div>
                            <div class="detail">15 minutes<br>First slice done!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e1bee7, #ce93d8);">
                            <div class="emoji">6</div>
                            <div class="label">Half Past</div>
                            <div class="detail">30 minutes<br>Two slices done!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #bbdefb, #90caf9);">
                            <div class="emoji">9</div>
                            <div class="label">Quarter To</div>
                            <div class="detail">45 minutes<br>Three slices done!</div>
                        </div>
                    </div>
                `
            },
            {
                type: 'practice',
                content: `
                    <div class="teaching-content">
                        <p><strong>🎯 What Quarter Past Time Is It?</strong></p>
                        <p>Remember: Long hand on 3 = Quarter Past!</p>
                    </div>
                    <div class="practice-box">
                        <p>The long hand is on 3, the short hand has just passed 2. What time is it?</p>
                        <select class="practice-input" id="qp1" style="width:180px">
                            <option value="">Choose...</option>
                            <option value="wrong">2 o'clock</option>
                            <option value="correct">Quarter past 2</option>
                            <option value="wrong">Half past 2</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('qp1')">Check</button>
                        <span id="qp1-fb"></span>
                    </div>
                    <div class="practice-box">
                        <p>The long hand is on 3, the short hand has just passed 7. What time is it?</p>
                        <select class="practice-input" id="qp2" style="width:180px">
                            <option value="">Choose...</option>
                            <option value="correct">Quarter past 7</option>
                            <option value="wrong">7 o'clock</option>
                            <option value="wrong">Half past 7</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('qp2')">Check</button>
                        <span id="qp2-fb"></span>
                    </div>
                    <div class="practice-box">
                        <p>What is another way to write quarter past 5?</p>
                        <select class="practice-input" id="qp3" style="width:180px">
                            <option value="">Choose...</option>
                            <option value="wrong">5:00</option>
                            <option value="correct">5:15</option>
                            <option value="wrong">5:30</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('qp3')">Check</button>
                        <span id="qp3-fb"></span>
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "When it's quarter past, where is the LONG hand?", opts: ["On the 12", "On the 3", "On the 6", "On the 9"], ans: 1 },
                    { q: "Quarter past means how many minutes?", opts: ["5 minutes", "15 minutes", "30 minutes", "45 minutes"], ans: 1 },
                    { q: "What is 3:15 in words?", opts: ["3 o'clock", "Quarter past 3", "Half past 3", "Quarter to 3"], ans: 1 },
                    { q: "How many quarters in an hour?", opts: ["2", "3", "4", "5"], ans: 2 },
                    { q: "Quarter past 9 is written as...", opts: ["9:00", "9:15", "9:30", "9:45"], ans: 1 },
                    { q: "Each quarter of an hour is...", opts: ["10 minutes", "15 minutes", "20 minutes", "30 minutes"], ans: 1 }
                ]
            }
        ]
    },

    // ========== DAY 6: MULTIPLICATION - The 10 Times Table ==========
    {
        id: 6,
        title: "Multiplication - The 10 Times Table",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The 10 Times Table - The EASIEST One!</strong> 🔟</p>
                        <p>Just add a <strong>ZERO</strong> to any number!</p>
                        <p><strong>10, 20, 30, 40, 50, 60...</strong></p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background:#e8f5e9"><div style="font-size:1.5rem; font-weight:bold;">1 × 10</div><div class="label" style="font-size:2rem; color:#2e7d32;">= 10</div></div>
                        <div class="visual-card" style="background:#e8f5e9"><div style="font-size:1.5rem; font-weight:bold;">2 × 10</div><div class="label" style="font-size:2rem; color:#2e7d32;">= 20</div></div>
                        <div class="visual-card" style="background:#e8f5e9"><div style="font-size:1.5rem; font-weight:bold;">3 × 10</div><div class="label" style="font-size:2rem; color:#2e7d32;">= 30</div></div>
                        <div class="visual-card" style="background:#e8f5e9"><div style="font-size:1.5rem; font-weight:bold;">4 × 10</div><div class="label" style="font-size:2rem; color:#2e7d32;">= 40</div></div>
                        <div class="visual-card" style="background:#e8f5e9"><div style="font-size:1.5rem; font-weight:bold;">5 × 10</div><div class="label" style="font-size:2rem; color:#2e7d32;">= 50</div></div>
                        <div class="visual-card" style="background:#e8f5e9"><div style="font-size:1.5rem; font-weight:bold;">6 × 10</div><div class="label" style="font-size:2rem; color:#2e7d32;">= 60</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Magic Trick:</strong> To multiply by 10, just write the number and add a 0! <br>7 × 10 = 7 with a 0 = 70!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Count Your Fingers! 🖐️🖐️</strong></p>
                        <p>You have 10 fingers - perfect for the 10 times table!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #e1f5fe, #b3e5fc);">
                            <div class="emoji">🖐️🖐️</div>
                            <div class="label">10 fingers</div>
                            <div class="detail">1 × 10 = 10</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e1f5fe, #b3e5fc);">
                            <div class="emoji">🖐️🖐️🖐️🖐️</div>
                            <div class="label">20 fingers</div>
                            <div class="detail">2 × 10 = 20</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e1f5fe, #b3e5fc);">
                            <div class="emoji">🖐️🖐️🖐️🖐️🖐️🖐️</div>
                            <div class="label">30 fingers</div>
                            <div class="detail">3 × 10 = 30</div>
                        </div>
                    </div>
                    <div class="info-box example">
                        <strong>💰 Real Life 10s:</strong> 10-cent coins! 5 × 10 cents = 50 cents!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The 10s are EVERYWHERE!</strong> 🔢</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff9c4, #fff59d);">
                            <div class="emoji">📦</div>
                            <div class="label">Eggs in a carton</div>
                            <div class="detail">Often 10!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff9c4, #fff59d);">
                            <div class="emoji">🎳</div>
                            <div class="label">Bowling pins</div>
                            <div class="detail">10 pins!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff9c4, #fff59d);">
                            <div class="emoji">💵</div>
                            <div class="label">$10 notes</div>
                            <div class="detail">3 × $10 = $30</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff9c4, #fff59d);">
                            <div class="emoji">🔢</div>
                            <div class="label">Counting to 100</div>
                            <div class="detail">10, 20, 30...</div>
                        </div>
                    </div>
                `
            },
            {
                type: 'practice',
                content: `
                    <div class="teaching-content">
                        <p><strong>🎯 The 10 Times Table - Just Add Zero!</strong></p>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">3 × 10 = <input type="number" class="practice-input" data-answer="30" id="t1"></div>
                        <button class="check-btn" onclick="checkPractice('t1')">Check</button>
                        <span id="t1-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">7 × 10 = <input type="number" class="practice-input" data-answer="70" id="t2"></div>
                        <button class="check-btn" onclick="checkPractice('t2')">Check</button>
                        <span id="t2-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">5 × 10 = <input type="number" class="practice-input" data-answer="50" id="t3"></div>
                        <button class="check-btn" onclick="checkPractice('t3')">Check</button>
                        <span id="t3-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">9 × 10 = <input type="number" class="practice-input" data-answer="90" id="t4"></div>
                        <button class="check-btn" onclick="checkPractice('t4')">Check</button>
                        <span id="t4-fb"></span>
                    </div>
                    <div class="practice-box">
                        <div class="practice-problem">10 × 10 = <input type="number" class="practice-input" data-answer="100" id="t5"></div>
                        <button class="check-btn" onclick="checkPractice('t5')">Check</button>
                        <span id="t5-fb"></span>
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "What is 4 × 10?", opts: ["14", "40", "44", "400"], ans: 1 },
                    { q: "What is 8 × 10?", opts: ["18", "80", "88", "800"], ans: 1 },
                    { q: "To multiply by 10, you...", opts: ["Add 1", "Add 0", "Subtract 10", "Do nothing"], ans: 1 },
                    { q: "What is 6 × 10?", opts: ["16", "60", "66", "600"], ans: 1 },
                    { q: "10 × 10 = ?", opts: ["10", "20", "100", "110"], ans: 2 },
                    { q: "How many fingers on 4 people?", opts: ["20", "30", "40", "50"], ans: 2 }
                ]
            }
        ]
    },

    // ========== DAY 7: TIME - Quarter To ==========
    {
        id: 7,
        title: "Time - Quarter To",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>What is Quarter To?</strong> ⏰</p>
                        <p>Look at the clock - see where it says "Quarter To" on the left side?</p>
                    </div>
                    <div style="text-align: center; margin: 20px 0;">
                        <img src="lessons/clock.webp" alt="Learning Clock" style="max-width: 300px; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
                    </div>
                    <div class="teaching-content">
                        <p>When the <strong>LONG hand points to 9</strong>, it's <strong>QUARTER TO</strong> the NEXT hour.</p>
                        <p>This means there are <strong>15 minutes LEFT</strong> until the next hour.</p>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Think of it this way:</strong> "Quarter TO" means we're almost TO the next hour - just 15 minutes away!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Quarter To Times</strong> ⏰</p>
                        <p>Long hand on <strong>9</strong> = Quarter To = <strong>45 minutes</strong> past (or 15 minutes TO)</p>
                        <p><strong>Important:</strong> We say the NEXT hour!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #bbdefb, #90caf9);">
                            <div class="emoji">🕘</div>
                            <div class="label">Quarter to 10</div>
                            <div class="detail">9:45<br>Almost 10!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #bbdefb, #90caf9);">
                            <div class="emoji">🕚</div>
                            <div class="label">Quarter to 12</div>
                            <div class="detail">11:45<br>Almost 12!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #bbdefb, #90caf9);">
                            <div class="emoji">🕐</div>
                            <div class="label">Quarter to 2</div>
                            <div class="detail">1:45<br>Almost 2!</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #bbdefb, #90caf9);">
                            <div class="emoji">🕓</div>
                            <div class="label">Quarter to 5</div>
                            <div class="detail">4:45<br>Almost 5!</div>
                        </div>
                    </div>
                    <div class="info-box remember">
                        <strong>🎯 Quarter To Rule:</strong> Long hand on 9 = QUARTER TO the NEXT hour!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>All Four Times Together! 🎯</strong></p>
                        <p>Now you know all four main clock positions:</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background: linear-gradient(135deg, #fff3e0, #ffe0b2);">
                            <div class="emoji">12</div>
                            <div class="label">O'Clock</div>
                            <div class="detail">:00</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #c8e6c9, #a5d6a7);">
                            <div class="emoji">3</div>
                            <div class="label">Quarter Past</div>
                            <div class="detail">:15</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #e1bee7, #ce93d8);">
                            <div class="emoji">6</div>
                            <div class="label">Half Past</div>
                            <div class="detail">:30</div>
                        </div>
                        <div class="visual-card" style="background: linear-gradient(135deg, #bbdefb, #90caf9);">
                            <div class="emoji">9</div>
                            <div class="label">Quarter To</div>
                            <div class="detail">:45</div>
                        </div>
                    </div>
                    <div class="info-box example">
                        <strong>🍕 Remember the Pizza!</strong> Four slices = four quarter hours!
                    </div>
                `
            },
            {
                type: 'practice',
                content: `
                    <div class="teaching-content">
                        <p><strong>🎯 What Quarter To Time Is It?</strong></p>
                        <p>Remember: Long hand on 9 = Quarter To the NEXT hour!</p>
                    </div>
                    <div class="practice-box">
                        <p>The long hand is on 9, the short hand is almost at 3. What time is it?</p>
                        <select class="practice-input" id="qt1" style="width:180px">
                            <option value="">Choose...</option>
                            <option value="wrong">Quarter past 2</option>
                            <option value="wrong">Half past 2</option>
                            <option value="correct">Quarter to 3</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('qt1')">Check</button>
                        <span id="qt1-fb"></span>
                    </div>
                    <div class="practice-box">
                        <p>The long hand is on 9, the short hand is almost at 8. What time is it?</p>
                        <select class="practice-input" id="qt2" style="width:180px">
                            <option value="">Choose...</option>
                            <option value="wrong">8 o'clock</option>
                            <option value="correct">Quarter to 8</option>
                            <option value="wrong">Quarter past 8</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('qt2')">Check</button>
                        <span id="qt2-fb"></span>
                    </div>
                    <div class="practice-box">
                        <p>What is another way to write quarter to 6?</p>
                        <select class="practice-input" id="qt3" style="width:180px">
                            <option value="">Choose...</option>
                            <option value="wrong">6:15</option>
                            <option value="wrong">6:30</option>
                            <option value="correct">5:45</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('qt3')">Check</button>
                        <span id="qt3-fb"></span>
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "When it's quarter to, where is the LONG hand?", opts: ["On the 12", "On the 3", "On the 6", "On the 9"], ans: 3 },
                    { q: "Quarter to means how many minutes TO the hour?", opts: ["5 minutes", "15 minutes", "30 minutes", "45 minutes"], ans: 1 },
                    { q: "Quarter to 4 is written as...", opts: ["3:15", "3:30", "3:45", "4:45"], ans: 2 },
                    { q: "The long hand is on 9, short hand almost at 12. What time?", opts: ["Quarter past 11", "Half past 11", "Quarter to 12", "12 o'clock"], ans: 2 },
                    { q: "What is 7:45 in words?", opts: ["Quarter past 7", "Half past 7", "Quarter to 7", "Quarter to 8"], ans: 3 },
                    { q: "Quarter to tells us we're almost at the...", opts: ["Same hour", "Previous hour", "Next hour", "Lunchtime"], ans: 2 }
                ]
            }
        ]
    }
];
// ============ ENGLISH LESSONS ============
const ENGLISH_LESSONS = [
    {
        id: 1,
        title: "Nouns - Naming Words",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>What is a NOUN?</strong></p>
                        <p>A noun is a <strong>naming word</strong>. It's the name of a person, place, thing, or animal!</p>
                        <p>👤 <strong>Person:</strong> girl, teacher, Esther, mum</p>
                        <p>📍 <strong>Place:</strong> school, park, Australia, beach</p>
                        <p>📦 <strong>Thing:</strong> book, table, pencil, computer</p>
                        <p>🐕 <strong>Animal:</strong> dog, kangaroo, bird, fish</p>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Tip:</strong> If you can put "the" or "a" in front of a word, it's probably a noun!<br>
                        "the dog" ✓ "the book" ✓ "the running" ✗
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Common Nouns vs Proper Nouns</strong></p>
                        <p>📝 <strong>Common nouns</strong> are general names: dog, city, day</p>
                        <p>⭐ <strong>Proper nouns</strong> are SPECIFIC names and start with a CAPITAL letter!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card">
                            <div class="emoji">🐕</div>
                            <div class="label">Common: dog</div>
                            <div class="detail">Proper: Max</div>
                        </div>
                        <div class="visual-card">
                            <div class="emoji">🏙️</div>
                            <div class="label">Common: city</div>
                            <div class="detail">Proper: Sydney</div>
                        </div>
                        <div class="visual-card">
                            <div class="emoji">📅</div>
                            <div class="label">Common: day</div>
                            <div class="detail">Proper: Monday</div>
                        </div>
                        <div class="visual-card">
                            <div class="emoji">👧</div>
                            <div class="label">Common: girl</div>
                            <div class="detail">Proper: Esther</div>
                        </div>
                    </div>
                `
            },
            {
                type: 'activity',
                content: `
                    <div class="activity-box">
                        <h3>🎯 Find the Nouns!</h3>
                        <p>Read this sentence and click on all the NOUNS:</p>
                        <p style="font-size: 1.2rem; margin: 15px 0;">
                            <span class="word-click" data-noun="false">The</span>
                            <span class="word-click" data-noun="true">girl</span>
                            <span class="word-click" data-noun="false">went</span>
                            <span class="word-click" data-noun="false">to</span>
                            <span class="word-click" data-noun="false">the</span>
                            <span class="word-click" data-noun="true">park</span>
                            <span class="word-click" data-noun="false">with</span>
                            <span class="word-click" data-noun="false">her</span>
                            <span class="word-click" data-noun="true">dog</span>
                        </p>
                        <div class="info-box tip">
                            <strong>💡 Hint:</strong> There are 3 nouns in this sentence! Look for the naming words.
                        </div>
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "What is a noun?", opts: ["An action word", "A naming word", "A describing word", "A joining word"], ans: 1 },
                    { q: "Which word is a NOUN?", opts: ["quickly", "happy", "beautiful", "book"], ans: 3 },
                    { q: "Which is a PROPER noun? (capital letter)", opts: ["dog", "city", "Australia", "book"], ans: 2 },
                    { q: "What type of noun is 'beach'?", opts: ["Proper noun", "Common noun", "Not a noun", "Verb"], ans: 1 },
                    { q: "Which sentence has 2 nouns?", opts: ["The cat sleeps.", "Run fast now!", "I am happy.", "She plays well."], ans: 0 },
                    { q: "What type is 'Monday'?", opts: ["Common noun", "Proper noun", "Verb", "Adjective"], ans: 1 },
                    { q: "Nouns are names of...", opts: ["Actions only", "Describing words", "People, places, things", "Feelings only"], ans: 2 }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Verbs - Action Words",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>What is a VERB?</strong></p>
                        <p>A verb is an <strong>action word</strong> - it tells us what someone or something DOES!</p>
                        <p>🏃 <strong>Actions:</strong> run, jump, eat, sleep, read, write</p>
                        <p>💭 <strong>Thinking:</strong> think, know, believe, remember</p>
                        <p>❤️ <strong>Feeling:</strong> love, like, want, hope</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🏃</div><div class="label">run</div></div>
                        <div class="visual-card"><div class="emoji">🦘</div><div class="label">jump</div></div>
                        <div class="visual-card"><div class="emoji">🍽️</div><div class="label">eat</div></div>
                        <div class="visual-card"><div class="emoji">😴</div><div class="label">sleep</div></div>
                        <div class="visual-card"><div class="emoji">📖</div><div class="label">read</div></div>
                        <div class="visual-card"><div class="emoji">✏️</div><div class="label">write</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Every sentence needs a VERB!</strong></p>
                        <p>The verb tells us what is happening in the sentence.</p>
                    </div>
                    <div class="info-box example">
                        <strong>Examples:</strong><br>
                        The dog <strong>barks</strong>. (What does the dog do? Barks!)<br>
                        Esther <strong>reads</strong> a book. (What does Esther do? Reads!)<br>
                        The bird <strong>flew</strong> away. (What did the bird do? Flew!)
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Tip:</strong> To find the verb, ask "What is happening?" or "What did they do?"
                    </div>
                `
            },
            {
                type: 'practice',
                content: `
                    <div class="teaching-content">
                        <p>Fill in the missing VERB in each sentence:</p>
                    </div>
                    <div class="practice-box">
                        <p>The cat _______ on the mat. (sits/red/big)</p>
                        <select class="practice-input" id="v1" style="width:120px">
                            <option value="">Choose...</option>
                            <option value="wrong">red</option>
                            <option value="correct">sits</option>
                            <option value="wrong">big</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('v1')">Check</button>
                        <span id="v1-fb"></span>
                    </div>
                    <div class="practice-box">
                        <p>Birds _______ in the sky. (blue/fly/tree)</p>
                        <select class="practice-input" id="v2" style="width:120px">
                            <option value="">Choose...</option>
                            <option value="wrong">blue</option>
                            <option value="correct">fly</option>
                            <option value="wrong">tree</option>
                        </select>
                        <button class="check-btn" onclick="checkSelect('v2')">Check</button>
                        <span id="v2-fb"></span>
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "Which word is a VERB?", opts: ["happy", "jump", "dog", "quickly"], ans: 1 },
                    { q: "Find the verb: 'The girl dances.'", opts: ["The", "girl", "dances", "None"], ans: 2 },
                    { q: "Which is an action word?", opts: ["beautiful", "slowly", "swimming", "blue"], ans: 2 },
                    { q: "Every sentence needs a...", opts: ["Noun only", "Verb", "Number", "Colour"], ans: 1 },
                    { q: "Find the verb: 'I love pizza.'", opts: ["I", "love", "pizza", "None"], ans: 1 },
                    { q: "'Think' is a verb because...", opts: ["It's a name", "It's an action (brain action!)", "It's a describing word", "It's a place"], ans: 1 }
                ]
            }
        ]
    }
];
// ============ SCIENCE LESSONS ============
const SCIENCE_LESSONS = [
    {
        id: 1,
        title: "The Solar System",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Our Solar System!</strong> 🌌</p>
                        <p>We live on planet <strong>Earth</strong>, which orbits (goes around) the <strong>Sun</strong>.</p>
                        <p>The Sun is a <strong>STAR</strong> - a giant ball of hot, burning gas!</p>
                        <p>There are <strong>8 planets</strong> in our solar system.</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">☀️</div><div class="label">The Sun</div><div class="detail">Our star!</div></div>
                        <div class="visual-card"><div class="emoji">🌍</div><div class="label">Earth</div><div class="detail">Our home</div></div>
                        <div class="visual-card"><div class="emoji">🌙</div><div class="label">Moon</div><div class="detail">Orbits Earth</div></div>
                        <div class="visual-card"><div class="emoji">⭐</div><div class="label">8 Planets</div><div class="detail">Around the Sun</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The 8 Planets (in order from the Sun)</strong> 🪐</p>
                        <p>Remember: <strong>My Very Excited Mum Just Served Us Nachos!</strong></p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🔴</div><div class="label">Mercury</div><div class="detail">Smallest, closest</div></div>
                        <div class="visual-card"><div class="emoji">🟡</div><div class="label">Venus</div><div class="detail">Hottest!</div></div>
                        <div class="visual-card"><div class="emoji">🌍</div><div class="label">Earth</div><div class="detail">Our home!</div></div>
                        <div class="visual-card"><div class="emoji">🔴</div><div class="label">Mars</div><div class="detail">The red planet</div></div>
                        <div class="visual-card"><div class="emoji">🟤</div><div class="label">Jupiter</div><div class="detail">BIGGEST!</div></div>
                        <div class="visual-card"><div class="emoji">🪐</div><div class="label">Saturn</div><div class="detail">Has rings!</div></div>
                        <div class="visual-card"><div class="emoji">🔵</div><div class="label">Uranus</div><div class="detail">Tilted sideways</div></div>
                        <div class="visual-card"><div class="emoji">💙</div><div class="label">Neptune</div><div class="detail">Cold & blue</div></div>
                    </div>
                    <div class="info-box remember">
                        <strong>💡 Memory trick:</strong> My Very Excited Mum Just Served Us Nachos = Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Planet Facts!</strong> 🌟</p>
                        <p>🪐 <strong>Jupiter</strong> is the BIGGEST planet - you could fit 1,300 Earths inside it!</p>
                        <p>🔴 <strong>Mercury</strong> is the SMALLEST planet</p>
                        <p>🪐 <strong>Saturn</strong> has beautiful RINGS made of ice and rock</p>
                        <p>🔴 <strong>Mars</strong> is called the RED planet - robots have landed there!</p>
                    </div>
                    <div class="info-box tip">
                        <strong>🌍 Special Earth:</strong> Earth is the only planet we know of with LIFE! We have water, air, and just the right temperature.
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "How many planets are in our solar system?", opts: ["6", "7", "8", "9"], ans: 2 },
                    { q: "What is the Sun?", opts: ["A planet", "A moon", "A star", "A comet"], ans: 2 },
                    { q: "Which planet is BIGGEST?", opts: ["Earth", "Mars", "Saturn", "Jupiter"], ans: 3 },
                    { q: "Which planet has rings?", opts: ["Mars", "Saturn", "Venus", "Earth"], ans: 1 },
                    { q: "Which planet do we live on?", opts: ["Mars", "Venus", "Jupiter", "Earth"], ans: 3 },
                    { q: "Which planet is closest to the Sun?", opts: ["Venus", "Mercury", "Earth", "Mars"], ans: 1 }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "The Human Body",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Your Amazing Body!</strong> 🫀</p>
                        <p>Your body is like an incredible machine with many parts working together!</p>
                        <p>Let's learn about the main <strong>organs</strong> inside you.</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🧠</div><div class="label">Brain</div><div class="detail">Control centre</div></div>
                        <div class="visual-card"><div class="emoji">🫀</div><div class="label">Heart</div><div class="detail">Pumps blood</div></div>
                        <div class="visual-card"><div class="emoji">🫁</div><div class="label">Lungs</div><div class="detail">Breathing</div></div>
                        <div class="visual-card"><div class="emoji">🦴</div><div class="label">Bones</div><div class="detail">206 of them!</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Your Brain 🧠</strong></p>
                        <p>Your brain is the BOSS of your body!</p>
                        <p>It controls EVERYTHING - thinking, moving, feeling, remembering.</p>
                        <p>Your brain sends messages through <strong>nerves</strong> to every part of your body.</p>
                    </div>
                    <div class="info-box example">
                        <strong>Your brain helps you:</strong><br>
                        💭 Think and learn<br>
                        👀 See and hear<br>
                        🏃 Move your body<br>
                        😊 Feel emotions<br>
                        💤 Dream when you sleep!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Your Heart & Lungs 🫀🫁</strong></p>
                        <p><strong>Heart:</strong> Your heart pumps BLOOD around your body. It beats about 100,000 times a day!</p>
                        <p><strong>Lungs:</strong> Your lungs help you BREATHE. They take in oxygen and push out carbon dioxide.</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🫀</div><div class="label">Heart</div><div class="detail">Size of your fist!</div></div>
                        <div class="visual-card"><div class="emoji">🩸</div><div class="label">Blood</div><div class="detail">Carries oxygen</div></div>
                        <div class="visual-card"><div class="emoji">🫁</div><div class="label">2 Lungs</div><div class="detail">Left & right</div></div>
                        <div class="visual-card"><div class="emoji">💨</div><div class="label">Breathing</div><div class="detail">In and out</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Try this:</strong> Put your hand on your chest and feel your heartbeat! It speeds up when you exercise.
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Your Skeleton 🦴</strong></p>
                        <p>You have <strong>206 bones</strong> that make up your skeleton!</p>
                        <p>Bones protect your organs and help you move.</p>
                        <p>Your skull protects your brain, and your ribs protect your heart and lungs.</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">💀</div><div class="label">Skull</div><div class="detail">Protects brain</div></div>
                        <div class="visual-card"><div class="emoji">🦴</div><div class="label">Ribs</div><div class="detail">Protect heart</div></div>
                        <div class="visual-card"><div class="emoji">🦵</div><div class="label">Leg bones</div><div class="detail">Help you walk</div></div>
                        <div class="visual-card"><div class="emoji">🤚</div><div class="label">Hand bones</div><div class="detail">27 in each hand!</div></div>
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "What does your brain do?", opts: ["Pumps blood", "Controls everything", "Helps you breathe", "Digests food"], ans: 1 },
                    { q: "What does your heart do?", opts: ["Think", "Breathe", "Pump blood", "Move bones"], ans: 2 },
                    { q: "How many bones do you have?", opts: ["106", "206", "306", "50"], ans: 1 },
                    { q: "What do lungs help you do?", opts: ["Think", "Breathe", "Pump blood", "Walk"], ans: 1 },
                    { q: "What protects your brain?", opts: ["Ribs", "Heart", "Skull", "Lungs"], ans: 2 },
                    { q: "How many times does your heart beat per day?", opts: ["About 100", "About 1,000", "About 100,000", "About 10"], ans: 2 }
                ]
            }
        ]
    }
];
// ============ GEOGRAPHY LESSONS ============
const GEOGRAPHY_LESSONS = [
    {
        id: 1,
        title: "Continents and Oceans",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Our Earth has 7 CONTINENTS!</strong> 🌍</p>
                        <p>Continents are huge pieces of land. From BIGGEST to smallest:</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🐼</div><div class="label">1. Asia</div><div class="detail">BIGGEST!</div></div>
                        <div class="visual-card"><div class="emoji">🦁</div><div class="label">2. Africa</div><div class="detail">Lions & elephants</div></div>
                        <div class="visual-card"><div class="emoji">🦅</div><div class="label">3. N. America</div><div class="detail">USA & Canada</div></div>
                        <div class="visual-card"><div class="emoji">🦜</div><div class="label">4. S. America</div><div class="detail">Amazon!</div></div>
                        <div class="visual-card"><div class="emoji">🐧</div><div class="label">5. Antarctica</div><div class="detail">Frozen!</div></div>
                        <div class="visual-card"><div class="emoji">🏰</div><div class="label">6. Europe</div><div class="detail">Castles</div></div>
                        <div class="visual-card"><div class="emoji">🦘</div><div class="label">7. Australia</div><div class="detail">OUR HOME!</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Our Earth has 5 OCEANS!</strong> 🌊</p>
                        <p>Oceans are huge bodies of salt water. From BIGGEST to smallest:</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🌊</div><div class="label">1. Pacific</div><div class="detail">BIGGEST!</div></div>
                        <div class="visual-card"><div class="emoji">🌊</div><div class="label">2. Atlantic</div><div class="detail">In the middle</div></div>
                        <div class="visual-card"><div class="emoji">🌊</div><div class="label">3. Indian</div><div class="detail">West of Australia</div></div>
                        <div class="visual-card"><div class="emoji">🧊</div><div class="label">4. Southern</div><div class="detail">Around Antarctica</div></div>
                        <div class="visual-card"><div class="emoji">❄️</div><div class="label">5. Arctic</div><div class="detail">At the top!</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>Fun Fact:</strong> About 70% of Earth is covered in water - that's why it looks blue from space!
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "How many continents are there?", opts: ["5", "6", "7", "8"], ans: 2 },
                    { q: "Which is the BIGGEST continent?", opts: ["Africa", "Australia", "Asia", "Europe"], ans: 2 },
                    { q: "Which continent do we live on?", opts: ["Asia", "Europe", "Africa", "Australia"], ans: 3 },
                    { q: "How many oceans are there?", opts: ["3", "4", "5", "6"], ans: 2 },
                    { q: "Which is the BIGGEST ocean?", opts: ["Atlantic", "Indian", "Pacific", "Arctic"], ans: 2 },
                    { q: "Which ocean is near Australia?", opts: ["Arctic", "Atlantic", "Pacific & Indian", "Southern only"], ans: 2 }
                ]
            }
        ]
    }
];
// ============ HISTORY LESSONS ============
const HISTORY_LESSONS = [
    {
        id: 1,
        title: "Ancient Egypt",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Welcome to Ancient Egypt!</strong> 🏺</p>
                        <p>About <strong>5,000 years ago</strong>, one of the world's greatest civilisations lived along the <strong>Nile River</strong> in Egypt.</p>
                        <p>They built amazing things that still exist today!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🔺</div><div class="label">Pyramids</div><div class="detail">Giant tombs</div></div>
                        <div class="visual-card"><div class="emoji">🦁</div><div class="label">Sphinx</div><div class="detail">Lion with human head</div></div>
                        <div class="visual-card"><div class="emoji">👑</div><div class="label">Pharaohs</div><div class="detail">Egyptian kings</div></div>
                        <div class="visual-card"><div class="emoji">🏞️</div><div class="label">Nile River</div><div class="detail">Life source!</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The Great Pyramids</strong> 🔺</p>
                        <p>The pyramids are <strong>HUGE</strong> stone buildings - some are taller than a 40-story building!</p>
                        <p>They were built as <strong>tombs</strong> (special graves) for the Pharaohs (Egyptian kings).</p>
                        <p>The Great Pyramid of Giza took about <strong>20 years</strong> to build using over 2 million stone blocks!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🔺</div><div class="label">Pyramids</div><div class="detail">Giant tombs</div></div>
                        <div class="visual-card"><div class="emoji">🪨</div><div class="label">2 million+</div><div class="detail">Stone blocks</div></div>
                        <div class="visual-card"><div class="emoji">📅</div><div class="label">20 years</div><div class="detail">To build</div></div>
                        <div class="visual-card"><div class="emoji">👑</div><div class="label">For Pharaohs</div><div class="detail">Egyptian kings</div></div>
                    </div>
                    <div class="info-box remember">
                        <strong>💡 Amazing Fact:</strong> The pyramids are over 4,500 years old and are still standing! They're one of the Seven Wonders of the Ancient World.
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Pharaohs - The Egyptian Kings</strong> 👑</p>
                        <p>Pharaohs were the <strong>rulers</strong> of Ancient Egypt. People believed they were living gods!</p>
                        <p>The most famous pharaoh is <strong>King Tutankhamun</strong> (King Tut). He became pharaoh when he was only <strong>9 years old!</strong></p>
                        <p>When pharaohs died, they were buried with gold, jewels, and treasures for the afterlife.</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">👑</div><div class="label">Pharaoh</div><div class="detail">King of Egypt</div></div>
                        <div class="visual-card"><div class="emoji">🎭</div><div class="label">Gold Mask</div><div class="detail">King Tut's mask</div></div>
                        <div class="visual-card"><div class="emoji">9️⃣</div><div class="label">9 years old</div><div class="detail">When Tut became king!</div></div>
                        <div class="visual-card"><div class="emoji">💎</div><div class="label">Treasures</div><div class="detail">Buried with them</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Mummies - Preserved Bodies</strong> 🧟</p>
                        <p>Ancient Egyptians believed in life after death. They preserved dead bodies so the person could live again!</p>
                        <p>A <strong>mummy</strong> is a body wrapped in special cloth bandages.</p>
                        <p>The body was placed in a beautiful painted coffin called a <strong>sarcophagus</strong>.</p>
                    </div>
                    <div class="info-box example">
                        <strong>How they made a mummy:</strong><br>
                        1️⃣ Remove the organs (kept in special jars)<br>
                        2️⃣ Dry the body with special salt for 40 days<br>
                        3️⃣ Wrap in linen bandages<br>
                        4️⃣ Place in a decorated coffin
                    </div>
                    <div class="info-box tip">
                        <strong>🐱 Fun Fact:</strong> Egyptians also made mummies of cats, dogs, and even crocodiles! They loved their pets so much they wanted them in the afterlife too!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Hieroglyphics - Picture Writing</strong> ✍️</p>
                        <p>Ancient Egyptians didn't use letters like we do. They used <strong>hieroglyphics</strong> - little pictures!</p>
                        <p>Each picture stood for a sound or a word.</p>
                        <p>There were over <strong>700 different symbols!</strong></p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🦅</div><div class="label">Eagle</div><div class="detail">= "A" sound</div></div>
                        <div class="visual-card"><div class="emoji">🦁</div><div class="label">Lion</div><div class="detail">= "L" sound</div></div>
                        <div class="visual-card"><div class="emoji">🌊</div><div class="label">Water</div><div class="detail">= "N" sound</div></div>
                        <div class="visual-card"><div class="emoji">👁️</div><div class="label">Eye</div><div class="detail">= protection</div></div>
                    </div>
                    <div class="info-box remember">
                        <strong>💡 The Sphinx:</strong> The Sphinx is a huge statue with a lion's body and a human head. It guards the pyramids and is over 4,500 years old!
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "What were the pyramids built for?", opts: ["Schools", "Tombs for Pharaohs", "Shops", "Farms"], ans: 1 },
                    { q: "Who was King Tut?", opts: ["A mummy maker", "A pyramid builder", "A famous Pharaoh", "A cat"], ans: 2 },
                    { q: "What is a mummy?", opts: ["A type of food", "A wrapped preserved body", "A pet cat", "A pyramid"], ans: 1 },
                    { q: "What are hieroglyphics?", opts: ["Mummies", "Picture writing", "Pyramids", "Rivers"], ans: 1 },
                    { q: "What river flows through Egypt?", opts: ["Amazon", "Thames", "Nile", "Murray"], ans: 2 },
                    { q: "How old was King Tut when he became Pharaoh?", opts: ["5 years old", "9 years old", "20 years old", "50 years old"], ans: 1 }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Aboriginal Australia - First Australians",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The First Australians</strong> 🦘</p>
                        <p>Aboriginal Australians are the <strong>FIRST people</strong> to live in Australia.</p>
                        <p>They have been here for over <strong>65,000 years!</strong> That makes their culture the OLDEST living culture on Earth.</p>
                        <p>Long before the pyramids were built, Aboriginal people were already living in Australia!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🦘</div><div class="label">First People</div><div class="detail">65,000+ years</div></div>
                        <div class="visual-card"><div class="emoji">🎨</div><div class="label">Dot Art</div><div class="detail">Beautiful paintings</div></div>
                        <div class="visual-card"><div class="emoji">🪃</div><div class="label">Boomerang</div><div class="detail">Hunting tool</div></div>
                        <div class="visual-card"><div class="emoji">🌟</div><div class="label">Dreamtime</div><div class="detail">Creation stories</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>🗺️ Look at the map!</strong><br>
                        Aboriginal people have been in Australia for 65,000+ years. That's about 60,000 years before the pyramids were built!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The Dreamtime</strong> ✨</p>
                        <p>Aboriginal people believe in the <strong>Dreamtime</strong> (or Dreaming).</p>
                        <p>This is the time when ancestor spirits created the land, animals, plants, and people.</p>
                        <p>These stories have been passed down for <strong>thousands of generations!</strong></p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🌟</div><div class="label">Dreamtime</div><div class="detail">Creation stories</div></div>
                        <div class="visual-card"><div class="emoji">🐍</div><div class="label">Rainbow Serpent</div><div class="detail">Created rivers</div></div>
                        <div class="visual-card"><div class="emoji">🎵</div><div class="label">Songlines</div><div class="detail">Story paths</div></div>
                        <div class="visual-card"><div class="emoji">👴</div><div class="label">Elders</div><div class="detail">Share knowledge</div></div>
                    </div>
                    <div class="info-box remember">
                        <strong>💡 Amazing!</strong> Dreamtime stories are some of the oldest stories still told today - passed from grandparents to grandchildren for over 2,000 generations!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Uluru - A Sacred Place</strong> 🪨</p>
                        <p><strong>Uluru</strong> is a giant red rock in the middle of Australia.</p>
                        <p>It is one of the most <strong>sacred (special and holy)</strong> places for Aboriginal people.</p>
                        <p>Uluru is about <strong>550 million years old</strong> and stands 348 metres tall!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🪨</div><div class="label">Uluru</div><div class="detail">Sacred rock</div></div>
                        <div class="visual-card"><div class="emoji">📏</div><div class="label">348m tall</div><div class="detail">Very big!</div></div>
                        <div class="visual-card"><div class="emoji">🔴</div><div class="label">Red colour</div><div class="detail">Iron in rock</div></div>
                        <div class="visual-card"><div class="emoji">🙏</div><div class="label">Sacred site</div><div class="detail">Very special</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>🌅 Fun Fact:</strong> Uluru changes colour during the day! At sunrise and sunset it glows bright red and orange.
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Aboriginal Art & Tools</strong> 🎨</p>
                        <p>Aboriginal people created amazing <strong>dot paintings</strong> using natural colours from the earth.</p>
                        <p>They also made clever tools:</p>
                        <p>🪃 <strong>Boomerang</strong> - for hunting (some come back when thrown!)</p>
                        <p>🪓 <strong>Stone axes</strong> - for cutting wood</p>
                        <p>🎣 <strong>Spears & fishing tools</strong> - for catching food</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🎨</div><div class="label">Dot Paintings</div><div class="detail">Tell stories</div></div>
                        <div class="visual-card"><div class="emoji">🪃</div><div class="label">Boomerang</div><div class="detail">For hunting</div></div>
                        <div class="visual-card"><div class="emoji">🪓</div><div class="label">Stone Axe</div><div class="detail">For cutting</div></div>
                        <div class="visual-card"><div class="emoji">🖼️</div><div class="label">Rock Art</div><div class="detail">On cave walls</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>The Aboriginal Flag</strong> 🖤💛❤️</p>
                        <p>The Aboriginal flag has three important parts:</p>
                        <p>⬛ <strong>Black</strong> = Aboriginal people</p>
                        <p>🟡 <strong>Yellow circle</strong> = The sun, giver of life</p>
                        <p>🟥 <strong>Red</strong> = The red earth and ochre used in ceremonies</p>
                    </div>
                    <div class="info-box example">
                        <strong>Respecting Culture:</strong><br>
                        • We should always respect Aboriginal sacred sites<br>
                        • Their knowledge of the land helped them survive for 65,000+ years<br>
                        • They are the Traditional Owners of this land<br>
                        • We can learn from their deep connection to nature
                    </div>
                    <div class="info-box remember">
                        <strong>💡 Remember:</strong> Aboriginal Australians have the oldest continuous culture on Earth. Their stories, art, and knowledge are incredibly special and important!
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "How long have Aboriginal people lived in Australia?", opts: ["1,000 years", "10,000 years", "65,000+ years", "100 years"], ans: 2 },
                    { q: "What is the Dreamtime?", opts: ["Bedtime", "Creation stories", "A TV show", "A type of food"], ans: 1 },
                    { q: "What is Uluru?", opts: ["A river", "A sacred red rock", "A city", "An animal"], ans: 1 },
                    { q: "What is a boomerang used for?", opts: ["Cooking", "Hunting", "Swimming", "Writing"], ans: 1 },
                    { q: "What does the yellow circle on the Aboriginal flag represent?", opts: ["The moon", "The sun", "A ball", "A coin"], ans: 1 },
                    { q: "Aboriginal Australians have the _____ living culture on Earth.", opts: ["Newest", "Smallest", "Oldest", "Loudest"], ans: 2 }
                ]
            }
        ]
    }
];
// ============ ART LESSONS ============
const ART_LESSONS = [
    {
        id: 1,
        title: "Colours - Primary & Secondary",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Primary Colours</strong> 🎨</p>
                        <p>There are THREE <strong>primary colours</strong>:</p>
                        <p>These are special because you CANNOT make them by mixing other colours!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background:#ff4444;color:white"><div class="emoji">🔴</div><div class="label">RED</div><div class="detail">Primary</div></div>
                        <div class="visual-card" style="background:#4444ff;color:white"><div class="emoji">🔵</div><div class="label">BLUE</div><div class="detail">Primary</div></div>
                        <div class="visual-card" style="background:#ffff44"><div class="emoji">🟡</div><div class="label">YELLOW</div><div class="detail">Primary</div></div>
                    </div>
                    <div class="info-box remember">
                        <strong>💡 Remember:</strong> Red, Blue, Yellow = PRIMARY colours. You need these to make all other colours!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Secondary Colours</strong> 🌈</p>
                        <p>Mix TWO primary colours to make a <strong>secondary colour</strong>!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background:#ff8800;color:white"><div class="emoji">🟠</div><div class="label">ORANGE</div><div class="detail">Red + Yellow</div></div>
                        <div class="visual-card" style="background:#44aa44;color:white"><div class="emoji">🟢</div><div class="label">GREEN</div><div class="detail">Blue + Yellow</div></div>
                        <div class="visual-card" style="background:#aa44aa;color:white"><div class="emoji">🟣</div><div class="label">PURPLE</div><div class="detail">Red + Blue</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>🎨 Mixing Magic:</strong><br>
                        🔴 + 🟡 = 🟠 Orange<br>
                        🔵 + 🟡 = 🟢 Green<br>
                        🔴 + 🔵 = 🟣 Purple
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Warm & Cool Colours</strong> 🔥❄️</p>
                        <p>Colours can feel WARM or COOL!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card" style="background:#ff6644;color:white"><div class="emoji">🔥</div><div class="label">WARM</div><div class="detail">Red, Orange, Yellow</div></div>
                        <div class="visual-card" style="background:#4488ff;color:white"><div class="emoji">❄️</div><div class="label">COOL</div><div class="detail">Blue, Green, Purple</div></div>
                    </div>
                    <div class="info-box example">
                        <strong>Warm colours</strong> remind us of fire, sun, heat 🔥<br>
                        <strong>Cool colours</strong> remind us of water, ice, sky ❄️
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "Which are the THREE primary colours?", opts: ["Orange, Green, Purple", "Red, Blue, Yellow", "Pink, Brown, Black", "Red, Green, Blue"], ans: 1 },
                    { q: "What do you get when you mix red + yellow?", opts: ["Green", "Purple", "Orange", "Brown"], ans: 2 },
                    { q: "What do you get when you mix blue + yellow?", opts: ["Orange", "Green", "Purple", "Red"], ans: 1 },
                    { q: "Which is a WARM colour?", opts: ["Blue", "Green", "Orange", "Purple"], ans: 2 },
                    { q: "Which is a COOL colour?", opts: ["Red", "Yellow", "Orange", "Blue"], ans: 3 },
                    { q: "What do you mix to make purple?", opts: ["Red + Yellow", "Blue + Yellow", "Red + Blue", "All three"], ans: 2 }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Lines & Shapes in Art",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Types of Lines</strong> ✏️</p>
                        <p>Artists use different <strong>lines</strong> to create feelings in art!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">➖</div><div class="label">Horizontal</div><div class="detail">Calm, peaceful</div></div>
                        <div class="visual-card"><div class="emoji">|</div><div class="label">Vertical</div><div class="detail">Strong, tall</div></div>
                        <div class="visual-card"><div class="emoji">⟋</div><div class="label">Diagonal</div><div class="detail">Movement, action</div></div>
                        <div class="visual-card"><div class="emoji">〰️</div><div class="label">Wavy</div><div class="detail">Flowing, water</div></div>
                        <div class="visual-card"><div class="emoji">⚡</div><div class="label">Zigzag</div><div class="detail">Exciting, energy</div></div>
                        <div class="visual-card"><div class="emoji">🌀</div><div class="label">Spiral</div><div class="detail">Spinning, fun</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Basic Shapes</strong> 🔷</p>
                        <p>All drawings start with simple shapes!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">⭕</div><div class="label">Circle</div><div class="detail">Round, no corners</div></div>
                        <div class="visual-card"><div class="emoji">⬜</div><div class="label">Square</div><div class="detail">4 equal sides</div></div>
                        <div class="visual-card"><div class="emoji">▬</div><div class="label">Rectangle</div><div class="detail">4 sides, 2 long</div></div>
                        <div class="visual-card"><div class="emoji">🔺</div><div class="label">Triangle</div><div class="detail">3 sides</div></div>
                        <div class="visual-card"><div class="emoji">⬭</div><div class="label">Oval</div><div class="detail">Stretched circle</div></div>
                        <div class="visual-card"><div class="emoji">💎</div><div class="label">Diamond</div><div class="detail">Tilted square</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Drawing tip:</strong> You can draw almost ANYTHING using circles, squares, and triangles! A house = square + triangle. A person = circles + rectangles!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Shapes in Real Life</strong> 🏠</p>
                        <p>Look around - shapes are EVERYWHERE!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">☀️</div><div class="label">Sun</div><div class="detail">Circle</div></div>
                        <div class="visual-card"><div class="emoji">🏠</div><div class="label">House</div><div class="detail">Square + Triangle</div></div>
                        <div class="visual-card"><div class="emoji">🌲</div><div class="label">Tree</div><div class="detail">Triangle + Rectangle</div></div>
                        <div class="visual-card"><div class="emoji">🚗</div><div class="label">Car</div><div class="detail">Rectangles + Circles</div></div>
                    </div>
                    <div class="info-box remember">
                        <strong>Artist tip:</strong> When drawing something tricky, break it into simple shapes first!
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "Which line feels calm and peaceful?", opts: ["Zigzag", "Horizontal", "Diagonal", "Spiral"], ans: 1 },
                    { q: "How many sides does a triangle have?", opts: ["2", "3", "4", "5"], ans: 1 },
                    { q: "A square has how many EQUAL sides?", opts: ["2", "3", "4", "6"], ans: 2 },
                    { q: "What shapes make a simple house?", opts: ["Only circles", "Square + Triangle", "Only triangles", "Only rectangles"], ans: 1 },
                    { q: "Which line shows energy and excitement?", opts: ["Horizontal", "Vertical", "Zigzag", "Curved"], ans: 2 },
                    { q: "What shape is the sun?", opts: ["Square", "Triangle", "Circle", "Rectangle"], ans: 2 }
                ]
            }
        ]
    }
];
// ============ MUSIC LESSONS ============
const MUSIC_LESSONS = [
    {
        id: 1,
        title: "Rhythm & Beat",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>What is Rhythm?</strong> 🎵</p>
                        <p><strong>Rhythm</strong> is the pattern of sounds in music.</p>
                        <p><strong>Beat</strong> is the steady pulse - like a heartbeat! 💓</p>
                        <p>When you tap your foot to music, you're feeling the beat!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">💓</div><div class="label">Beat</div><div class="detail">Steady pulse</div></div>
                        <div class="visual-card"><div class="emoji">🎵</div><div class="label">Rhythm</div><div class="detail">Pattern of sounds</div></div>
                        <div class="visual-card"><div class="emoji">👏</div><div class="label">Clap</div><div class="detail">Feel the beat!</div></div>
                        <div class="visual-card"><div class="emoji">🦶</div><div class="label">Tap</div><div class="detail">Keep time</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Fast & Slow - Tempo</strong> 🏃</p>
                        <p><strong>Tempo</strong> is how FAST or SLOW music goes.</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🐢</div><div class="label">Slow</div><div class="detail">Lullabies</div></div>
                        <div class="visual-card"><div class="emoji">🚶</div><div class="label">Medium</div><div class="detail">Walking pace</div></div>
                        <div class="visual-card"><div class="emoji">🏃</div><div class="label">Fast</div><div class="detail">Dance music!</div></div>
                    </div>
                    <div class="info-box example">
                        <strong>Examples:</strong><br>
                        🐢 Slow = Lullabies, calm music<br>
                        🚶 Medium = Most pop songs<br>
                        🏃 Fast = Dance music, rock songs!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Musical Notes</strong> 🎼</p>
                        <p>Music is written using <strong>notes</strong>. Different notes last for different amounts of time:</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">♩</div><div class="label">Quarter Note</div><div class="detail">1 beat</div></div>
                        <div class="visual-card"><div class="emoji">𝅗𝅥</div><div class="label">Half Note</div><div class="detail">2 beats</div></div>
                        <div class="visual-card"><div class="emoji">⚫</div><div class="label">Whole Note</div><div class="detail">4 beats</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>Clap this rhythm:</strong><br>
                        ♩ ♩ ♩ ♩ = 4 quick claps<br>
                        🎵 🎵 = 2 longer claps<br>
                        ⚫ = 1 very long clap (hold it!)
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "What is the steady pulse in music called?", opts: ["Melody", "Beat", "Volume", "Lyrics"], ans: 1 },
                    { q: "What is tempo?", opts: ["The words", "The speed of music", "The loudness", "The instruments"], ans: 1 },
                    { q: "A lullaby usually has a...", opts: ["Fast tempo", "Slow tempo", "No tempo", "Loud tempo"], ans: 1 },
                    { q: "How many beats does a half note get?", opts: ["1", "2", "3", "4"], ans: 1 },
                    { q: "When you tap your foot to music, you feel the...", opts: ["Lyrics", "Beat", "Words", "Title"], ans: 1 },
                    { q: "Dance music usually has a...", opts: ["Slow tempo", "No beat", "Fast tempo", "Quiet tempo"], ans: 2 }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Musical Instruments",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Families of Instruments</strong> 🎸</p>
                        <p>Musical instruments are grouped into <strong>families</strong>:</p>
                        <p>🎸 <strong>String</strong> - have strings you pluck or bow</p>
                        <p>🎺 <strong>Brass</strong> - metal, you blow into them</p>
                        <p>🪈 <strong>Woodwind</strong> - you blow air through them</p>
                        <p>🥁 <strong>Percussion</strong> - you hit, shake, or scrape them</p>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>String Instruments</strong> 🎸</p>
                        <p>These instruments have strings that vibrate to make sound.</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🎸</div><div class="label">Guitar</div><div class="detail">Pluck or strum</div></div>
                        <div class="visual-card"><div class="emoji">🎻</div><div class="label">Violin</div><div class="detail">Use a bow</div></div>
                        <div class="visual-card"><div class="emoji">🎹</div><div class="label">Piano</div><div class="detail">Hammers hit strings!</div></div>
                        <div class="visual-card"><div class="emoji">🪕</div><div class="label">Banjo</div><div class="detail">Pluck it!</div></div>
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Percussion Instruments</strong> 🥁</p>
                        <p>You hit, shake, or scrape these to make sound!</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🥁</div><div class="label">Drums</div><div class="detail">Hit with sticks</div></div>
                        <div class="visual-card"><div class="emoji">🎤</div><div class="label">Tambourine</div><div class="detail">Shake it!</div></div>
                        <div class="visual-card"><div class="emoji">🔔</div><div class="label">Triangle</div><div class="detail">Ding!</div></div>
                        <div class="visual-card"><div class="emoji">🪇</div><div class="label">Maracas</div><div class="detail">Shake shake!</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Fun fact:</strong> Clapping your hands is percussion too! Your hands are instruments!
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "Which family does a guitar belong to?", opts: ["Brass", "String", "Percussion", "Woodwind"], ans: 1 },
                    { q: "What do you do with percussion instruments?", opts: ["Blow into them", "Hit, shake or scrape them", "Use strings", "Type on them"], ans: 1 },
                    { q: "A violin uses a...", opts: ["Stick", "Bow", "Hammer", "Pick"], ans: 1 },
                    { q: "Which is a percussion instrument?", opts: ["Violin", "Flute", "Drums", "Trumpet"], ans: 2 },
                    { q: "How does a piano make sound?", opts: ["Blowing air", "Shaking", "Hammers hit strings", "Magic"], ans: 2 },
                    { q: "Brass instruments are made of...", opts: ["Wood", "Plastic", "Metal", "Paper"], ans: 2 }
                ]
            }
        ]
    }
];
// ============ PE LESSONS ============
const PE_LESSONS = [
    {
        id: 1,
        title: "Stretching & Movement",
        steps: [
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Why Do We Stretch?</strong> 🤸</p>
                        <p>Stretching helps our bodies:</p>
                        <p>💪 Stay flexible and bendy</p>
                        <p>🏃 Get ready for exercise</p>
                        <p>😌 Prevent injuries</p>
                        <p>🧘 Feel relaxed</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🤸</div><div class="label">Flexibility</div><div class="detail">Stay bendy!</div></div>
                        <div class="visual-card"><div class="emoji">💪</div><div class="label">Warm Up</div><div class="detail">Before exercise</div></div>
                        <div class="visual-card"><div class="emoji">🧘</div><div class="label">Cool Down</div><div class="detail">After exercise</div></div>
                        <div class="visual-card"><div class="emoji">😊</div><div class="label">Feel Good</div><div class="detail">Relax muscles</div></div>
                    </div>
                    <div class="info-box tip">
                        <strong>💡 Remember:</strong> Always warm up before exercise and cool down after!
                    </div>
                `
            },
            {
                type: 'teach',
                content: `
                    <div class="teaching-content">
                        <p><strong>Fun Stretches to Try!</strong> 🌟</p>
                        <p>Let's learn some easy stretches:</p>
                    </div>
                    <div class="visual-grid">
                        <div class="visual-card"><div class="emoji">🌲</div><div class="label">Tree Pose</div><div class="detail">Balance on one foot</div></div>
                        <div class="visual-card"><div class="emoji">🐱</div><div class="label">Cat Stretch</div><div class="detail">Arch your back</div></div>
                        <div class="visual-card"><div class="emoji">🦋</div><div class="label">Butterfly</div><div class="detail">Sit & flap knees</div></div>
                        <div class="visual-card"><div class="emoji">⭐</div><div class="label">Star Jump</div><div class="detail">Jump & spread out!</div></div>
                    </div>
                    <div class="info-box example">
                        <strong>Try This:</strong><br>
                        1. Stand tall like a tree 🌲<br>
                        2. Reach up high to the sky ☀️<br>
                        3. Touch your toes (or try to!) 👣<br>
                        4. Do 5 star jumps ⭐
                    </div>
                `
            },
            {
                type: 'quiz',
                questions: [
                    { q: "Why do we stretch before exercise?", opts: ["To get tired", "To warm up our muscles", "To cool down", "To go to sleep"], ans: 1 },
                    { q: "What should you do after exercise?", opts: ["Run more", "Cool down and stretch", "Eat immediately", "Skip stretching"], ans: 1 },
                    { q: "Stretching helps us stay...", opts: ["Stiff", "Tired", "Flexible", "Hungry"], ans: 2 },
                    { q: "How many star jumps should you try?", opts: ["0", "5", "100", "1000"], ans: 1 },
                    { q: "What animal stretch arches your back?", opts: ["Dog", "Cat", "Bird", "Fish"], ans: 1 },
                    { q: "The tree pose helps with...", opts: ["Swimming", "Balance", "Running", "Sleeping"], ans: 1 }
                ]
            }
        ]
    }
];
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
