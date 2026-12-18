const openings = [
  {
    id: "italian",
    side: "white",
    name: "Italian Game",
    level: "Beginner",
    variability: 2,
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4"],
    desc: "A classical opening that develops quickly and aims at the centre and the vulnerable f7-square.",
    idea: "Develop your pieces toward active squares, control the centre with a pawn, and prepare to castle. The bishop on c4 puts useful pressure on f7.",
    tip: "Don't rush an attack. Complete development and keep your king safe before starting a plan.",
    variations: [
      ["2...Nc6", "A natural developing move. Continue with Bc4 and keep building your centre."],
      ["3...Bc5", "The Giuoco Piano: Black mirrors your bishop development. You can continue with c3 and d4 when prepared."],
      ["3...Nf6", "The Two Knights Defence. Protect your e-pawn and develop calmly."]
    ]
  },

  {
    id: "london",
    side: "white",
    name: "London System",
    level: "Beginner",
    variability: 2,
    moves: ["d4", "d5", "Bf4", "Nf6", "e3"],
    desc: "A reliable system built around a solid pawn structure and the dark-squared bishop.",
    idea: "Build a dependable setup: develop the bishop outside the pawn chain, support the centre, and bring your knights out before choosing a middlegame plan.",
    tip: "The London is a system, not an automatic move order. Adapt to what Black does instead of playing moves blindly.",
    variations: [
      ["...Nf6", "Develop naturally. Continue with e3, Nf3 and Bd3, watching the centre."],
      ["...c5", "Black challenges your centre early. Decide whether to support d4 or exchange, based on the position."],
      ["...Bf5", "Black develops the light-squared bishop actively. You can develop with e3 and Bd3."]
    ]
  },

  {
    id: "queens-gambit",
    side: "white",
    name: "Queen's Gambit",
    level: "Intermediate",
    variability: 3,
    moves: ["d4", "d5", "c4", "e6", "Nc3"],
    desc: "A principled challenge to Black's centre, offering a pawn to gain central influence.",
    idea: "Use c4 to question Black's d5-pawn. Your goal is central space and smooth development, not necessarily to win the offered pawn back immediately.",
    tip: "Learn the difference between the Queen's Gambit Accepted and Declined.",
    variations: [
      ["2...e6", "The Queen's Gambit Declined. Develop with Nc3 and build pressure on d5."],
      ["2...dxc4", "The Accepted variation. Black takes the pawn; regain it with e3 and Bxc4 when appropriate."],
      ["2...c6", "The Slav Defence. Black supports d5 with a pawn."]
    ]
  },

  {
    id: "ruy-lopez",
    side: "white",
    name: "Ruy Lopez",
    level: "Advanced",
    variability: 4,
    moves: ["e4", "e5", "Nf3", "Nc6", "Bb5"],
    desc: "A rich classical opening that increases pressure on Black's central e5-pawn.",
    idea: "The bishop on b5 indirectly pressures e5 by increasing the pressure on the knight that defends it. You often build slowly with c3 and d4.",
    tip: "Focus first on piece placement and central plans rather than memorising long engine lines.",
    variations: [
      ["3...a6", "The Morphy Defence. The bishop must choose between Ba4, Bxc6 or retreating."],
      ["3...Nf6", "The Berlin Defence. Black challenges the centre immediately."],
      ["3...f5", "The Schliemann Defence. A sharp response that changes the character of the game."]
    ]
  },

  {
    id: "scotch",
    side: "white",
    name: "Scotch Game",
    level: "Intermediate",
    variability: 3,
    moves: ["e4", "e5", "Nf3", "Nc6", "d4"],
    desc: "An open and direct approach that challenges the centre early.",
    idea: "Play d4 to open the position and gain space. Be ready for central exchanges and quick piece development.",
    tip: "Open positions reward development. Avoid spending several tempi moving the same piece.",
    variations: [
      ["3...exd4", "The main response. Recapture with Nxd4 and develop actively."],
      ["4...Bc5", "Black develops actively. Keep developing and be aware of pins."],
      ["4...Nf6", "A principled developing move that increases pressure on e4."]
    ]
  },

  {
    id: "kings-indian",
    side: "black",
    name: "King's Indian Defence",
    level: "Advanced",
    variability: 4,
    moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7"],
    desc: "A dynamic defence that allows White space before challenging the centre with ...e5 or ...c5.",
    idea: "Fianchetto your bishop on g7, castle, and prepare a timely pawn break. You are accepting less space in exchange for counterplay.",
    tip: "The King's Indian is about timing. Study the pawn structure before launching an attack.",
    variations: [
      ["...e5", "Challenge White's centre directly. The resulting structure determines whether to close or exchange."],
      ["...c5", "A flank challenge against d4. Consider the consequences of exchanges on d4."],
      ["...d6", "A solid setup that supports the centre and prepares development and castling."]
    ]
  },

  {
    id: "sicilian",
    side: "black",
    name: "Sicilian Defence",
    level: "Advanced",
    variability: 5,
    moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4"],
    desc: "An ambitious response to 1.e4, creating an asymmetrical position and active counterplay.",
    idea: "Black challenges the d4-square from the flank. The resulting positions are unbalanced, often giving both sides distinct plans.",
    tip: "Choose a Sicilian variation to study in depth. The opening family is broad, and move orders matter.",
    variations: [
      ["2.Nf3", "The most common continuation. Black often responds with ...d6, ...Nc6 or ...e6."],
      ["2.Nc3", "White avoids the Open Sicilian and may aim for a closed setup."],
      ["2.c3", "The Alapin Variation. White prepares d4; challenge the centre with accurate development."]
    ]
  },

  {
    id: "french",
    side: "black",
    name: "French Defence",
    level: "Intermediate",
    variability: 3,
    moves: ["e4", "e6", "d4", "d5", "Nc3", "Bb4"],
    desc: "A resilient counterattacking defence based on challenging White's centre with ...d5.",
    idea: "The pawn chain is central to the French. Decide whether to challenge it with ...c5 or ...f6.",
    tip: "Don't treat the French as purely defensive. Timely pawn breaks are the key to active counterplay.",
    variations: [
      ["3.Nc3", "The Classical and Winawer paths. Choose a setup and understand the pin or central tension."],
      ["3.e5", "The Advance Variation. Challenge White's pawn chain with ...c5."],
      ["3.exd5", "The Exchange Variation. Develop naturally and aim for active piece play."]
    ]
  },

  {
    id: "caro-kann",
    side: "black",
    name: "Caro-Kann Defence",
    level: "Beginner",
    variability: 2,
    moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4"],
    desc: "A solid defence that supports ...d5 with a pawn and aims for a sound structure.",
    idea: "Prepare the central challenge with ...c6 before playing ...d5. The Caro-Kann often gives Black a sturdy pawn structure.",
    tip: "Develop your light-squared bishop actively before closing it in with ...e6, when the position allows.",
    variations: [
      ["2.d4", "The main continuation. Challenge the centre with ...d5."],
      ["3.Nc3", "The Classical Variation. Black can capture on e4 or maintain central tension."],
      ["3.e5", "The Advance Variation. Attack the base of White's chain with ...Bf5 and ...e6 ideas."]
    ]
  },

  {
    id: "slav",
    side: "black",
    name: "Slav Defence",
    level: "Intermediate",
    variability: 3,
    moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6"],
    desc: "A dependable response to the Queen's Gambit, supporting d5 without blocking the c8-bishop.",
    idea: "The ...c6 pawn supports d5 while keeping the light-squared bishop's diagonal open.",
    tip: "Watch for the moment to play ...dxc4 or ...e6. The choice changes your piece activity and pawn structure.",
    variations: [
      ["3.Nf3", "A flexible move. Continue development and choose a setup based on White's next move."],
      ["3.Nc3", "The main line. Develop with ...Nf6 and maintain the central tension."],
      ["3.e3", "White supports c4 and prepares development. You can develop solidly with ...Nf6 and ...Bf5."]
    ]
  }
];

