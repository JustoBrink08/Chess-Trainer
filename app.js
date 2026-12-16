(function () {
  'use strict';

  const { ChessGame, FILES, RANKS, sqToCoord, parsePgnMoves, rankMoves } = window.ChessEngine;
  const { PIECE_SVGS } = window.PIECE_SVGS ? window : { PIECE_SVGS: globalThis.PIECE_SVGS };
  const { scheduleReview, isDue, formatInterval, cardStatus } = window.SRS;

  const STORAGE_SRS = 'chessreps_srs_v1';
  const STORAGE_STATS = 'chessreps_stats_v1';
  const STORAGE_CUSTOM = 'chessreps_custom_v1';

  const state = {
    mode: 'learn',       // 'learn' | 'practice' | 'randomize'
    submode: 'srs',      // 'srs' | 'drill'
    filter: 'all',       // 'all' | 'w' | 'b' | 'due'
    search: '',
    customLines: loadJson(STORAGE_CUSTOM, []),
    srs: loadJson(STORAGE_SRS, {}),
    stats: loadJson(STORAGE_STATS, { streak: 0, bestStreak: 0 }),
    currentLineId: null,
    randomRun: null,
    flipped: false,
    game: new ChessGame(),
    ply: 0,
    maxReachedPly: 0,
    selectedSq: null,
    lastMove: null,
    errorSq: null,
    hintShown: false,
    autoHint: true,
    mistakes: 0,
    ratedThisRun: false,
    feedback: null,      // { kind: 'error'|'success'|'info', badge, tag, text }
    opponentTimer: null,
    errorTimer: null,
  };

  // DOM refs
  const el = {
    modeLearnBtn: document.getElementById('modeLearnBtn'),
    modePracticeBtn: document.getElementById('modePracticeBtn'),
    modeRandomizeBtn: document.getElementById('modeRandomizeBtn'),
    statDue: document.getElementById('statDue'),
    statStreak: document.getElementById('statStreak'),
    statMastered: document.getElementById('statMastered'),
    searchInput: document.getElementById('searchInput'),
    filterChips: Array.from(document.querySelectorAll('.filter-chip')),
    openingList: document.getElementById('openingList'),
    addCustomBtn: document.getElementById('addCustomBtn'),
    lineColorDot: document.getElementById('lineColorDot'),
    lineOpening: document.getElementById('lineOpening'),
    lineEco: document.getElementById('lineEco'),
    lineTitle: document.getElementById('lineTitle'),
    flipBoardBtn: document.getElementById('flipBoardBtn'),
    resetLineBtn: document.getElementById('resetLineBtn'),
    boardWrapper: document.getElementById('boardWrapper'),
    chessboard: document.getElementById('chessboard'),
    arrowOverlay: document.getElementById('boardArrowOverlay'),
    turnPrompt: document.getElementById('turnPrompt'),
    progressText: document.getElementById('progressText'),
    practiceSubmodeBar: document.getElementById('practiceSubmodeBar'),
    submodeBtns: Array.from(document.querySelectorAll('.submode-btn')),
    progressBar: document.getElementById('progressBar'),
    coachCard: document.getElementById('coachCard'),
    coachBadge: document.getElementById('coachBadge'),
    coachMoveTag: document.getElementById('coachMoveTag'),
    coachText: document.getElementById('coachText'),
    completionCard: document.getElementById('completionCard'),
    completionTitle: document.getElementById('completionTitle'),
    completionSummary: document.getElementById('completionSummary'),
    srsRatingRow: document.getElementById('srsRatingRow'),
    srsButtons: Array.from(document.querySelectorAll('.srs-btn')),
    hardEta: document.getElementById('hardEta'),
    goodEta: document.getElementById('goodEta'),
    easyEta: document.getElementById('easyEta'),
    retryLineBtn: document.getElementById('retryLineBtn'),
    nextLineBtn: document.getElementById('nextLineBtn'),
    autoHintToggleWrap: document.getElementById('autoHintToggleWrap'),
    autoHintToggle: document.getElementById('autoHintToggle'),
    moveList: document.getElementById('moveList'),
    prevMoveBtn: document.getElementById('prevMoveBtn'),
    hintOrNextBtn: document.getElementById('hintOrNextBtn'),
    quickNextBtn: document.getElementById('quickNextBtn'),
    customModal: document.getElementById('customModal'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    cancelModalBtn: document.getElementById('cancelModalBtn'),
    customLineForm: document.getElementById('customLineForm'),
    customOpening: document.getElementById('customOpening'),
    customName: document.getElementById('customName'),
    customColor: document.getElementById('customColor'),
    customEco: document.getElementById('customEco'),
    customPgn: document.getElementById('customPgn'),
    customFormError: document.getElementById('customFormError'),
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }

  function allLines() {
    return [...window.OPENINGS, ...state.customLines];
  }

  function currentLine() {
    if (state.mode === 'randomize' && state.randomRun) return state.randomRun;
    const lines = allLines();
    return lines.find((l) => l.id === state.currentLineId) || lines[0];
  }

  function formatEval(cp) {
    if (Math.abs(cp) >= 90000) return cp > 0 ? '+M' : '-M';
    const val = (cp / 100).toFixed(2);
    return cp >= 0 ? `+${val}` : val;
  }

  function isRunCompleted(line) {
    if (state.mode === 'randomize') {
      return state.game.isCheckmate() || state.game.isStalemate();
    }
    return state.ply >= line.moves.length || state.game.isCheckmate() || state.game.isStalemate();
  }

  function boardBottomIsBlack() {
    const line = currentLine();
    return state.flipped ? line.color === 'w' : line.color === 'b';
  }

  function clearTimers() {
    if (state.opponentTimer) {
      clearTimeout(state.opponentTimer);
      state.opponentTimer = null;
    }
    if (state.errorTimer) {
      clearTimeout(state.errorTimer);
      state.errorTimer = null;
    }
  }

  function selectLine(lineId, keepFlip = false) {
    if (state.mode === 'randomize') {
      startRandomizedRun(lineId, keepFlip);
      return;
    }
    clearTimers();
    const lines = allLines();
    const line = lines.find((l) => l.id === lineId) || lines[0];
    state.currentLineId = line.id;
    state.randomRun = null;
    if (!keepFlip) state.flipped = false;
    state.game = new ChessGame();
    state.ply = 0;
    state.maxReachedPly = 0;
    state.selectedSq = null;
    state.lastMove = null;
    state.errorSq = null;
    state.hintShown = false;
    state.mistakes = 0;
    state.ratedThisRun = false;
    state.feedback = null;

    renderAll();
    maybePlayOpponentTurn();
  }

  function startRandomizedRun(preferredLineId = null, keepFlip = false) {
    clearTimers();
    const pool = filteredLines();
    const all = allLines();
    const candidates = pool.length > 0 ? pool : all;
    let line;
    if (preferredLineId) {
      line = all.find((l) => l.id === preferredLineId) || candidates[0];
    } else {
      const others = candidates.length > 1 ? candidates.filter((l) => l.id !== state.currentLineId) : candidates;
      line = others[Math.floor(Math.random() * others.length)];
    }

    state.currentLineId = line.id;
    if (!keepFlip) state.flipped = false;
    state.game = new ChessGame();
    state.ply = 0;
    state.maxReachedPly = 0;
    state.selectedSq = null;
    state.lastMove = null;
    state.errorSq = null;
    state.hintShown = false;
    state.mistakes = 0;
    state.ratedThisRun = false;
    state.feedback = null;
    state.randomRun = {
      id: line.id,
      opening: line.opening,
      name: `${line.name} (Random)`,
      eco: line.eco,
      color: line.color,
      bookMoves: line.moves.slice(),
      moves: [],
      notes: line.notes || {},
    };

    renderAll();
    maybePlayOpponentTurn();
  }

  function jumpToPly(targetPly) {
    clearTimers();
    const line = currentLine();
    const minPly = state.mode === 'randomize' && line.color === 'b' ? 1 : 0;
    const clamped = Math.max(minPly, Math.min(targetPly, line.moves.length));
    if (state.mode === 'randomize') {
      line.moves = line.moves.slice(0, clamped);
    }
    const g = new ChessGame();
    let last = null;
    for (let i = 0; i < clamped; i++) {
      const mv = g.makeMove(line.moves[i]);
      if (!mv) break;
      last = { from: mv.from, to: mv.to };
    }
    state.game = g;
    state.ply = clamped;
    state.selectedSq = null;
    state.lastMove = last;
    state.errorSq = null;
    state.hintShown = false;
    state.feedback = null;
    renderAll();
  }

  function inRandomBookPhase(line) {
    return state.mode === 'randomize' && state.ply < line.bookMoves.length;
  }

  function expectedMoveObj() {
    const line = currentLine();
    if (state.mode === 'randomize') {
      if (!isUserTurn() || isRunCompleted(line)) return null;
      if (inRandomBookPhase(line)) {
        const san = line.bookMoves[state.ply];
        const parsed = state.game.parseSan(san);
        return parsed ? { ...parsed, san } : null;
      }
      const res = rankMoves(state.game);
      if (res.bestMoves.length === 0) return null;
      const top = res.bestMoves[0];
      return { ...top.move, san: top.san, score: top.score };
    }
    if (state.ply >= line.moves.length) return null;
    const san = line.moves[state.ply];
    const parsed = state.game.parseSan(san);
    return parsed ? { ...parsed, san } : null;
  }

  function isUserTurn() {
    const line = currentLine();
    return !isRunCompleted(line) && state.game.turn === line.color;
  }

  function maybePlayOpponentTurn() {
    const line = currentLine();
    if (isRunCompleted(line)) return;
    if (state.game.turn === line.color) return;

    state.opponentTimer = setTimeout(() => {
      state.opponentTimer = null;
      let san = null;
      if (state.mode === 'randomize') {
        if (inRandomBookPhase(line)) {
          san = line.bookMoves[state.ply];
        } else {
          const res = rankMoves(state.game, 3, 25);
          if (res.bestMoves.length > 0) {
            const topPool = res.bestMoves.slice(0, 3);
            san = topPool[Math.floor(Math.random() * topPool.length)].san;
          }
        }
      } else {
        san = line.moves[state.ply];
      }

      if (!san) return;
      const played = state.game.makeMove(san);
      if (!played) return;
      if (state.mode === 'randomize') {
        const wasBook = inRandomBookPhase(line);
        line.moves.push(played.san);
        state.ply += 1;
        if (wasBook && !inRandomBookPhase(line)) {
          state.feedback = {
            kind: 'info',
            badge: 'ENGINE ROUTE',
            tag: played.san,
            text: 'Opening complete — now find the best engine moves!',
          };
        }
      } else {
        state.ply += 1;
      }
      state.maxReachedPly = Math.max(state.maxReachedPly, state.ply);
      state.lastMove = { from: played.from, to: played.to };
      state.selectedSq = null;
      state.hintShown = false;
      if (isRunCompleted(line)) {
        onLineCompleted();
      } else {
        renderAll();
      }
    }, 280);
  }

  function triggerBoardShake(toSq) {
    state.errorSq = toSq;
    el.boardWrapper.classList.remove('shake');
    void el.boardWrapper.offsetWidth;
    el.boardWrapper.classList.add('shake');

    if (state.errorTimer) clearTimeout(state.errorTimer);
    state.errorTimer = setTimeout(() => {
      state.errorSq = null;
      renderBoard();
    }, 550);
  }

  function attemptUserMove(fromSq, toSq) {
    if (!isUserTurn()) return false;
    const line = currentLine();

    if (state.mode === 'randomize' && !inRandomBookPhase(line)) {
      const evalRes = rankMoves(state.game);
      if (evalRes.ranked.length === 0) return false;
      const bestMatch = evalRes.bestMoves.find((r) => r.move.from === fromSq && r.move.to === toSq);
      const playedEntry = bestMatch || evalRes.ranked.find((r) => r.move.from === fromSq && r.move.to === toSq);
      if (!playedEntry) return false;

      if (bestMatch) {
        const played = state.game.makeMove(bestMatch.move);
        if (!played) return false;
        line.moves.push(played.san);
        state.ply += 1;
        state.maxReachedPly = Math.max(state.maxReachedPly, state.ply);
        state.lastMove = { from: played.from, to: played.to };
        state.selectedSq = null;
        state.errorSq = null;
        state.hintShown = false;

        const altSans = evalRes.bestMoves.slice(0, 3).map((m) => m.san);
        state.feedback = {
          kind: 'success',
          badge: 'BEST ENGINE MOVE',
          tag: `${played.san} (${formatEval(bestMatch.score)})`,
          text: evalRes.bestMoves.length > 1
            ? `Top engine choice (best moves: ${altSans.join(', ')}).`
            : 'Only best engine move — great find!',
        };

        if (isRunCompleted(line)) {
          onLineCompleted();
        } else {
          renderAll();
          maybePlayOpponentTurn();
        }
        return true;
      }

      state.mistakes += 1;
      state.selectedSq = null;
      const top = evalRes.ranked[0];
      state.feedback = {
        kind: 'error',
        badge: 'TRY AGAIN',
        tag: `${playedEntry.san} (${formatEval(playedEntry.score)}) ✕`,
        text: `Not a best engine move. Best: ${top.san} (${formatEval(top.score)}).`,
      };
      triggerBoardShake(toSq);
      renderAll();
      return false;
    }

    const exp = expectedMoveObj();
    if (!exp) return false;

    const promo = exp.promo && fromSq === exp.from && toSq === exp.to ? exp.promo : undefined;
    const candidate = state.game.clone();
    const played = candidate.makeMove({ from: fromSq, to: toSq, promo });
    if (!played) return false;

    const isCorrect =
      fromSq === exp.from &&
      toSq === exp.to &&
      (!exp.promo || played.promo === exp.promo);

    if (isCorrect) {
      state.game = candidate;
      if (state.mode === 'randomize') line.moves.push(played.san);
      state.ply += 1;
      state.maxReachedPly = Math.max(state.maxReachedPly, state.ply);
      state.lastMove = { from: played.from, to: played.to };
      state.selectedSq = null;
      state.errorSq = null;
      state.hintShown = false;

      if (state.mode === 'learn') {
        const note = line.notes && line.notes[state.ply - 1];
        state.feedback = {
          kind: 'success',
          badge: 'GOOD MOVE',
          tag: played.san,
          text: note || `Played ${played.san}.`,
        };
      } else if (state.mode === 'randomize') {
        const enteredEngine = !inRandomBookPhase(line);
        state.feedback = {
          kind: 'success',
          badge: enteredEngine ? 'ENGINE ROUTE' : 'OPENING BOOK',
          tag: played.san,
          text: enteredEngine
            ? 'Opening complete — now find the best engine moves!'
            : (line.notes?.[state.ply - 1] || 'Good opening move — keep following the line.'),
        };
      } else {
        state.feedback = {
          kind: 'success',
          badge: 'CORRECT',
          tag: played.san,
          text: state.ply >= line.moves.length ? 'Line complete!' : 'Keep going — play the next move.',
        };
      }

      if (isRunCompleted(line)) {
        onLineCompleted();
      } else {
        renderAll();
        maybePlayOpponentTurn();
      }
      return true;
    }

    // Wrong move
    state.mistakes += 1;
    state.selectedSq = null;
    if (state.mode === 'practice' && state.submode === 'drill' && state.stats.streak > 0) {
      state.stats.streak = 0;
      saveJson(STORAGE_STATS, state.stats);
    }

    state.feedback = {
      kind: 'error',
      badge: state.mode === 'practice' && state.submode === 'drill' ? 'STREAK RESET' : 'TRY AGAIN',
      tag: `${played.san} ✕`,
      text: state.mode === 'learn'
        ? `Expected ${exp.san}. ${line.notes?.[state.ply] || ''}`
        : state.mode === 'randomize'
          ? `Not ${played.san}. Play the ${line.opening} book move or click Hint.`
          : `Not ${played.san}. Try another move or click Hint.`,
    };

    triggerBoardShake(toSq);
    renderAll();
    return false;
  }

  function onLineCompleted() {
    if (state.mode === 'practice' && state.submode === 'drill') {
      if (state.mistakes === 0) {
        state.stats.streak += 1;
        state.stats.bestStreak = Math.max(state.stats.bestStreak, state.stats.streak);
        saveJson(STORAGE_STATS, state.stats);
      }
    }
    renderAll();
  }

  function applySrsRating(quality) {
    const line = currentLine();
    state.srs[line.id] = scheduleReview(state.srs[line.id], quality);
    state.ratedThisRun = true;
    saveJson(STORAGE_SRS, state.srs);
    renderHeaderStats();
    renderSidebar();
  }

  function goToNextLine() {
    if (state.mode === 'randomize') {
      startRandomizedRun();
      return;
    }
    const line = currentLine();
    // Auto-record SRS review if user finished a Practice (SRS) run and clicked Next directly
    if (
      state.mode === 'practice' &&
      state.submode === 'srs' &&
      state.ply >= line.moves.length &&
      !state.ratedThisRun
    ) {
      applySrsRating(state.mistakes === 0 ? 3 : 1);
    }

    const lines = filteredLines();
    const pool = lines.length > 0 ? lines : allLines();

    if (state.mode === 'practice' && state.submode === 'srs') {
      const dueLine = pool.find((l) => l.id !== line.id && isDue(state.srs[l.id]));
      if (dueLine) {
        selectLine(dueLine.id);
        return;
      }
    }

    if (state.mode === 'practice' && state.submode === 'drill' && pool.length > 1) {
      const others = pool.filter((l) => l.id !== line.id);
      const pick = others[Math.floor(Math.random() * others.length)];
      selectLine(pick.id);
      return;
    }

    const idx = pool.findIndex((l) => l.id === line.id);
    const next = pool[(idx + 1) % pool.length];
    selectLine(next.id);
  }

  function filteredLines() {
    const q = state.search.trim().toLowerCase();
    return allLines().filter((line) => {
      if (state.filter === 'w' && line.color !== 'w') return false;
      if (state.filter === 'b' && line.color !== 'b') return false;
      if (state.filter === 'due' && !isDue(state.srs[line.id])) return false;
      if (q) {
        const hay = `${line.opening} ${line.name} ${line.eco || ''} ${line.category || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  // --- Rendering ---
  function renderAll() {
    renderHeaderStats();
    renderModeControls();
    renderSidebar();
    renderBoardHeader();
    renderBoard();
    renderCoachAndCompletion();
    renderMoveList();
    renderBottomControls();
  }

  function renderHeaderStats() {
    const lines = allLines();
    let dueCount = 0;
    let masteredCount = 0;
    for (const l of lines) {
      const card = state.srs[l.id];
      if (isDue(card)) dueCount += 1;
      if (card && card.intervalDays >= 6 && !isDue(card)) masteredCount += 1;
    }
    el.statDue.textContent = String(dueCount);
    el.statStreak.textContent = state.stats.bestStreak > 0
      ? `${state.stats.streak} (${state.stats.bestStreak})`
      : String(state.stats.streak);
    el.statMastered.textContent = String(masteredCount);
  }

  function renderModeControls() {
    el.modeLearnBtn.classList.toggle('active', state.mode === 'learn');
    el.modeLearnBtn.setAttribute('aria-selected', String(state.mode === 'learn'));
    el.modePracticeBtn.classList.toggle('active', state.mode === 'practice');
    el.modePracticeBtn.setAttribute('aria-selected', String(state.mode === 'practice'));
    el.modeRandomizeBtn.classList.toggle('active', state.mode === 'randomize');
    el.modeRandomizeBtn.setAttribute('aria-selected', String(state.mode === 'randomize'));

    el.practiceSubmodeBar.classList.toggle('hidden', state.mode !== 'practice');
    el.submodeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.submode === state.submode);
    });
    el.autoHintToggleWrap.classList.toggle('hidden', state.mode !== 'learn');
  }

  function renderSidebar() {
    const lines = filteredLines();
    const grouped = new Map();
    for (const l of lines) {
      if (!grouped.has(l.opening)) grouped.set(l.opening, []);
      grouped.get(l.opening).push(l);
    }

    el.openingList.innerHTML = '';
    if (lines.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'opening-group-title';
      empty.textContent = 'No matching lines found.';
      el.openingList.appendChild(empty);
      return;
    }

    for (const [opening, groupLines] of grouped.entries()) {
      const groupWrap = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'opening-group-title';
      title.textContent = opening;
      groupWrap.appendChild(title);

      for (const l of groupLines) {
        const btn = document.createElement('button');
        btn.className = `line-item${l.id === state.currentLineId ? ' active' : ''}`;
        const status = cardStatus(state.srs[l.id]);
        btn.innerHTML = `
          <span class="line-item-left">
            <span class="color-dot ${l.color}"></span>
            <span class="line-item-name">${escapeHtml(l.name)}</span>
          </span>
          <span class="line-badge ${status.kind}">${escapeHtml(status.label)}</span>
        `;
        btn.addEventListener('click', () => selectLine(l.id));
        groupWrap.appendChild(btn);
      }

      el.openingList.appendChild(groupWrap);
    }
  }

  function renderBoardHeader() {
    const line = currentLine();
    el.lineColorDot.className = `color-dot ${line.color}`;
    el.lineColorDot.title = line.color === 'w' ? 'Playing as White' : 'Playing as Black';
    el.lineOpening.textContent = line.opening;
    el.lineEco.textContent = line.eco || 'PGN';
    el.lineTitle.textContent = line.name;

    if (state.mode === 'randomize') {
      if (inRandomBookPhase(line)) {
        el.progressText.textContent = `Book ${state.ply} / ${line.bookMoves.length}`;
        el.progressBar.style.width = `${Math.round((state.ply / line.bookMoves.length) * 100)}%`;
      } else {
        el.progressText.textContent = `Engine · ${state.ply} plies`;
        el.progressBar.style.width = '100%';
      }
    } else {
      const total = line.moves.length;
      el.progressText.textContent = `${state.ply} / ${total} plies`;
      el.progressBar.style.width = total > 0 ? `${Math.round((state.ply / total) * 100)}%` : '0%';
    }

    el.turnPrompt.className = 'turn-prompt';
    if (isRunCompleted(line)) {
      el.turnPrompt.textContent = 'Line completed';
      el.turnPrompt.classList.add('ok');
    } else if (isUserTurn()) {
      el.turnPrompt.textContent = `Your move (${line.color === 'w' ? 'White' : 'Black'})`;
    } else {
      el.turnPrompt.textContent = `Opponent thinking…`;
    }
  }

  function renderBoard() {
    const blackBottom = boardBottomIsBlack();
    const legalFromSelected = state.selectedSq !== null && isUserTurn()
      ? state.game.legalMoves(state.selectedSq)
      : [];
    const legalTargets = new Map(legalFromSelected.map((m) => [m.to, m]));

    const showGuide =
      isUserTurn() &&
      ((state.mode === 'learn' && state.autoHint) || state.hintShown);
    const exp = showGuide ? expectedMoveObj() : null;
    const checkKingSq = state.game.inCheck() ? state.game.findKing(state.game.turn) : -1;

    el.chessboard.innerHTML = '';
    for (let vr = 0; vr < 8; vr++) {
      for (let vc = 0; vc < 8; vc++) {
        const r = blackBottom ? 7 - vr : vr;
        const c = blackBottom ? 7 - vc : vc;
        const sq = r * 8 + c;
        const isLight = (r + c) % 2 === 0;

        const sqDiv = document.createElement('div');
        sqDiv.className = `square ${isLight ? 'light' : 'dark'}`;
        sqDiv.dataset.sq = String(sq);

        if (state.lastMove && (sq === state.lastMove.from || sq === state.lastMove.to)) {
          sqDiv.classList.add('last-move');
        }
        if (state.selectedSq === sq) sqDiv.classList.add('selected');
        if (exp && (sq === exp.from || sq === exp.to)) sqDiv.classList.add('hint-sq');
        if (state.errorSq === sq) sqDiv.classList.add('error-sq');
        if (sq === checkKingSq) sqDiv.classList.add('check-sq');

        if (vc === 0) {
          const rankLabel = document.createElement('span');
          rankLabel.className = 'coord-rank';
          rankLabel.textContent = RANKS[r];
          sqDiv.appendChild(rankLabel);
        }
        if (vr === 7) {
          const fileLabel = document.createElement('span');
          fileLabel.className = 'coord-file';
          fileLabel.textContent = FILES[c];
          sqDiv.appendChild(fileLabel);
        }

        const legalTarget = legalTargets.get(sq);
        if (legalTarget) {
          const marker = document.createElement('span');
          marker.className = state.game.board[sq] ? 'legal-capture' : 'legal-dot';
          sqDiv.appendChild(marker);
        }

        const piece = state.game.board[sq];
        if (piece) {
          const pieceDiv = document.createElement('div');
          pieceDiv.className = 'piece';
          pieceDiv.innerHTML = PIECE_SVGS[piece];
          sqDiv.appendChild(pieceDiv);
        }

        el.chessboard.appendChild(sqDiv);
      }
    }

    renderArrowOverlay(exp, blackBottom);
  }

  function renderArrowOverlay(exp, blackBottom) {
    el.arrowOverlay.innerHTML = '';
    if (!exp) return;

    const toCenter = (sq) => {
      const r = sq >> 3;
      const c = sq & 7;
      const vr = blackBottom ? 7 - r : r;
      const vc = blackBottom ? 7 - c : c;
      return { x: vc * 100 + 50, y: vr * 100 + 50 };
    };

    const from = toCenter(exp.from);
    const to = toCenter(exp.to);
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len = Math.hypot(dx, dy) || 1;
    // Shorten tip slightly so arrowhead sits cleanly inside target square
    const endX = to.x - (dx / len) * 18;
    const endY = to.y - (dy / len) * 18;

    el.arrowOverlay.innerHTML = `
      <defs>
        <marker id="guideArrowHead" markerWidth="4" markerHeight="4" refX="2.5" refY="2" orient="auto">
          <polygon points="0 0, 4 2, 0 4" fill="rgba(16, 185, 129, 0.88)" />
        </marker>
      </defs>
      <line x1="${from.x}" y1="${from.y}" x2="${endX}" y2="${endY}"
        stroke="rgba(16, 185, 129, 0.78)" stroke-width="14" stroke-linecap="round"
        marker-end="url(#guideArrowHead)" />
    `;
  }

  function renderCoachAndCompletion() {
    const line = currentLine();
    const completed = isRunCompleted(line);

    el.coachCard.className = 'coach-card';
    if (state.feedback) {
      if (state.feedback.kind === 'error') el.coachCard.classList.add('is-error');
      if (state.feedback.kind === 'success') el.coachCard.classList.add('is-success');
      el.coachBadge.textContent = state.feedback.badge;
      el.coachMoveTag.textContent = state.feedback.tag || '';
      el.coachText.textContent = state.feedback.text;
    } else if (state.mode === 'learn') {
      const exp = expectedMoveObj();
      const note = (line.notes && line.notes[state.ply]) || (state.ply > 0 && line.notes && line.notes[state.ply - 1]);
      el.coachBadge.textContent = 'KEY IDEA';
      el.coachMoveTag.textContent = exp && state.autoHint ? exp.san : '';
      el.coachText.textContent = note || (exp ? `Play ${exp.san} to continue the line.` : 'Line complete.');
    } else if (state.mode === 'randomize') {
      const inBook = inRandomBookPhase(line);
      el.coachBadge.textContent = inBook ? 'OPENING BOOK' : 'ENGINE ROUTE';
      el.coachMoveTag.textContent = '';
      el.coachText.textContent = inBook
        ? 'Play the opening line from move 1 before entering randomized engine routes.'
        : 'Opening complete — find a best engine move as the opponent plays randomized routes.';
    } else {
      el.coachBadge.textContent = state.submode === 'srs' ? 'SPACED REP' : 'STREAK DRILL';
      el.coachMoveTag.textContent = '';
      el.coachText.textContent = state.submode === 'srs'
        ? 'Play the line from memory. Accuracy schedules your next review.'
        : 'Play the entire line without mistakes to build your streak.';
    }

    el.completionCard.classList.toggle('hidden', !completed);
    if (!completed) return;

    if (state.mode === 'learn') {
      el.completionTitle.textContent = 'Line Learned!';
      el.completionSummary.textContent = `You walked through all ${line.moves.length} plies of ${line.name}. Switch to Practice & Drill to lock it into memory.`;
      el.srsRatingRow.classList.add('hidden');
      el.nextLineBtn.textContent = 'Practice Now →';
    } else if (state.mode === 'randomize') {
      const clean = state.mistakes === 0;
      el.completionTitle.textContent = clean ? 'Perfect Engine Run!' : `Random Drill Complete (${state.mistakes} mistake${state.mistakes > 1 ? 's' : ''})`;
      el.completionSummary.textContent = clean
        ? 'Every move matched the engine’s top choices!'
        : `Finished with ${state.mistakes} mistake${state.mistakes > 1 ? 's' : ''}. Retry this position or jump to a new random line.`;
      el.srsRatingRow.classList.add('hidden');
      el.nextLineBtn.textContent = 'Next Random →';
    } else if (state.submode === 'srs') {
      const clean = state.mistakes === 0;
      el.completionTitle.textContent = clean ? 'Clean Recall!' : `Completed (${state.mistakes} mistake${state.mistakes > 1 ? 's' : ''})`;
      el.completionSummary.textContent = clean
        ? 'Zero mistakes. Choose how easy this line felt to schedule your next review.'
        : 'You finished the line. Rate recall difficulty to bring it back sooner.';
      el.srsRatingRow.classList.remove('hidden');

      const card = state.srs[line.id];
      el.hardEta.textContent = formatInterval(scheduleReview(card, 2).intervalDays);
      el.goodEta.textContent = formatInterval(scheduleReview(card, 3).intervalDays);
      el.easyEta.textContent = formatInterval(scheduleReview(card, 4).intervalDays);

      const recommendedQ = clean ? 3 : 1;
      el.srsButtons.forEach((btn) => {
        btn.classList.toggle('recommended', Number(btn.dataset.quality) === recommendedQ);
      });
      el.nextLineBtn.textContent = 'Next Due →';
    } else {
      const clean = state.mistakes === 0;
      el.completionTitle.textContent = clean ? `Streak: ${state.stats.streak}!` : 'Line Finished';
      el.completionSummary.textContent = clean
        ? `Mistake-free run! Best streak: ${state.stats.bestStreak}.`
        : `Made ${state.mistakes} mistake${state.mistakes > 1 ? 's' : ''}. Retry for a clean streak or jump to the next line.`;
      el.srsRatingRow.classList.add('hidden');
      el.nextLineBtn.textContent = 'Next Drill →';
    }
  }

  function renderMoveList() {
    const line = currentLine();
    el.moveList.innerHTML = '';

    for (let i = 0; i < line.moves.length; i++) {
      if (i % 2 === 0) {
        const num = document.createElement('span');
        num.className = 'move-num';
        num.textContent = `${Math.floor(i / 2) + 1}.`;
        el.moveList.appendChild(num);
      }

      const played = i < state.ply;
      const hiddenInPractice = state.mode === 'practice' && i >= state.maxReachedPly;

      const btn = document.createElement('button');
      btn.className = 'move-pill';
      if (i === state.ply - 1) btn.classList.add('active');
      if (!played) btn.classList.add('unplayed');
      btn.textContent = hiddenInPractice ? '•••' : line.moves[i];
      btn.disabled = hiddenInPractice;
      btn.addEventListener('click', () => jumpToPly(i + 1));
      el.moveList.appendChild(btn);
    }
  }

  function renderBottomControls() {
    const line = currentLine();
    const minPly = state.mode === 'randomize' && line.color === 'b' ? 1 : 0;
    el.prevMoveBtn.disabled = state.ply <= minPly;
    if (state.mode === 'learn') {
      el.hintOrNextBtn.textContent = 'Step →';
      el.hintOrNextBtn.disabled = state.ply >= line.moves.length;
    } else {
      el.hintOrNextBtn.textContent = 'Hint';
      el.hintOrNextBtn.disabled = !isUserTurn();
    }
  }

  // --- Board Pointer Interaction (Drag & Drop + Click-to-Move) ---
  let dragState = null;

  function sqFromPoint(clientX, clientY) {
    const rect = el.chessboard.getBoundingClientRect();
    if (
      clientX < rect.left || clientX > rect.right ||
      clientY < rect.top || clientY > rect.bottom
    ) {
      return -1;
    }
    const vc = Math.min(7, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * 8)));
    const vr = Math.min(7, Math.max(0, Math.floor(((clientY - rect.top) / rect.height) * 8)));
    const blackBottom = boardBottomIsBlack();
    const r = blackBottom ? 7 - vr : vr;
    const c = blackBottom ? 7 - vc : vc;
    return r * 8 + c;
  }

  el.chessboard.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !isUserTurn()) return;
    const sq = sqFromPoint(e.clientX, e.clientY);
    if (sq < 0) return;

    const piece = state.game.board[sq];
    if (piece && piece[0] === state.game.turn) {
      const sqEl = el.chessboard.querySelector(`.square[data-sq="${sq}"] .piece`);
      const rect = el.chessboard.getBoundingClientRect();
      dragState = {
        fromSq: sq,
        piece,
        startX: e.clientX,
        startY: e.clientY,
        isDragging: false,
        sqSize: rect.width / 8,
        originPieceEl: sqEl,
        ghostEl: null,
      };
      e.preventDefault();
    } else if (state.selectedSq !== null) {
      // Clicking a destination square when a piece is already selected
      const moved = attemptUserMove(state.selectedSq, sq);
      if (!moved) {
        state.selectedSq = null;
        renderBoard();
      }
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    const dist = Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY);
    if (!dragState.isDragging && dist > 6) {
      dragState.isDragging = true;
      state.selectedSq = dragState.fromSq;
      renderBoard();
      const freshOrigin = el.chessboard.querySelector(`.square[data-sq="${dragState.fromSq}"] .piece`);
      if (freshOrigin) freshOrigin.classList.add('dragging-origin');

      const ghost = document.createElement('div');
      ghost.className = 'drag-ghost';
      ghost.style.width = `${dragState.sqSize * 0.9}px`;
      ghost.style.height = `${dragState.sqSize * 0.9}px`;
      ghost.innerHTML = PIECE_SVGS[dragState.piece];
      document.body.appendChild(ghost);
      dragState.ghostEl = ghost;
    }
    if (dragState.isDragging && dragState.ghostEl) {
      dragState.ghostEl.style.left = `${e.clientX}px`;
      dragState.ghostEl.style.top = `${e.clientY}px`;
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!dragState) return;
    const ds = dragState;
    dragState = null;

    if (ds.ghostEl) ds.ghostEl.remove();
    const dropSq = sqFromPoint(e.clientX, e.clientY);

    if (ds.isDragging) {
      if (dropSq >= 0 && dropSq !== ds.fromSq) {
        attemptUserMove(ds.fromSq, dropSq);
      } else {
        renderBoard();
      }
      return;
    }

    // Click behavior
    if (state.selectedSq === ds.fromSq) {
      state.selectedSq = null;
    } else if (state.selectedSq !== null) {
      if (!attemptUserMove(state.selectedSq, ds.fromSq)) {
        state.selectedSq = ds.fromSq;
      }
    } else {
      state.selectedSq = ds.fromSq;
    }
    renderBoard();
  });

  // --- UI Event Wiring ---
  function setMode(mode) {
    state.mode = mode;
    if (mode === 'randomize') {
      startRandomizedRun(null, true);
    } else {
      selectLine(state.currentLineId, true);
    }
  }

  el.modeLearnBtn.addEventListener('click', () => setMode('learn'));
  el.modePracticeBtn.addEventListener('click', () => setMode('practice'));
  el.modeRandomizeBtn.addEventListener('click', () => setMode('randomize'));

  el.submodeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.submode = btn.dataset.submode;
      selectLine(state.currentLineId, true);
    });
  });

  el.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderSidebar();
  });

  el.filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.filter = chip.dataset.filter;
      el.filterChips.forEach((c) => c.classList.toggle('active', c === chip));
      renderSidebar();
    });
  });

  el.flipBoardBtn.addEventListener('click', () => {
    state.flipped = !state.flipped;
    renderBoard();
  });

  el.resetLineBtn.addEventListener('click', () => {
    if (state.mode === 'randomize' && state.randomRun) {
      startRandomizedRun(state.randomRun.id, true);
    } else {
      selectLine(state.currentLineId, true);
    }
  });
  el.retryLineBtn.addEventListener('click', () => {
    if (state.mode === 'randomize' && state.randomRun) {
      startRandomizedRun(state.randomRun.id, true);
    } else {
      selectLine(state.currentLineId, true);
    }
  });
  el.nextLineBtn.addEventListener('click', () => {
    if (state.mode === 'learn') {
      state.mode = 'practice';
      selectLine(state.currentLineId, true);
    } else {
      goToNextLine();
    }
  });
  el.quickNextBtn.addEventListener('click', goToNextLine);

  el.prevMoveBtn.addEventListener('click', () => {
    const line = currentLine();
    const minPly = state.mode === 'randomize' && line.color === 'b' ? 1 : 0;
    if (state.ply <= minPly) return;
    // Step back to user's previous turn when possible
    let target = state.ply - 1;
    while (target > minPly && (target % 2 === 0 ? 'w' : 'b') !== line.color) {
      target -= 1;
    }
    jumpToPly(target);
  });

  el.hintOrNextBtn.addEventListener('click', () => {
    if (state.mode === 'learn') {
      const exp = expectedMoveObj();
      if (!exp) return;
      if (isUserTurn()) {
        attemptUserMove(exp.from, exp.to);
      } else {
        jumpToPly(state.ply + 1);
      }
    } else if (isUserTurn()) {
      state.hintShown = true;
      renderBoard();
    }
  });

  el.autoHintToggle.addEventListener('change', (e) => {
    state.autoHint = e.target.checked;
    renderBoard();
    renderCoachAndCompletion();
  });

  el.srsButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = Number(btn.dataset.quality);
      applySrsRating(q);
      goToNextLine();
    });
  });

  // Custom PGN modal
  function closeModal() {
    el.customModal.classList.add('hidden');
    el.customFormError.classList.add('hidden');
  }

  el.addCustomBtn.addEventListener('click', () => {
    el.customModal.classList.remove('hidden');
    el.customOpening.focus();
  });
  el.closeModalBtn.addEventListener('click', closeModal);
  el.cancelModalBtn.addEventListener('click', closeModal);
  el.customModal.addEventListener('click', (e) => {
    if (e.target === el.customModal) closeModal();
  });

  el.customLineForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const parsed = parsePgnMoves(el.customPgn.value);
    if (!parsed.ok) {
      el.customFormError.textContent = parsed.error;
      el.customFormError.classList.remove('hidden');
      return;
    }
    const newLine = {
      id: `custom-${Date.now()}`,
      opening: el.customOpening.value.trim(),
      name: el.customName.value.trim(),
      eco: el.customEco.value.trim().toUpperCase() || 'USR',
      color: el.customColor.value === 'b' ? 'b' : 'w',
      category: 'Custom',
      moves: parsed.moves,
      notes: {},
    };
    state.customLines.push(newLine);
    saveJson(STORAGE_CUSTOM, state.customLines);
    el.customLineForm.reset();
    closeModal();
    selectLine(newLine.id);
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') el.prevMoveBtn.click();
    else if (e.key === 'ArrowRight' && state.mode === 'learn') el.hintOrNextBtn.click();
    else if (e.key === 'f' || e.key === 'F') el.flipBoardBtn.click();
    else if (e.key === 'r' || e.key === 'R') el.resetLineBtn.click();
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Init
  selectLine(allLines()[0].id);
})();
