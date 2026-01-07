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
