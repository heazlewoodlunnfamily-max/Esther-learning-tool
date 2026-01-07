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
