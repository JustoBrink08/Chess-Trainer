(function (root) {
  'use strict';

  const OPENINGS = [
    // === WHITE: 1.e4 ===
    {
      id: 'italian-giuoco-piano',
      opening: 'Italian Game',
      name: 'Giuoco Piano — c3 & d4 Center',
      eco: 'C54',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb4+', 'Bd2', 'Bxd2+', 'Nbxd2', 'd5', 'exd5', 'Nxd5'],
      notes: {
        0: 'Claim central space and open diagonals for the queen and bishop.',
        2: 'Develop with tempo by attacking the e5 pawn.',
        4: 'Aim directly at f7, Black’s weakest early square.',
        6: 'Prepare the d2-d4 central pawn break.',
        8: 'Strike in the center immediately while Black is uncastled.',
        10: 'Recapture to build a strong central pawn duo.',
        12: 'Block the check and prepare to trade off Black’s active dark-squared bishop.',
        14: 'Recapture with the knight to keep the d4 pawn well-defended.',
        16: 'Open the e-file so your rook can target Black’s king once castled.'
      }
    },
    {
      id: 'italian-fried-liver',
      opening: 'Italian Game',
      name: 'Two Knights — Knight Attack (Ng5)',
      eco: 'C57',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'd5', 'exd5', 'Na5', 'Bb5+', 'c6', 'dxc6', 'bxc6', 'Be2', 'h6', 'Nf3', 'e4', 'Ne5'],
      notes: {
        0: 'Occupy the center and open lines.',
        2: 'Develop the kingside knight toward the center.',
        4: 'Target the sensitive f7 square.',
        6: 'Immediately double-attack f7 before Black can castle.',
        8: 'Accept the temporary pawn and force Black to react.',
        10: 'Check to disrupt Black’s coordination before retreating the bishop.',
        12: 'Capture the pawn, leaving Black with a fractured queenside structure.',
        14: 'Retreat safely to e2 where the bishop guards kingside dark squares.',
        16: 'Step back calmly; the extra pawn and solid structure favor White.',
        18: 'Plant the knight on a strong central outpost.'
      }
    },
    {
      id: 'italian-evans-gambit',
      opening: 'Italian Game',
      name: 'Evans Gambit — Fast Development',
      eco: 'C51',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4', 'Bxb4', 'c3', 'Ba5', 'd4', 'exd4', 'O-O', 'dxc3', 'Qb3'],
      notes: {
        0: 'Control d5 and f5.',
        2: 'Attack e5 and prepare kingside castling.',
        4: 'Develop the Italian bishop to its active diagonal.',
        6: 'Gambit the b-pawn to gain tempi against the bishop and build a big center.',
        8: 'Kick the bishop again while preparing d4.',
        10: 'Seize the center immediately.',
        12: 'Castle first — safety and rook activation matter more than the c3 pawn.',
        14: 'Double-attack f7 and b7, creating immediate pressure.'
      }
    },
    {
      id: 'ruy-lopez-closed',
      opening: 'Ruy Lopez',
      name: 'Morphy Defense — Closed Main Line',
      eco: 'C84',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7', 'Re1', 'b5', 'Bb3', 'd6', 'c3', 'O-O', 'h3'],
      notes: {
        0: 'Stake a claim in the center.',
        2: 'Put pressure on e5.',
        4: 'The Spanish bishop pressures the defender of e5.',
        6: 'Keep the pin/pressure on the a4-e8 diagonal.',
        8: 'Get the king safe and bring the rook toward the e-file.',
        10: 'Defend e4 so Black cannot safely win it, freeing the d-pawn.',
        12: 'Tuck the bishop away on the ideal a2-g8 diagonal.',
        14: 'Prepare d2-d4 and give the bishop a retreat square on c2.',
        16: 'Prevent ...Bg4 before playing d2-d4.'
      }
    },
    {
      id: 'ruy-lopez-exchange',
      opening: 'Ruy Lopez',
      name: 'Exchange Variation — Endgame Structure',
      eco: 'C68',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Bxc6', 'dxc6', 'O-O', 'f6', 'd4', 'exd4', 'Nxd4', 'c5', 'Nb3', 'Qxd1', 'Rxd1'],
      notes: {
        4: 'Pressurize the c6 knight.',
        6: 'Double Black’s c-pawns to create a long-term 4-vs-3 kingside pawn majority.',
        8: 'Castle quickly to keep the initiative.',
        10: 'Open the center while Black’s king is still on e8.',
        12: 'Centralize the knight.',
        14: 'Invite the queen trade — the resulting endgame favors White’s healthy structure.',
        16: 'Claim the open d-file with tempo.'
      }
    },
    {
      id: 'scotch-classical',
      opening: 'Scotch Game',
      name: 'Classical Variation — Open Center',
      eco: 'C45',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Bc5', 'Be3', 'Qf6', 'c3', 'Nge7', 'Bc4'],
      notes: {
        4: 'Challenge the center immediately on move 3.',
        6: 'Recapture with a strong central knight.',
        8: 'Overprotect the d4 knight and develop a piece.',
        10: 'Solidify d4 and blunt the c5 bishop.',
        12: 'Develop aggressively toward f7 and prepare O-O.'
      }
    },
    {
      id: 'vienna-gambit',
      opening: 'Vienna Game',
      name: 'Vienna Gambit — Accepted Line',
      eco: 'C29',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nc3', 'Nf6', 'f4', 'd5', 'fxe5', 'Nxe4', 'Nf3', 'Bc5', 'd4', 'Bb6', 'Bd3'],
      notes: {
        2: 'Control d5 and e4 without blocking the f-pawn.',
        4: 'Strike at Black’s e5 pawn from the flank.',
        6: 'Gain central space and kick the knight.',
        8: 'Develop and prevent ...Qh4+.',
        10: 'Claim the full center and open lines for the dark-squared bishop.',
        12: 'Challenge the strong e4 knight.'
      }
    },

    // === WHITE: 1.d4 & FLANK ===
    {
      id: 'queens-gambit-qgd',
      opening: "Queen's Gambit",
      name: 'QGD — Exchange Variation',
      eco: 'D35',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5', 'Bg5', 'Be7', 'e3', 'c6', 'Bd3', 'Nbd7', 'Qc2'],
      notes: {
        0: 'Claim central space and open the c1-h6 diagonal.',
        2: 'Offer the flank pawn to deflect Black’s d5 pawn.',
        4: 'Add pressure on d5 and control e4.',
        6: 'Fix the Carlsbad pawn structure — White plans a minority attack on the queenside.',
        8: 'Pin the f6 knight and clear the queenside.',
        10: 'Open the f1 bishop while keeping the dark-squared bishop outside the pawn chain.',
        12: 'Aim the bishop at h7.',
        14: 'Control e4 and connect the rooks after castling.'
      }
    },
    {
      id: 'queens-gambit-qga',
      opening: "Queen's Gambit",
      name: 'QGA — Central Recapture (3.e4)',
      eco: 'D20',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'd5', 'c4', 'dxc4', 'e4', 'e5', 'Nf3', 'exd4', 'Bxc4', 'Nc6', 'O-O', 'Be6', 'Bxe6', 'fxe6', 'Qb3'],
      notes: {
        2: 'Challenge Black’s central anchor.',
        4: 'Seize the entire center since Black gave up d5.',
        6: 'Develop and pressure d4/e5.',
        8: 'Win back the gambit pawn with active bishop placement.',
        10: 'Keep the king safe before addressing the center.',
        12: 'Trade to leave Black with an isolated e6 pawn.',
        14: 'Attack both e6 and b7 simultaneously.'
      }
    },
    {
      id: 'london-system-main',
      opening: 'London System',
      name: 'Classical Pyramid vs ...d5',
      eco: 'D02',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'd5', 'Bf4', 'Nf6', 'e3', 'c5', 'c3', 'Nc6', 'Nd2', 'e6', 'Ngf3', 'Bd6', 'Bg3', 'O-O', 'Bd3'],
      notes: {
        0: 'Control e5 and c5.',
        2: 'Bring the dark-squared bishop outside the pawn chain before playing e3.',
        4: 'Support d4 and open the f1 bishop.',
        6: 'Build the rock-solid d4-c3-e3 pawn pyramid.',
        8: 'Develop the knight without blocking the c-pawn.',
        10: 'Control e5 and prepare Bd3 + O-O.',
        12: 'Tuck the bishop on g3 so if Black captures, hxg3 opens the h-file for the rook.',
        14: 'Aim toward h7 and complete minor-piece development.'
      }
    },
    {
      id: 'catalan-open',
      opening: 'Catalan Opening',
      name: 'Open Catalan — Long Diagonal Pressure',
      eco: 'E04',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'g3', 'd5', 'Bg2', 'dxc4', 'Nf3', 'Be7', 'O-O', 'O-O', 'Qc2', 'a6', 'a4'],
      notes: {
        0: 'Occupy the center.',
        2: 'Expand on the queenside.',
        4: 'Prepare the Catalan fianchetto to dominate the h1-a8 diagonal.',
        6: 'Place the bishop on the long diagonal.',
        8: 'Develop and prepare castling instead of rushing to win c4 back.',
        10: 'Castle into safety while keeping pressure on c4 and b7.',
        12: 'Target c4 and control e4.',
        14: 'Prevent ...b5 so Black cannot hold the c4 pawn.'
      }
    },
    {
      id: 'english-reversed-sicilian',
      opening: 'English Opening',
      name: 'Reversed Sicilian — Fianchetto Setup',
      eco: 'A20',
      color: 'w',
      category: 'Flank',
      moves: ['c4', 'e5', 'Nc3', 'Nf6', 'g3', 'd5', 'cxd5', 'Nxd5', 'Bg2', 'Nb6', 'Nf3', 'Nc6', 'O-O'],
      notes: {
        0: 'Fight for d5 from the flank — a Sicilian Defense with an extra tempo.',
        2: 'Control d5 and e4.',
        4: 'Prepare to fianchetto the bishop toward d5.',
        6: 'Trade a flank pawn for a center pawn.',
        8: 'Hit the centralized d5 knight with tempo.',
        10: 'Attack e5 and prepare castling.',
        12: 'Complete development cleanly with strong queenside play ahead.'
      }
    },

    // === BLACK: vs 1.e4 ===
    {
      id: 'sicilian-najdorf',
      opening: 'Sicilian Defense',
      name: 'Najdorf Variation — 5...a6 Main Line',
      eco: 'B90',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'a6', 'Be3', 'e5', 'Nb3', 'Be6', 'f3', 'Be7'],
      notes: {
        1: 'Fight asymmetrically for d4 with the c-pawn.',
        3: 'Prevent e5 and open the c8 bishop.',
        5: 'Trade flank pawn for center pawn, gaining a half-open c-file.',
        7: 'Attack e4 immediately.',
        9: 'The Najdorf signature: stop Bb5/Ndb5 and prepare ...b5 or ...e5.',
        11: 'Grab central space and kick the d4 knight, accepting a backward d6 pawn for dynamic piece play.',
        13: 'Control d5 and develop smoothly.',
        15: 'Prepare to castle and follow up with ...d5 or ...b5.'
      }
    },
    {
      id: 'sicilian-dragon',
      opening: 'Sicilian Defense',
      name: 'Dragon Variation — Yugoslav Attack Setup',
      eco: 'B76',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'g6', 'Be3', 'Bg7', 'f3', 'O-O', 'Qd2', 'Nc6'],
      notes: {
        1: 'Claim an asymmetrical battle on the c-file.',
        3: 'Control e5 and support ...Nf6.',
        5: 'Open the c-file.',
        7: 'Develop with tempo against e4.',
        9: 'Prepare the Dragon bishop on g7.',
        11: 'Aim the bishop straight down the h8-a1 diagonal toward White’s queenside.',
        13: 'Get the king castled before launching queenside counterplay.',
        15: 'Develop the knight toward d4 and prepare ...Bd7 + ...Rc8.'
      }
    },
    {
      id: 'sicilian-alapin',
      opening: 'Sicilian Defense',
      name: 'vs Alapin (2.c3) — 2...d5 Equalizer',
      eco: 'B22',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'Nf6', 'Nf3', 'Bg4', 'Be2', 'e6', 'O-O', 'Nc6'],
      notes: {
        1: 'Play the Sicilian.',
        3: 'Challenge the center at once while c3 takes away the b1 knight’s best square.',
        5: 'Recapture centrally; White has no Nc3 tempo.',
        7: 'Develop and put pressure on d4.',
        9: 'Pin the f3 knight to increase pressure on d4.',
        11: 'Open the dark-squared bishop and prepare ...cxd4.',
        13: 'Develop actively against White’s isolated d-pawn.'
      }
    },
    {
      id: 'french-winawer',
      opening: 'French Defense',
      name: 'Winawer Variation — 3...Bb4',
      eco: 'C15',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e6', 'd4', 'd5', 'Nc3', 'Bb4', 'e5', 'c5', 'a3', 'Bxc3+', 'bxc3', 'Ne7'],
      notes: {
        1: 'Prepare ...d5 solidly.',
        3: 'Strike directly at White’s e4 pawn.',
        5: 'Pin the c3 knight to neutralize its control over e4 and d5.',
        7: 'Attack the base of White’s pawn chain on d4 immediately.',
        9: 'Trade off the dark-squared bishop to saddle White with doubled c-pawns.',
        11: 'Develop the knight flexibly toward f5 or c6 without blocking the f-pawn.'
      }
    },
    {
      id: 'french-advance',
      opening: 'French Defense',
      name: 'Advance Variation — Attacking d4',
      eco: 'C02',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'c4'],
      notes: {
        1: 'Set up the ...d5 push.',
        3: 'Challenge the center.',
        5: 'Immediately undermine the d4 base of White’s pawn chain.',
        7: 'Pile more pressure onto d4.',
        9: 'Hit both d4 and b2 at once.',
        11: 'Clamp down on the queenside space when White plays a3.'
      }
    },
    {
      id: 'caro-kann-classical',
      opening: 'Caro-Kann Defense',
      name: 'Classical Variation — 4...Bf5',
      eco: 'B18',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Bf5', 'Ng3', 'Bg6', 'h4', 'h6', 'Nf3', 'Nd7'],
      notes: {
        1: 'Prepare ...d5 while keeping the light-squared bishop’s path open.',
        3: 'Challenge White’s center.',
        5: 'Release central tension cleanly.',
        7: 'Develop the light-squared bishop outside the pawn chain before playing ...e6.',
        9: 'Retreat safely to g6 while keeping control over the b1-h7 diagonal.',
        11: 'Create the h7 escape square against h4-h5.',
        13: 'Cover f6 and prepare ...Ngf6, ...e6, and queenside castling.'
      }
    },
    {
      id: 'caro-kann-advance',
      opening: 'Caro-Kann Defense',
      name: 'Advance Variation — 3...Bf5',
      eco: 'B12',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Qb6'],
      notes: {
        1: 'Support ...d5.',
        3: 'Contest the center.',
        5: 'Bring the bishop out to f5 before closing the door with ...e6.',
        7: 'Solidify d5 and prepare ...c5.',
        9: 'Attack White’s d4 pawn base.',
        11: 'Target b2 and d4 actively.'
      }
    },
    {
      id: 'scandinavian-qa5',
      opening: 'Scandinavian Defense',
      name: 'Main Line — 3...Qa5',
      eco: 'B01',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'Bf5', 'Bc4', 'e6'],
      notes: {
        1: 'Challenge e4 on move 1.',
        3: 'Recapture immediately and clarify the pawn structure.',
        5: 'Tuck the queen safely on a5 where it eyes the kingside and clears d8.',
        7: 'Develop toward the center and prevent Ne5 ideas.',
        9: 'Develop the bishop outside the pawn chain before ...e6.',
        11: 'Build a rock-solid Caro-Kann-like pawn chain with active pieces.'
      }
    },
    {
      id: 'petrov-classical',
      opening: "Petrov's Defense",
      name: 'Classical Variation — Solid Symmetry',
      eco: 'C42',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nf6', 'Nxe5', 'd6', 'Nf3', 'Nxe4', 'd4', 'd5', 'Bd3', 'Nc6', 'O-O', 'Be7'],
      notes: {
        1: 'Meet e4 symmetrically.',
        3: 'Counterattack e4 instead of passively defending e5.',
        5: 'Kick the e5 knight first! (Never play 3...Nxe4 immediately due to 4.Qe2.)',
        7: 'Win the pawn back safely.',
        9: 'Plant a strong central pawn to support the e4 knight.',
        11: 'Develop naturally and reinforce e5/d4.',
        13: 'Prepare ...O-O with an ultra-solid position.'
      }
    },

    // === BLACK: vs 1.d4 ===
    {
      id: 'kid-classical',
      opening: "King's Indian Defense",
      name: 'Classical — 6...e5 Break',
      eco: 'E97',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'Nf3', 'O-O', 'Be2', 'e5', 'O-O', 'Nc6', 'd5', 'Ne7'],
      notes: {
        1: 'Stop 2.e4 initially and stay flexible.',
        3: 'Prepare the kingside fianchetto.',
        5: 'Place the bishop on the long dark diagonal.',
        7: 'Prevent e4-e5 and prepare the ...e5 counterstrike.',
        9: 'Castle early before opening the center.',
        11: 'Challenge White’s big center right on schedule.',
        13: 'Put pressure on d4, prompting White to close the center.',
        15: 'Reposition the knight to g6/d7 to launch the kingside pawn storm (...f5).'
      }
    },
    {
      id: 'nimzo-indian-rubinstein',
      opening: 'Nimzo-Indian Defense',
      name: 'Rubinstein System (4.e3) — Fast Castle',
      eco: 'E54',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'e3', 'O-O', 'Bd3', 'd5', 'Nf3', 'c5', 'O-O', 'dxc4', 'Bxc4'],
      notes: {
        1: 'Control e4 and d5.',
        3: 'Open the f8 bishop and keep ...d5 ready.',
        5: 'Pin the c3 knight to fight for the e4 square.',
        7: 'Castle immediately while White’s bishop is still on f1.',
        9: 'Claim central space now that White cannot play Bg5 comfortably.',
        11: 'Counterattack White’s center from the flank.',
        13: 'Wait until Bd3 moves, then take on c4 so White loses a tempo.'
      }
    },
    {
      id: 'slav-main-line',
      opening: 'Slav Defense',
      name: 'Main Line — 4...dxc4 & 5...Bf5',
      eco: 'D15',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5', 'e3', 'e6', 'Bxc4', 'Bb4'],
      notes: {
        1: 'Claim the center.',
        3: 'Support d5 without trapping the c8 light-squared bishop.',
        5: 'Develop and guard d5.',
        7: 'Capture c4 once White commits Nc3, preparing ...Bf5.',
        9: 'Bring the light-squared bishop to its ideal diagonal before ...e6.',
        11: 'Build a rock-solid pawn chain.',
        13: 'Pin the c3 knight and control e4.'
      }
    },
    {
      id: 'grunfeld-exchange',
      opening: 'Grünfeld Defense',
      name: 'Exchange Variation — Attacking the Center',
      eco: 'D85',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'd5', 'cxd5', 'Nxd5', 'e4', 'Nxc3', 'bxc3', 'Bg7', 'Nf3', 'c5'],
      notes: {
        1: 'Control e4.',
        3: 'Prepare ...Bg7 to fire down the long diagonal.',
        5: 'Strike at the center immediately — the Grünfeld signature.',
        7: 'Recapture centrally.',
        9: 'Trade knights to lure White’s pawns forward into a target.',
        11: 'Aim the bishop straight at c3 and d4.',
        13: 'Attack White’s center with ...c5 and ...Nc6.'
      }
    }
  ];

  root.OPENINGS = OPENINGS;
})(typeof window !== 'undefined' ? window : globalThis);
