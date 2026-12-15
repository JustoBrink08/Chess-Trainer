(function (root) {
  'use strict';

  const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const FILES = 'abcdefgh';
  const RANKS = '87654321';

  const PIECE_MAP = {
    P: 'wP', N: 'wN', B: 'wB', R: 'wR', Q: 'wQ', K: 'wK',
    p: 'bP', n: 'bN', b: 'bB', r: 'bR', q: 'bQ', k: 'bK',
  };

  function sqToCoord(sq) {
    return FILES[sq & 7] + RANKS[sq >> 3];
  }

  function coordToSq(coord) {
    if (!coord || coord.length < 2) return -1;
    const f = FILES.indexOf(coord[0]);
    const r = RANKS.indexOf(coord[1]);
    return f < 0 || r < 0 ? -1 : r * 8 + f;
  }

  function opp(color) {
    return color === 'w' ? 'b' : 'w';
  }

  class ChessGame {
    constructor(fen = START_FEN) {
      this.loadFen(fen);
    }

    loadFen(fen) {
      const [placement, turn, castlingStr, epStr, half, full] = fen.trim().split(/\s+/);
      this.board = new Array(64).fill(null);
      let idx = 0;
      for (const ch of placement) {
        if (ch === '/') continue;
        if (ch >= '1' && ch <= '8') {
          idx += Number(ch);
        } else {
          this.board[idx++] = PIECE_MAP[ch] || null;
        }
      }
      this.turn = turn === 'b' ? 'b' : 'w';
      this.castling = {
        wK: castlingStr ? castlingStr.includes('K') : false,
        wQ: castlingStr ? castlingStr.includes('Q') : false,
        bK: castlingStr ? castlingStr.includes('k') : false,
        bQ: castlingStr ? castlingStr.includes('q') : false,
      };
      this.ep = epStr && epStr !== '-' ? coordToSq(epStr) : null;
      this.halfmove = Number(half) || 0;
      this.fullmove = Number(full) || 1;
    }

    clone() {
      const g = Object.create(ChessGame.prototype);
      g.board = this.board.slice();
      g.turn = this.turn;
      g.castling = { ...this.castling };
      g.ep = this.ep;
      g.halfmove = this.halfmove;
      g.fullmove = this.fullmove;
      return g;
    }

    findKing(color) {
      const target = color + 'K';
      for (let i = 0; i < 64; i++) {
        if (this.board[i] === target) return i;
      }
      return -1;
    }

    isSquareAttacked(sq, byColor) {
      const r = sq >> 3;
      const c = sq & 7;

      // Pawns: a pawn of byColor attacks sq from one step opposite its forward direction
      const pDir = byColor === 'w' ? 1 : -1;
      const pr = r + pDir;
      if (pr >= 0 && pr < 8) {
        if (c > 0 && this.board[pr * 8 + c - 1] === byColor + 'P') return true;
        if (c < 7 && this.board[pr * 8 + c + 1] === byColor + 'P') return true;
      }

      // Knights
      const kOffsets = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
      for (const [dr, dc] of kOffsets) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          if (this.board[nr * 8 + nc] === byColor + 'N') return true;
        }
      }

      // Kings
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
            if (this.board[nr * 8 + nc] === byColor + 'K') return true;
          }
        }
      }

      // Orthogonals (R, Q)
      const ortho = [[-1,0],[1,0],[0,-1],[0,1]];
      for (const [dr, dc] of ortho) {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const p = this.board[nr * 8 + nc];
          if (p) {
            if (p === byColor + 'R' || p === byColor + 'Q') return true;
            break;
          }
          nr += dr; nc += dc;
        }
      }

      // Diagonals (B, Q)
      const diag = [[-1,-1],[-1,1],[1,-1],[1,1]];
      for (const [dr, dc] of diag) {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const p = this.board[nr * 8 + nc];
          if (p) {
            if (p === byColor + 'B' || p === byColor + 'Q') return true;
            break;
          }
          nr += dr; nc += dc;
        }
      }

      return false;
    }

    inCheck(color = this.turn) {
      const kSq = this.findKing(color);
      return kSq >= 0 && this.isSquareAttacked(kSq, opp(color));
    }

    _pseudoMoves(fromFilter = null) {
      const moves = [];
      const color = this.turn;
      const enemy = opp(color);
      const start = fromFilter !== null ? fromFilter : 0;
      const end = fromFilter !== null ? fromFilter + 1 : 64;

      for (let sq = start; sq < end; sq++) {
        const piece = this.board[sq];
        if (!piece || piece[0] !== color) continue;
        const type = piece[1];
        const r = sq >> 3;
        const c = sq & 7;

        if (type === 'P') {
          const dir = color === 'w' ? -1 : 1;
          const startRank = color === 'w' ? 6 : 1;
          const promoRank = color === 'w' ? 0 : 7;
          const oneStep = (r + dir) * 8 + c;

          if (r + dir >= 0 && r + dir < 8 && !this.board[oneStep]) {
            if (r + dir === promoRank) {
              for (const pr of ['Q', 'R', 'B', 'N']) {
                moves.push({ from: sq, to: oneStep, piece, promo: pr });
              }
            } else {
              moves.push({ from: sq, to: oneStep, piece });
              if (r === startRank) {
                const twoStep = (r + 2 * dir) * 8 + c;
                if (!this.board[twoStep]) {
                  moves.push({ from: sq, to: twoStep, piece, doublePawn: true });
                }
              }
            }
          }

          for (const dc of [-1, 1]) {
            const nc = c + dc;
            const nr = r + dir;
            if (nc < 0 || nc > 7 || nr < 0 || nr > 7) continue;
            const targetSq = nr * 8 + nc;
            const target = this.board[targetSq];
            if (target && target[0] === enemy) {
              if (nr === promoRank) {
                for (const pr of ['Q', 'R', 'B', 'N']) {
                  moves.push({ from: sq, to: targetSq, piece, captured: target, promo: pr });
                }
              } else {
                moves.push({ from: sq, to: targetSq, piece, captured: target });
              }
            } else if (this.ep === targetSq) {
              moves.push({ from: sq, to: targetSq, piece, captured: enemy + 'P', ep: true });
            }
          }
        } else if (type === 'N') {
          const offsets = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
          for (const [dr, dc] of offsets) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
            const to = nr * 8 + nc;
            const target = this.board[to];
            if (!target || target[0] === enemy) {
              moves.push({ from: sq, to, piece, captured: target || null });
            }
          }
        } else if (type === 'B' || type === 'R' || type === 'Q') {
          const dirs = [];
          if (type === 'B' || type === 'Q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
          if (type === 'R' || type === 'Q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
          for (const [dr, dc] of dirs) {
            let nr = r + dr, nc = c + dc;
            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
              const to = nr * 8 + nc;
              const target = this.board[to];
              if (!target) {
                moves.push({ from: sq, to, piece });
              } else {
                if (target[0] === enemy) {
                  moves.push({ from: sq, to, piece, captured: target });
                }
                break;
              }
              nr += dr; nc += dc;
            }
          }
        } else if (type === 'K') {
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (!dr && !dc) continue;
              const nr = r + dr, nc = c + dc;
              if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
              const to = nr * 8 + nc;
              const target = this.board[to];
              if (!target || target[0] === enemy) {
                moves.push({ from: sq, to, piece, captured: target || null });
              }
            }
          }

          // Castling
          const homeRank = color === 'w' ? 7 : 0;
          if (r === homeRank && c === 4 && !this.isSquareAttacked(sq, enemy)) {
            if (this.castling[color + 'K'] &&
                !this.board[homeRank * 8 + 5] &&
                !this.board[homeRank * 8 + 6] &&
                this.board[homeRank * 8 + 7] === color + 'R' &&
                !this.isSquareAttacked(homeRank * 8 + 5, enemy) &&
                !this.isSquareAttacked(homeRank * 8 + 6, enemy)) {
              moves.push({ from: sq, to: homeRank * 8 + 6, piece, castling: 'K' });
            }
            if (this.castling[color + 'Q'] &&
                !this.board[homeRank * 8 + 3] &&
                !this.board[homeRank * 8 + 2] &&
                !this.board[homeRank * 8 + 1] &&
                this.board[homeRank * 8 + 0] === color + 'R' &&
                !this.isSquareAttacked(homeRank * 8 + 3, enemy) &&
                !this.isSquareAttacked(homeRank * 8 + 2, enemy)) {
              moves.push({ from: sq, to: homeRank * 8 + 2, piece, castling: 'Q' });
            }
          }
        }
      }
      return moves;
    }

    _applyRaw(move) {
      const b = this.board;
      const color = this.turn;
      const piece = move.piece;
      b[move.from] = null;

      if (move.ep) {
        const capSq = (move.from >> 3) * 8 + (move.to & 7);
        b[capSq] = null;
      }

      b[move.to] = move.promo ? color + move.promo : piece;

      if (move.castling === 'K') {
        const rank = color === 'w' ? 7 : 0;
        b[rank * 8 + 5] = color + 'R';
        b[rank * 8 + 7] = null;
      } else if (move.castling === 'Q') {
        const rank = color === 'w' ? 7 : 0;
        b[rank * 8 + 3] = color + 'R';
        b[rank * 8 + 0] = null;
      }

      // Update castling rights
      if (piece === 'wK') { this.castling.wK = false; this.castling.wQ = false; }
      if (piece === 'bK') { this.castling.bK = false; this.castling.bQ = false; }
      if (move.from === 63 || move.to === 63) this.castling.wK = false;
      if (move.from === 56 || move.to === 56) this.castling.wQ = false;
      if (move.from === 7 || move.to === 7) this.castling.bK = false;
      if (move.from === 0 || move.to === 0) this.castling.bQ = false;

      // En passant target
      if (move.doublePawn) {
        this.ep = ((move.from >> 3) + (move.to >> 3)) / 2 * 8 + (move.from & 7);
      } else {
        this.ep = null;
      }

      if (piece[1] === 'P' || move.captured) this.halfmove = 0;
      else this.halfmove += 1;
      if (color === 'b') this.fullmove += 1;
      this.turn = opp(color);
    }

    legalMoves(fromFilter = null) {
      const pseudo = this._pseudoMoves(fromFilter);
      const color = this.turn;
      return pseudo.filter((m) => {
        const next = this.clone();
        next._applyRaw(m);
        return !next.inCheck(color);
      });
    }

    moveToSan(move, allLegal = null) {
      if (move.castling === 'K') {
        const next = this.clone();
        next._applyRaw(move);
        return 'O-O' + (next.inCheck() ? (next.legalMoves().length === 0 ? '#' : '+') : '');
      }
      if (move.castling === 'Q') {
        const next = this.clone();
        next._applyRaw(move);
        return 'O-O-O' + (next.inCheck() ? (next.legalMoves().length === 0 ? '#' : '+') : '');
      }

      const type = move.piece[1];
      let san = '';
      if (type === 'P') {
        if (move.captured) san += FILES[move.from & 7] + 'x';
        san += sqToCoord(move.to);
        if (move.promo) san += '=' + move.promo;
      } else {
        san += type;
        const peers = (allLegal || this.legalMoves()).filter(
          (m) => m.piece === move.piece && m.to === move.to && m.from !== move.from
        );
        if (peers.length > 0) {
          const sameFile = peers.some((m) => (m.from & 7) === (move.from & 7));
          const sameRank = peers.some((m) => (m.from >> 3) === (move.from >> 3));
          if (!sameFile) san += FILES[move.from & 7];
          else if (!sameRank) san += RANKS[move.from >> 3];
          else san += sqToCoord(move.from);
        }
        if (move.captured) san += 'x';
        san += sqToCoord(move.to);
      }

      const next = this.clone();
      next._applyRaw(move);
      if (next.inCheck()) {
        san += next.legalMoves().length === 0 ? '#' : '+';
      }
      return san;
    }

    parseSan(rawSan) {
      const clean = rawSan.trim().replace(/[+#!?]+$/g, '');
      const legal = this.legalMoves();

      if (clean === 'O-O' || clean === '0-0') {
        return legal.find((m) => m.castling === 'K') || null;
      }
      if (clean === 'O-O-O' || clean === '0-0-0') {
        return legal.find((m) => m.castling === 'Q') || null;
      }

      const match = clean.match(/^([NBRQK])?([a-h])?([1-8])?(x)?([a-h][1-8])(=[NBRQ])?$/);
      if (!match) return null;

      const [, pieceType, disFile, disRank, , destCoord, promoPart] = match;
      const type = pieceType || 'P';
      const to = coordToSq(destCoord);
      const promo = promoPart ? promoPart[1] : undefined;

      const matches = legal.filter((m) => {
        if (m.piece[1] !== type || m.to !== to) return false;
        if ((m.promo || undefined) !== promo) return false;
        if (disFile && FILES[m.from & 7] !== disFile) return false;
        if (disRank && RANKS[m.from >> 3] !== disRank) return false;
        return true;
      });

      return matches.length === 1 ? matches[0] : null;
    }

    makeMove(input) {
      const legal = this.legalMoves();
      let move = null;

      if (typeof input === 'string') {
        move = this.parseSan(input);
      } else if (input && typeof input.from === 'number' && typeof input.to === 'number') {
        move = legal.find(
          (m) => m.from === input.from && m.to === input.to && (!m.promo || !input.promo || m.promo === input.promo)
        ) || null;
      }

      if (!move) return null;
      const san = this.moveToSan(move, legal);
      this._applyRaw(move);
      return { ...move, san };
    }

    isCheckmate() {
      return this.inCheck() && this.legalMoves().length === 0;
    }

    isStalemate() {
      return !this.inCheck() && this.legalMoves().length === 0;
    }
  }

  function parsePgnMoves(pgnText) {
    let stripped = pgnText
      .replace(/\[[^\]]*\]/g, ' ')
      .replace(/\{[^}]*\}/g, ' ')
      .replace(/;[^\n]*/g, ' ');

    // Remove nested parentheses variations simply
    while (/\([^()]*\)/.test(stripped)) {
      stripped = stripped.replace(/\([^()]*\)/g, ' ');
    }

    const tokens = stripped
      .replace(/\$\d+/g, ' ')
      .split(/\s+/)
      .map((t) => t.replace(/^\d+\.+/, '').trim())
      .filter((t) => t && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t));

    const game = new ChessGame();
    const moves = [];
    for (const token of tokens) {
      const played = game.makeMove(token);
      if (!played) {
        return { ok: false, error: `Invalid or illegal move "${token}" at ply ${moves.length + 1}` };
      }
      moves.push(played.san);
    }
    if (moves.length === 0) {
      return { ok: false, error: 'No moves found in PGN.' };
    }
    return { ok: true, moves };
  }

  // --- Lightweight Alpha-Beta Engine Evaluation for Randomize Mode ---
  const PIECE_VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };

  // Piece-square tables from White's perspective (row 0 = rank 8, row 7 = rank 1)
  const PST = {
    P: [
       0,  0,  0,  0,  0,  0,  0,  0,
      50, 50, 50, 50, 50, 50, 50, 50,
      10, 10, 20, 30, 30, 20, 10, 10,
       5,  5, 10, 27, 27, 10,  5,  5,
       0,  0,  0, 24, 24,  0,  0,  0,
       5, -5,-10,  4,  4,-10, -5,  5,
       5, 10, 10,-22,-22, 10, 10,  5,
       0,  0,  0,  0,  0,  0,  0,  0,
    ],
    N: [
      -50,-40,-30,-30,-30,-30,-40,-50,
      -40,-20,  0,  0,  0,  0,-20,-40,
      -30,  0, 10, 15, 15, 10,  0,-30,
      -30,  5, 15, 20, 20, 15,  5,-30,
      -30,  0, 15, 20, 20, 15,  0,-30,
      -30,  5, 12, 15, 15, 12,  5,-30,
      -40,-20,  0,  5,  5,  0,-20,-40,
      -50,-40,-30,-30,-30,-30,-40,-50,
    ],
    B: [
      -20,-10,-10,-10,-10,-10,-10,-20,
      -10,  0,  0,  0,  0,  0,  0,-10,
      -10,  0,  8, 10, 10,  8,  0,-10,
      -10,  6,  6, 12, 12,  6,  6,-10,
      -10,  0, 12, 12, 12, 12,  0,-10,
      -10, 10, 10, 10, 10, 10, 10,-10,
      -10,  8,  0,  0,  0,  0,  8,-10,
      -20,-10,-10,-10,-10,-10,-10,-20,
    ],
    R: [
       0,  0,  0,  0,  0,  0,  0,  0,
       5, 10, 10, 10, 10, 10, 10,  5,
      -5,  0,  0,  0,  0,  0,  0, -5,
      -5,  0,  0,  0,  0,  0,  0, -5,
      -5,  0,  0,  0,  0,  0,  0, -5,
      -5,  0,  0,  0,  0,  0,  0, -5,
      -5,  0,  0,  0,  0,  0,  0, -5,
       0,  0,  0,  5,  5,  0,  0,  0,
    ],
    Q: [
      -20,-10,-10, -5, -5,-10,-10,-20,
      -10,  0,  0,  0,  0,  0,  0,-10,
      -10,  0,  5,  5,  5,  5,  0,-10,
       -5,  0,  5,  5,  5,  5,  0, -5,
        0,  0,  5,  5,  5,  5,  0, -5,
      -10,  5,  5,  5,  5,  5,  0,-10,
      -10,  0,  5,  0,  0,  0,  0,-10,
      -20,-10,-10, -5, -5,-10,-10,-20,
    ],
    K: [
      -30,-40,-40,-50,-50,-40,-40,-30,
      -30,-40,-40,-50,-50,-40,-40,-30,
      -30,-40,-40,-50,-50,-40,-40,-30,
      -30,-40,-40,-50,-50,-40,-40,-30,
      -20,-30,-30,-40,-40,-30,-30,-20,
      -10,-20,-20,-20,-20,-20,-20,-10,
       20, 20,  0,  0,  0,  0, 20, 20,
       20, 30, 10,  0,  0, 10, 30, 20,
    ],
  };

  function staticEval(game) {
    let score = 0; // positive = White advantage
    let wBishops = 0;
    let bBishops = 0;
    const wPawnFiles = [0, 0, 0, 0, 0, 0, 0, 0];
    const bPawnFiles = [0, 0, 0, 0, 0, 0, 0, 0];

    for (let sq = 0; sq < 64; sq++) {
      const p = game.board[sq];
      if (!p) continue;
      const color = p[0];
      const type = p[1];
      const r = sq >> 3;
      const c = sq & 7;
      const pstSq = color === 'w' ? sq : (7 - r) * 8 + c;
      const val = PIECE_VALUES[type] + PST[type][pstSq];
      if (color === 'w') {
        score += val;
        if (type === 'B') wBishops += 1;
        if (type === 'P') wPawnFiles[c] += 1;
      } else {
        score -= val;
        if (type === 'B') bBishops += 1;
        if (type === 'P') bPawnFiles[c] += 1;
      }
    }

    if (wBishops >= 2) score += 25;
    if (bBishops >= 2) score -= 25;

    for (let f = 0; f < 8; f++) {
      if (wPawnFiles[f] > 1) score -= 12 * (wPawnFiles[f] - 1);
      if (bPawnFiles[f] > 1) score += 12 * (bPawnFiles[f] - 1);
    }

    return game.turn === 'w' ? score : -score;
  }

  function moveOrderScore(m) {
    let s = 0;
    if (m.captured) s += 1000 + 10 * PIECE_VALUES[m.captured[1]] - PIECE_VALUES[m.piece[1]];
    if (m.promo) s += 900 + PIECE_VALUES[m.promo];
    if (m.castling) s += 120;
    const pstSq = m.piece[0] === 'w' ? m.to : (7 - (m.to >> 3)) * 8 + (m.to & 7);
    const fromPstSq = m.piece[0] === 'w' ? m.from : (7 - (m.from >> 3)) * 8 + (m.from & 7);
    s += PST[m.piece[1]][pstSq] - PST[m.piece[1]][fromPstSq];
    return s;
  }

  function quiescence(game, alpha, beta, qPly) {
    const standPat = staticEval(game);
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;
    if (qPly >= 4) return alpha;

    const tactical = game
      .legalMoves()
      .filter((m) => m.captured || m.promo === 'Q')
      .sort((a, b) => moveOrderScore(b) - moveOrderScore(a));

    for (const m of tactical) {
      const next = game.clone();
      next._applyRaw(m);
      const score = -quiescence(next, -beta, -alpha, qPly + 1);
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }

  function negamax(game, depth, alpha, beta, ply) {
    const legal = game.legalMoves();
    if (legal.length === 0) {
      return game.inCheck() ? -100000 + ply : 0;
    }
    if (depth <= 0) {
      return quiescence(game, alpha, beta, 0);
    }

    legal.sort((a, b) => moveOrderScore(b) - moveOrderScore(a));

    let best = -1000000;
    for (const m of legal) {
      const next = game.clone();
      next._applyRaw(m);
      const score = -negamax(next, depth - 1, -beta, -alpha, ply + 1);
      if (score > best) best = score;
      if (score > alpha) alpha = score;
      if (alpha >= beta) break;
    }
    return best;
  }

  const evalCache = new Map();

  function positionKey(game) {
    const c = game.castling;
    return `${game.board.join(',')}|${game.turn}|${c.wK ? 1 : 0}${c.wQ ? 1 : 0}${c.bK ? 1 : 0}${c.bQ ? 1 : 0}|${game.ep ?? '-'}`;
  }

  // shortcut: depth-3 alpha-beta + qsearch without transposition table, upgrade to TT + depth 4+ if deeper tactics needed
  function rankMoves(game, depth = 3, threshold = 20) {
    const key = `${positionKey(game)}|d${depth}`;
    let ranked = evalCache.get(key);
    if (!ranked) {
      const legal = game.legalMoves();
      legal.sort((a, b) => moveOrderScore(b) - moveOrderScore(a));
      ranked = legal.map((m) => {
        const next = game.clone();
        next._applyRaw(m);
        const score = -negamax(next, depth - 1, -1000000, 1000000, 1);
        return { move: m, san: game.moveToSan(m, legal), score };
      });
      ranked.sort((a, b) => b.score - a.score);
      if (evalCache.size >= 64) {
        evalCache.delete(evalCache.keys().next().value);
      }
      evalCache.set(key, ranked);
    }

    if (ranked.length === 0) {
      return { ranked: [], bestScore: 0, bestMoves: [] };
    }
    const bestScore = ranked[0].score;
    const bestMoves = ranked.filter((r) => r.score >= bestScore - threshold);
    return { ranked, bestScore, bestMoves };
  }

  const api = {
    START_FEN,
    FILES,
    RANKS,
    ChessGame,
    sqToCoord,
    coordToSq,
    parsePgnMoves,
    rankMoves,
  };

  root.ChessEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
