
import { Chess } from "https://cdn.jsdelivr.net/npm/chess.js@1.4.0/+esm";

const openings = [
  {
    id:"italian", side:"white", name:"Italian Game",
    level:"Beginner", variability:2,
    moves:["e4","e5","Nf3","Nc6","Bc4"],
    desc:"A classical opening focused on quick development and central control.",
    idea:"Develop your pieces toward active squares, control the centre and prepare to castle.",
    tip:"Don't rush an attack. Complete development and keep your king safe.",
    variations:[
      ["2...Nc6","A natural developing move. Continue with Bc4."],
      ["3...Bc5","The Giuoco Piano. Black develops the bishop actively."],
      ["3...Nf6","The Two Knights Defence. Black challenges the centre."]
    ]
  },
  {
    id:"london", side:"white", name:"London System",
    level:"Beginner", variability:2,
    moves:["d4","d5","Bf4","Nf6","e3"],
    desc:"A solid opening built around a reliable pawn structure.",
    idea:"Develop your bishop outside the pawn chain and support the centre.",
    tip:"Adapt to your opponent instead of playing moves blindly.",
    variations:[
      ["...Nf6","Develop naturally and prepare to castle."],
      ["...c5","Black challenges your centre early."],
      ["...Bf5","Black develops the light-squared bishop actively."]
    ]
  },
  {
    id:"queens-gambit", side:"white", name:"Queen's Gambit",
    level:"Intermediate", variability:3,
    moves:["d4","d5","c4","e6","Nc3"],
    desc:"A classical challenge to Black's central pawn structure.",
    idea:"Use c4 to question Black's d5-pawn and gain central influence.",
    tip:"Understand the difference between the Accepted and Declined variations.",
    variations:[
      ["2...e6","The Queen's Gambit Declined."],
      ["2...dxc4","The Queen's Gambit Accepted."],
      ["2...c6","The Slav Defence."]
    ]
  },
  {
    id:"ruy-lopez", side:"white", name:"Ruy Lopez",
    level:"Advanced", variability:4,
    moves:["e4","e5","Nf3","Nc6","Bb5"],
    desc:"A rich classical opening with long-term positional pressure.",
    idea:"The bishop on b5 indirectly increases pressure on e5.",
    tip:"Focus on piece placement before memorising long variations.",
    variations:[
      ["3...a6","The Morphy Defence."],
      ["3...Nf6","The Berlin Defence."],
      ["3...f5","The Schliemann Defence."]
    ]
  },
  {
    id:"scotch", side:"white", name:"Scotch Game",
    level:"Intermediate", variability:3,
    moves:["e4","e5","Nf3","Nc6","d4"],
    desc:"An open and direct approach that challenges the centre.",
    idea:"Play d4 to open the position and gain space.",
    tip:"Open positions reward rapid development.",
    variations:[
      ["3...exd4","The main continuation."],
      ["4...Bc5","Black develops actively."],
      ["4...Nf6","Black increases pressure on e4."]
    ]
  },
  {
    id:"kings-indian", side:"black", name:"King's Indian Defence",
    level:"Advanced", variability:4,
    moves:["d4","Nf6","c4","g6","Nc3","Bg7"],
    desc:"A dynamic defence based on counterattacking the centre.",
    idea:"Fianchetto your bishop, castle and prepare a timely pawn break.",
    tip:"Study the pawn structure before launching an attack.",
    variations:[
      ["...e5","Challenge White's centre."],
      ["...c5","Challenge the d4-pawn."],
      ["...d6","Build a solid central structure."]
    ]
  },
  {
    id:"sicilian", side:"black", name:"Sicilian Defence",
    level:"Advanced", variability:5,
    moves:["e4","c5","Nf3","d6","d4","cxd4"],
    desc:"An ambitious defence creating an asymmetrical position.",
    idea:"Challenge the d4-square from the flank and create counterplay.",
    tip:"Choose a specific Sicilian variation to study in depth.",
    variations:[
      ["2.Nf3","The Open Sicilian."],
      ["2.Nc3","White avoids the Open Sicilian."],
      ["2.c3","The Alapin Variation."]
    ]
  },
  {
    id:"french", side:"black", name:"French Defence",
    level:"Intermediate", variability:3,
    moves:["e4","e6","d4","d5","Nc3","Bb4"],
    desc:"A resilient defence based on challenging the centre.",
    idea:"Use pawn breaks such as ...c5 to challenge White's pawn chain.",
    tip:"Timely pawn breaks are the key to active counterplay.",
    variations:[
      ["3.Nc3","The Classical or Winawer paths."],
      ["3.e5","The Advance Variation."],
      ["3.exd5","The Exchange Variation."]
    ]
  },
  {
    id:"caro-kann", side:"black", name:"Caro-Kann Defence",
    level:"Beginner", variability:2,
    moves:["e4","c6","d4","d5","Nc3","dxe4"],
    desc:"A solid defence with a dependable pawn structure.",
    idea:"Prepare ...d5 with ...c6 and develop your pieces actively.",
    tip:"Look for opportunities to develop your light-squared bishop.",
    variations:[
      ["2.d4","The main continuation."],
      ["3.Nc3","The Classical Variation."],
      ["3.e5","The Advance Variation."]
    ]
  },
  {
    id:"slav", side:"black", name:"Slav Defence",
    level:"Intermediate", variability:3,
    moves:["d4","d5","c4","c6","Nf3","Nf6"],
    desc:"A dependable response to the Queen's Gambit.",
    idea:"Support d5 while keeping the light-squared bishop active.",
    tip:"Understand when to exchange on c4 or play ...e6.",
    variations:[
      ["3.Nf3","A flexible developing move."],
      ["3.Nc3","The main line."],
      ["3.e3","White supports the centre."]
    ]
  }
];