const glyphs = {
  K:"♔", Q:"♕", R:"♖", B:"♗", N:"♘", P:"♙",
  k:"♚", q:"♛", r:"♜", b:"♝", n:"♞", p:"♟"
};

const startBoard = [
  ["r","n","b","q","k","b","n","r"],
  ["p","p","p","p","p","p","p","p"],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["P","P","P","P","P","P","P","P"],
  ["R","N","B","Q","K","B","N","R"]
];

let activeSide = "white";
let current = null;
let moveIndex = 0;
let practiceIndex = 0;
let practiceMoves = 0;
let board = startBoard.map(r => r.slice());
let completed = new Set();

const $ = id => document.getElementById(id);

/* PROGRESS */

function loadProgress() {
  try {
    const p = JSON.parse(
      localStorage.getItem("pttg-progress") || "{}"
    );

    completed = new Set(p.completed || []);
    practiceMoves = p.moves || 0;

    $("streakCount").textContent = p.streak || 0;
  } catch(e) {}
}

function saveProgress() {
  localStorage.setItem(
    "pttg-progress",
    JSON.stringify({
      completed: [...completed],
      moves: practiceMoves,
      streak: completed.size ? 1 : 0
    })
  );

  updateStats();
}

function updateStats() {
  $("studiedCount").textContent = completed.size;
  $("movesCount").textContent = practiceMoves;

  $("overallProgress").style.width =
    (completed.size / openings.length * 100) + "%";

  $("progressLabel").textContent = completed.size
    ? `${completed.size} of ${openings.length} repertoire lines explored`
    : "Start learning to build your repertoire";
}

