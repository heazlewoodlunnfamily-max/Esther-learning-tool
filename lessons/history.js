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
