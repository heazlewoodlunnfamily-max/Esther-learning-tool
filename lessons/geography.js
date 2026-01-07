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