const glyphs = {
  K:"♔", Q:"♕", R:"♖", B:"♗", N:"♘", P:"♙",
  k:"♚", q:"♛", r:"♜", b:"♝", n:"♞", p:"♟"
};

let game = new Chess();
let selectedSquare = null;
let legalMoves = [];
let flipped = false;
let activeSide = "white";
let current = null;
let completed = new Set();
let practiceMoves = 0;
let practiceIndex = 0;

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
  localStorage.setItem("pttg-progress", JSON.stringify({
    completed: [...completed],
    moves: practiceMoves,
    streak: completed.size ? 1 : 0
  }));
  updateStats();
}

function updateStats() {
  $("studiedCount").textContent = completed.size;
  $("movesCount").textContent = practiceMoves;
  $("overallProgress").style.width =
    (completed.size / openings.length * 100) + "%";

  $("progressLabel").textContent = completed.size
    ? `${completed.size} of ${openings.length} lines explored`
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
          <span class="level">${o.level.toUpperCase()}</span>
        </div>
        <h3>${o.name}</h3>
        <p>${o.desc}</p>
        <div class="card-bottom">
          <span>VARIABILITY
            <span class="dots">
              ${"●".repeat(o.variability)}
              ${"○".repeat(5-o.variability)}
            </span>
          </span>
          <span>${completed.has(o.id) ? "STUDIED ✓" : "EXPLORE"} →</span>
        </div>
      </article>
    `).join("")
    : '<div class="empty-state">No openings found.</div>';

  document.querySelectorAll(".opening-card").forEach(card => {
    card.addEventListener("click", () => openStudy(card.dataset.id));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter") openStudy(card.dataset.id);
    });
  });
}

/* OPEN LESSON */

function openStudy(id) {
  current = openings.find(o => o.id === id);
  game = new Chess();
  selectedSquare = null;
  legalMoves = [];
  flipped = false;
  practiceIndex = 0;

  $("library").hidden = true;
  $("studySection").hidden = false;

  $("studyCategory").textContent =
    current.side === "white" ? "WHITE OPENING" : "BLACK DEFENCE";

  $("studyTitle").textContent = current.name;
  $("studyDescription").textContent = current.desc;
  $("studyDifficulty").textContent = current.level.toUpperCase();

  $("lessonHeading").textContent = "Develop with purpose";
  $("lessonText").textContent = current.idea;
  $("coachTip").textContent = current.tip;

  $("practicePrompt").textContent = "What is the first move?";
  $("practiceHint").textContent = "Think about the centre.";
  $("practiceFeedback").textContent = "";

  $("variationList").innerHTML = current.variations.map(v => `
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
    t.classList.toggle("active", t.dataset.lesson === name);
  });

  ["learn", "practice", "variations"].forEach(n => {
    $(n + "Pane").hidden = n !== name;
  });
}

/* CHESSBOARD */

function renderBoard() {
  const container = $("chessboard");
  container.innerHTML = "";

  const position = game.board();
  const files = "abcdefgh";
  const history = game.history({ verbose: true });
  const last = history[history.length - 1];

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {

      const row = flipped ? 7-r : r;
      const col = flipped ? 7-c : c;

      const file = files[col];
      const rank = 8-row;
      const squareName = file + rank;
      const piece = position[row][col];

      const square = document.createElement("div");

      square.className = "square " +
        ((row + col) % 2 ? "dark" : "light");

      square.dataset.square = squareName;

      if (squareName === selectedSquare) {
        square.classList.add("selected");
      }

      if (last &&
          (squareName === last.from || squareName === last.to)) {
        square.classList.add("last-move");
      }

      const isLegal = legalMoves.some(m => m.to === squareName);

      if (isLegal) {
        square.classList.add("legal");
      }

      if (piece) {
        square.classList.add("has-piece");

        const span = document.createElement("span");
        span.className = "piece " + piece.color;
        span.textContent = glyphs[piece.type.toUpperCase()];

        span.draggable = piece.color === game.turn();

        span.addEventListener("dragstart", e => {
          if (piece.color !== game.turn()) {
            e.preventDefault();
            return;
          }
          selectSquare(squareName);
          e.dataTransfer.setData("text/plain", squareName);
        });

        square.appendChild(span);
      }

      square.addEventListener("click", () => {
        handleSquareClick(squareName);
      });

      square.addEventListener("dragover", e => e.preventDefault());

      square.addEventListener("drop", e => {
        e.preventDefault();
        const from = e.dataTransfer.getData("text/plain");
        if (from) makeMove(from, squareName);
      });

      container.appendChild(square);
    }
  }

  updateGameInfo();
}