/* LIBRARY */

function renderLibrary() {
  const q = $("searchInput").value.toLowerCase();
  const level = $("difficultyFilter").value;

  const list = openings.filter(o =>
    o.side === activeSide &&
    o.name.toLowerCase().includes(q) &&
    (level === "all" || o.level === level)
  );

  $("openingGrid").innerHTML = list.length
    ? list.map(o => `
      <article class="opening-card"
        data-id="${o.id}" tabindex="0">

        <div class="card-top">
          <span class="piece-icon">
            ${o.side === "white" ? "♔" : "♚"}
          </span>

          <span class="level">
            ${o.level.toUpperCase()}
          </span>
        </div>

        <h3>${o.name}</h3>
        <p>${o.desc}</p>

        <div class="card-bottom">
          <span class="variability">
            VARIABILITY
            <span class="dots">
              ${"●".repeat(o.variability)}
              ${"○".repeat(5-o.variability)}
            </span>
          </span>

          <span>
            ${completed.has(o.id) ? "STUDIED ✓" : "EXPLORE"}
            <b class="card-arrow">→</b>
          </span>
        </div>
      </article>
    `).join("")
    : '<div class="empty-state">No lines match your search. Try another name or difficulty.</div>';

  document.querySelectorAll(".opening-card").forEach(card => {
    card.addEventListener("click", () =>
      openStudy(card.dataset.id)
    );

    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openStudy(card.dataset.id);
      }
    });
  });
}

/* OPEN STUDY */

function openStudy(id) {
  current = openings.find(o => o.id === id);

  moveIndex = 0;
  practiceIndex = 0;

  board = startBoard.map(r => r.slice());

  $("library").hidden = true;
  $("studySection").hidden = false;

  $("studyCategory").textContent =
    current.side === "white"
      ? "WHITE OPENING"
      : "BLACK DEFENCE";

  $("studyTitle").textContent = current.name;
  $("studyDescription").textContent = current.desc;

  $("studyDifficulty").textContent =
    current.level.toUpperCase();

  $("lessonHeading").textContent = "Develop with purpose";
  $("lessonText").textContent = current.idea;
  $("coachTip").textContent = current.tip;

  $("practicePrompt").textContent =
    "What is the first move in this line?";

  $("practiceHint").textContent =
    "Think about the centre and piece development.";

  $("practiceFeedback").textContent = "";

  $("variationList").innerHTML =
    current.variations.map(v => `
      <div class="variation">
        <b>${v[0]}</b>
        <p>${v[1]}</p>
      </div>
    `).join("");

  setLesson("learn");
  renderBoard();

  window.scrollTo({
    top: $("studySection").offsetTop - 20,
    behavior: "smooth"
  });
}

/* LESSON TABS */

function setLesson(name) {
  document.querySelectorAll(".lesson-tab").forEach(t => {
    t.classList.toggle(
      "active",
      t.dataset.lesson === name
    );
  });

  ["learn", "practice", "variations"].forEach(n => {
    $(n + "Pane").hidden = n !== name;
  });
}

/* BOARD */

