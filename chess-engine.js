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

  const api = {
    START_FEN,
    FILES,
    RANKS,
    ChessGame,
    sqToCoord,
    coordToSq,
    parsePgnMoves,
  };

  root.ChessEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