function selectSquare(square) {
  const piece = game.get(square);

  if (!piece || piece.color !== game.turn()) {
    selectedSquare = null;
    legalMoves = [];
  } else {
    selectedSquare = square;
    legalMoves = game.moves({
      square,
      verbose: true
    });
  }

  renderBoard();
}

function handleSquareClick(square) {
  const piece = game.get(square);

  if (selectedSquare) {
    const valid = legalMoves.some(m => m.to === square);

    if (valid) {
      makeMove(selectedSquare, square);
      return;
    }
  }

  if (piece && piece.color === game.turn()) {
    selectSquare(square);
  } else {
    selectedSquare = null;
    legalMoves = [];
    renderBoard();
  }
}

function makeMove(from, to) {
  try {
    const result = game.move({
      from,
      to,
      promotion: "q"
    });

    if (result) {
      selectedSquare = null;
      legalMoves = [];

      practiceMoves++;
      saveProgress();
      renderBoard();
    }
  } catch(e) {
    selectedSquare = null;
    legalMoves = [];
    renderBoard();
  }
}

/* GAME INFORMATION */

function updateGameInfo() {
  const history = game.history();
  const turn = game.turn() === "w" ? "White" : "Black";

  let status = `${turn} to move`;

  if (game.isCheckmate()) {
    status = `Checkmate! ${turn === "White" ? "Black" : "White"} wins.`;
  } else if (game.isDraw()) {
    status = "Draw!";
  } else if (game.isCheck()) {
    status += " — Check!";
  }

  $("gameStatus").textContent = status;

  if (history.length === 0) {
    $("moveList").textContent = "Your moves will appear here.";
  } else {
    let formatted = "";

    for (let i = 0; i < history.length; i += 2) {
      formatted += `${Math.floor(i/2)+1}. ${history[i]}`;
      if (history[i+1]) formatted += ` ${history[i+1]}`;
      formatted += "   ";
    }

    $("moveList").textContent = formatted;
  }
}

/* GAME CONTROLS */

function undoMove() {
  const undone = game.undo();

  if (undone) {
    selectedSquare = null;
    legalMoves = [];
    renderBoard();
  }
}

function newGame() {
  game = new Chess();
  selectedSquare = null;
  legalMoves = [];
  renderBoard();
}

function flipBoard() {
  flipped = !flipped;
  renderBoard();
}

/* NAVIGATION */

document.querySelectorAll(".tab").forEach(t => {
  t.addEventListener("click", () => {
    activeSide = t.dataset.side;

    document.querySelectorAll(".tab").forEach(x => {
      x.classList.toggle("active", x === t);
    });

    renderLibrary();
  });
});

$("searchInput").addEventListener("input", renderLibrary);
$("difficultyFilter").addEventListener("change", renderLibrary);

$("backToLibrary").addEventListener("click", () => {
  $("studySection").hidden = true;
  $("library").hidden = false;
  renderLibrary();

  window.scrollTo({
    top: $("library").offsetTop - 20,
    behavior: "smooth"
  });
});

document.querySelectorAll(".lesson-tab").forEach(t => {
  t.addEventListener("click", () => setLesson(t.dataset.lesson));
});

$("prevMove").addEventListener("click", undoMove);
$("nextMove").addEventListener("click", newGame);
$("resetBoard").addEventListener("click", flipBoard);

/* PRACTICE */

$("startPractice").addEventListener("click", () => {
  setLesson("practice");
});

$("revealMove").addEventListener("click", () => {
  if (practiceIndex < current.moves.length) {
    const move = current.moves[practiceIndex];

    $("practiceFeedback").textContent = `Next move: ${move}`;
    practiceIndex++;

    $("practiceNumber").textContent =
      String(practiceIndex + 1).padStart(2, "0");

    $("practicePrompt").textContent =
      practiceIndex < current.moves.length
        ? "What comes next?"
        : "Line completed!";

    practiceMoves++;
    saveProgress();

    if (practiceIndex >= current.moves.length) {
      completed.add(current.id);
      saveProgress();
      renderLibrary();
    }
  } else {
    $("practiceFeedback").textContent =
      "Line completed. Review it again!";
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

/* START */

loadProgress();
updateStats();
renderLibrary();
