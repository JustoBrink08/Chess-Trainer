load('chess-engine.js');
load('srs.js');
load('openings.js');

function assert(cond, msg) {
  if (!cond) throw new Error('Assertion failed: ' + msg);
}

const { ChessGame, parsePgnMoves, coordToSq, rankMoves } = globalThis.ChessEngine;
const { scheduleReview, isDue, cardStatus } = globalThis.SRS;
const OPENINGS = globalThis.OPENINGS;

// 1. Validate every built-in opening line replays legally & roundtrips SAN, and >= 6 lines per opening
assert(Array.isArray(OPENINGS) && OPENINGS.length >= 100, 'Expected >= 100 opening lines');
const openingCounts = {};
const seenIds = new Set();
for (const line of OPENINGS) {
  assert(!seenIds.has(line.id), `Duplicate opening id "${line.id}"`);
  seenIds.add(line.id);
  openingCounts[line.opening] = (openingCounts[line.opening] || 0) + 1;
  const g = new ChessGame();
  for (let i = 0; i < line.moves.length; i++) {
    const san = line.moves[i];
    const mv = g.makeMove(san);
    assert(mv !== null, `${line.id} ply ${i + 1}: illegal move "${san}"`);
    assert(mv.san === san, `${line.id} ply ${i + 1}: SAN mismatch "${mv.san}" !== "${san}"`);
  }
}
for (const [opening, count] of Object.entries(openingCounts)) {
  assert(count >= 6, `${opening} should have >= 6 lines, found ${count}`);
}

// 2. Fool's mate checkmate detection
const fools = new ChessGame();
assert(fools.makeMove('f3'), 'f3');
assert(fools.makeMove('e5'), 'e5');
assert(fools.makeMove('g4'), 'g4');
assert(fools.makeMove('Qh4#'), 'Qh4#');
assert(fools.isCheckmate(), 'Expected checkmate after Qh4#');

// 3. En passant & castling & promotion
const epGame = new ChessGame('rnbqkbnr/ppp1pppp/8/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3');
const epMove = epGame.makeMove('exd6');
assert(epMove && epMove.ep && epGame.board[coordToSq('d5')] === null, 'En passant should capture d5 pawn');

const castleGame = new ChessGame('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
assert(castleGame.makeMove('O-O-O'), 'White O-O-O');
assert(castleGame.makeMove('O-O'), 'Black O-O');

const promoGame = new ChessGame('8/P1k5/8/8/8/8/8/4K3 w - - 0 1');
const promoMove = promoGame.makeMove('a8=N+');
assert(promoMove && promoMove.promo === 'N' && promoGame.inCheck(), 'Underpromotion check');

// 4. Pin prevents illegal move
const pinned = new ChessGame('4r1k1/8/8/8/8/8/4R3/4K3 w - - 0 1');
const pinnedMoves = pinned.legalMoves(coordToSq('e2'));
assert(pinnedMoves.every((m) => (m.to & 7) === 4), 'Pinned rook on e2 can only move along e-file');

// 5. PGN parser
const pgnOk = parsePgnMoves('[Event "Test"] 1. e4 {center} c6 2. d4 d5 *');
assert(pgnOk.ok && pgnOk.moves.length === 4 && pgnOk.moves[3] === 'd5', 'PGN parser valid case');
const pgnBad = parsePgnMoves('1. e4 e5 2. Qh9');
assert(!pgnBad.ok, 'PGN parser should reject illegal move');

// 6. SRS scheduler
const now = 1_700_000_000_000;
assert(isDue(null, now) === true, 'New card is due');
assert(cardStatus(null, now).kind === 'new', 'New card status');
const c1 = scheduleReview(null, 3, now);
assert(c1.reps === 1 && c1.intervalDays === 1 && !isDue(c1, now), 'Good schedules 1d');
const c2 = scheduleReview(c1, 4, now + 86400000);
assert(c2.reps === 2 && c2.intervalDays === 6, 'Second Easy schedules 6d');
const cAgain = scheduleReview(c2, 1, now + 86400000 * 7);
assert(cAgain.reps === 0 && cAgain.lapses === 1 && cAgain.intervalDays === 0, 'Again resets reps');

// 7. UI-style coordinate move object ({ from, to }) without promo for normal moves
const uiGame = new ChessGame();
const uiE4 = uiGame.makeMove({ from: coordToSq('e2'), to: coordToSq('e4'), promo: undefined });
assert(uiE4 && uiE4.san === 'e4', 'UI coordinate move e2->e4 should succeed');
const uiE5 = uiGame.makeMove({ from: coordToSq('e7'), to: coordToSq('e5') });
assert(uiE5 && uiE5.san === 'e5', 'UI coordinate move e7->e5 should succeed');

// 8. Engine rankMoves finds winning tactics, mate-in-1, and sound opening moves
const tacticGame = new ChessGame();
for (const m of ['e4', 'e5', 'Qh5', 'g6']) tacticGame.makeMove(m);
const tacticRes = rankMoves(tacticGame);
assert(tacticRes.bestMoves.length === 1 && tacticRes.bestMoves[0].san === 'Qxe5+', 'Engine should find Qxe5+ fork');

const mateGame = new ChessGame();
for (const m of ['f3', 'e5', 'g4']) mateGame.makeMove(m);
const mateRes = rankMoves(mateGame);
assert(mateRes.bestMoves.length === 1 && mateRes.bestMoves[0].san === 'Qh4#', 'Engine should find Qh4# mate-in-1');

const openingEval = rankMoves(new ChessGame());
assert(openingEval.bestMoves.length >= 2, 'Starting position should allow multiple top opening moves');

print(`All tests passed (${OPENINGS.length} opening lines across ${Object.keys(openingCounts).length} openings verified).`);
