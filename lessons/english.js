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
