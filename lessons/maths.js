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
