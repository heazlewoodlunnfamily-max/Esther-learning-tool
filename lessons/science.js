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
