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