function renderBoard() {
  const squares = $("chessboard");

  squares.innerHTML = "";

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const s = document.createElement("div");

      s.className =
        "square " + ((r + c) % 2 ? "dark" : "light");

      const p = board[r][c];

      if (p) {
        const span = document.createElement("span");

        span.className =
          "piece " +
          (p === p.toUpperCase() ? "white" : "black");

        span.textContent = glyphs[p];

        s.appendChild(span);
      }

      squares.appendChild(s);
    }
  }

  $("moveCounter").textContent = moveIndex
    ? `Move ${Math.ceil(moveIndex / 2)} · ${moveIndex % 2 ? "White" : "Black"} played`
    : "Starting position";

  $("moveList").textContent =
    current.moves.slice(0, moveIndex).join("  ·  ") ||
    "Follow the move sequence step by step.";
}

/* MOVE NAVIGATION */

function applyDemoMove() {
  moveIndex = Math.min(
    current.moves.length,
    moveIndex + 1
  );

  $("moveCounter").textContent =
    `Move ${moveIndex} of ${current.moves.length}`;

  $("moveList").textContent =
    current.moves.slice(0, moveIndex).join("  ·  ");

  practiceMoves++;
  saveProgress();
}

function next() {
  if (moveIndex < current.moves.length) {
    applyDemoMove();
  }
}

function prev() {
  moveIndex = Math.max(0, moveIndex - 1);

  $("moveCounter").textContent = moveIndex
    ? `Move ${moveIndex} of ${current.moves.length}`
    : "Starting position";

  $("moveList").textContent =
    current.moves.slice(0, moveIndex).join("  ·  ");
}

/* SIDE TABS */

document.querySelectorAll(".tab").forEach(t => {
  t.addEventListener("click", () => {
    activeSide = t.dataset.side;

    document.querySelectorAll(".tab").forEach(x => {
      x.classList.toggle("active", x === t);

      x.setAttribute(
        "aria-selected",
        x === t ? "true" : "false"
      );
    });

    renderLibrary();
  });
});

/* SEARCH AND FILTER */

$("searchInput").addEventListener(
  "input",
  renderLibrary
);

$("difficultyFilter").addEventListener(
  "change",
  renderLibrary
);

/* BACK TO LIBRARY */

$("backToLibrary").addEventListener("click", () => {
  $("studySection").hidden = true;
  $("library").hidden = false;

  renderLibrary();

  window.scrollTo({
    top: $("library").offsetTop - 20,
    behavior: "smooth"
  });
});

/* LESSON NAVIGATION */

document.querySelectorAll(".lesson-tab").forEach(t => {
  t.addEventListener("click", () => {
    setLesson(t.dataset.lesson);
  });
});

/* BOARD CONTROLS */

$("nextMove").addEventListener("click", next);

$("prevMove").addEventListener("click", prev);

$("resetBoard").addEventListener("click", () => {
  moveIndex = 0;
  board = startBoard.map(r => r.slice());
  renderBoard();
});

/* PRACTICE */

$("startPractice").addEventListener("click", () => {
  setLesson("practice");
});

$("revealMove").addEventListener("click", () => {

  if (practiceIndex < current.moves.length) {

    $("practiceFeedback").textContent =
      `Next move: ${current.moves[practiceIndex]}`;

    practiceIndex++;

    $("practiceNumber").textContent =
      String(practiceIndex + 1).padStart(2, "0");

    $("practicePrompt").textContent =
      practiceIndex < current.moves.length
        ? "What comes next?"
        : "Line completed — excellent work!";

    $("practiceHint").textContent =
      practiceIndex < current.moves.length
        ? "Recall the plan behind the position."
        : "Review the line again or explore its variations.";

    practiceMoves++;

    saveProgress();

    if (practiceIndex >= current.moves.length) {
      completed.add(current.id);
      saveProgress();
      renderLibrary();
    }

  } else {

    $("practiceFeedback").textContent =
      "You've reached the end of this line. Reset the lesson to practise again.";

  }
});

$("showHint").addEventListener("click", () => {
  $("practiceHint").textContent = current.tip;
});

/* RESET PROGRESS */

$("resetProgress").addEventListener("click", () => {

  if (confirm("Reset all saved learning progress?")) {

    completed.clear();
    practiceMoves = 0;

    localStorage.removeItem("pttg-progress");

    updateStats();
    renderLibrary();
  }

});

/* INITIALIZATION */

loadProgress();
updateStats();
renderLibrary();
