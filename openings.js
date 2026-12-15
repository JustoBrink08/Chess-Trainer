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
      id: 'italian-giuoco-pianissimo',
      opening: 'Italian Game',
      name: 'Giuoco Pianissimo — Slow Maneuvering (d3)',
      eco: 'C50',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3', 'Nf6', 'c3', 'd6', 'O-O', 'a6', 'a4', 'Ba7', 'Re1', 'O-O', 'Nbd2'],
      notes: {
        6: 'Support e4 solidly and keep the position flexible before choosing d4 or a4.',
        8: 'Provide a retreat square on c2 and guard d4.',
        10: 'Tuck the king away before committing central pawns.',
        12: 'Prevent ...b5 from trapping or chasing your light-squared bishop.',
        14: 'Reinforce e4 so the b1 knight can maneuver to f1-g3.',
        16: 'Route the knight toward f1-g3 or c4 to pressure Black’s kingside.'
      }
    },
    {
      id: 'italian-hungarian-defense',
      opening: 'Italian Game',
      name: 'vs Hungarian Defense — Central Expansion',
      eco: 'C50',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Be7', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'O-O', 'O-O'],
      notes: {
        6: 'Immediately challenge the center since Black’s passive bishop does not pressure d4.',
        8: 'Recapture centrally with plenty of space.',
        10: 'Develop smoothly and defend e4.',
        12: 'Complete kingside castling with a clean space advantage.'
      }
    },
    {
      id: 'italian-max-lange',
      opening: 'Italian Game',
      name: 'Two Knights — Scotch Gambit / Max Lange',
      eco: 'C55',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'd4', 'exd4', 'O-O', 'Bc5', 'e5', 'd5', 'exf6', 'dxc4', 'Re1+', 'Be6', 'Ng5'],
      notes: {
        6: 'Open the center before Black coordinates the kingside.',
        8: 'Castle swiftly to put the rook on the half-open e-file.',
        10: 'Drive the knight forward and seize space.',
        12: 'Shatter Black’s kingside pawn structure.',
        14: 'Seize the e-file with check while Black’s king is still in the middle.',
        16: 'Target the pinned e6 bishop and f7.'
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
      id: 'ruy-lopez-berlin',
      opening: 'Ruy Lopez',
      name: 'Berlin Defense — 4.O-O Nxe4 & Endgame',
      eco: 'C67',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8'],
      notes: {
        6: 'Ignore the e4 pawn temporarily to mobilize the rook.',
        8: 'Strike in the center as soon as Black takes on e4.',
        10: 'Capture the knight to double Black’s pawns before queens leave the board.',
        12: 'Gain central space with tempo against the knight.',
        14: 'Trade queens to enter the classic Berlin endgame with a sound kingside majority.'
      }
    },
    {
      id: 'ruy-lopez-open',
      opening: 'Ruy Lopez',
      name: 'Open Variation — 5...Nxe4 & 9.c3',
      eco: 'C80',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Nxe4', 'd4', 'b5', 'Bb3', 'd5', 'dxe5', 'Be6', 'c3'],
      notes: {
        10: 'Open the center immediately against Black’s exposed knight.',
        12: 'Keep the bishop active on the a2-g8 diagonal.',
        14: 'Open the d-file and fix Black’s c6/d5 structure.',
        16: 'Preserve the bishop pair and prepare Bc2 or Nbd2.'
      }
    },
    {
      id: 'ruy-lopez-anti-marshall',
      opening: 'Ruy Lopez',
      name: 'Anti-Marshall (8.a4) — Positional Squeeze',
      eco: 'C88',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7', 'Re1', 'b5', 'Bb3', 'O-O', 'a4', 'Bb7', 'd3'],
      notes: {
        14: 'Sidestep the sharp Marshall Gambit (...d5) by attacking b5 first.',
        16: 'Defend e4 solidly and prepare Nbd2-f1-g3.'
      }
    },
    {
      id: 'ruy-lopez-schliemann',
      opening: 'Ruy Lopez',
      name: 'vs Schliemann Gambit (3...f5) — 4.Nc3',
      eco: 'C63',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'f5', 'Nc3', 'fxe4', 'Nxe4', 'd5', 'Nxe5', 'dxe4', 'Nxc6', 'Qg5', 'Qe2'],
      notes: {
        6: 'Develop cleanly and overprotect e4 rather than grabbing on f5.',
        8: 'Centralize the knight with good piece coordination.',
        10: 'Counter-sacrifice on e5 to rip open Black’s uncastled king.',
        12: 'Fork or win material while maintaining the attack.',
        14: 'Defend g2 and pin the e4 pawn to the king.'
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
      id: 'scotch-mieses',
      opening: 'Scotch Game',
      name: 'Mieses Variation — 4...Nf6 5.Nxc6',
      eco: 'C45',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2', 'Nd5', 'c4'],
      notes: {
        8: 'Trade knights to damage Black’s queenside pawns before pushing e5.',
        10: 'Kick the knight and claim central space.',
        12: 'Unpin e5 and prepare to challenge the d5 outpost.',
        14: 'Drive the d5 knight away and expand.'
      }
    },
    {
      id: 'scotch-steinitz',
      opening: 'Scotch Game',
      name: 'Steinitz Variation — 4...Qh4 5.Nc3',
      eco: 'C45',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Qh4', 'Nc3', 'Bb4', 'Be2', 'Qxe4', 'Nb5', 'Bxc3+', 'bxc3'],
      notes: {
        8: 'Develop and guard e4 indirectly (5...Qxe4 fails to Be2/Nb5 tactics).',
        10: 'Gambit the e4 pawn for a huge lead in development.',
        12: 'Threaten Nxc7+ and force Black’s bishop to concede.',
        14: 'Recapture toward the center and keep the dark-squared bishop active.'
      }
    },
    {
      id: 'scotch-gambit',
      opening: 'Scotch Game',
      name: 'Scotch Gambit — 4.Bc4 Bc5 5.c3',
      eco: 'C44',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Bc4', 'Bc5', 'c3', 'Nf6', 'cxd4', 'Bb4+', 'Bd2', 'Bxd2+', 'Nbxd2'],
      notes: {
        6: 'Delay recapturing on d4 to aim immediately at f7.',
        8: 'Offer a transpose into the Giuoco Piano center attack.',
        10: 'Build a classic central pawn duo.',
        12: 'Block the check cleanly and prepare to trade off the dark-squared bishops.',
        14: 'Keep d4 well-defended while completing development.'
      }
    },
    {
      id: 'scotch-goring-gambit',
      opening: 'Scotch Game',
      name: 'Göring Gambit — 4.c3 Double Gambit',
      eco: 'C44',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'c3', 'dxc3', 'Bc4', 'cxb2', 'Bxb2', 'd5', 'Bxd5'],
      notes: {
        6: 'Gambit a pawn for rapid open-file development.',
        8: 'Develop with tempo toward f7.',
        10: 'Put the dark-squared bishop on the long a1-h8 diagonal.',
        12: 'Restore material equality while keeping Black’s king uncastled.'
      }
    },
    {
      id: 'scotch-potter',
      opening: 'Scotch Game',
      name: 'Potter Variation — 5.Nb3 Queenside Retreat',
      eco: 'C45',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Bc5', 'Nb3', 'Bb6', 'a4', 'a6', 'Nc3', 'Nf6', 'Qe2'],
      notes: {
        8: 'Avoid trades on d4 and hit the c5 bishop with tempo.',
        10: 'Grab queenside space and threaten a4-a5.',
        12: 'Develop naturally and reinforce e4.',
        14: 'Overprotect e4 and prepare Be3 + O-O-O.'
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
    {
      id: 'vienna-max-lange',
      opening: 'Vienna Game',
      name: 'Max Lange Defense — 3.Bc4 & 5.f4',
      eco: 'C25',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nc3', 'Nc6', 'Bc4', 'Nf6', 'd3', 'Bc5', 'f4', 'd6', 'Nf3', 'Bg4', 'Na4'],
      notes: {
        4: 'Aim at f7 while keeping the f-pawn free to advance.',
        6: 'Reinforce e4 and open the dark-squared bishop.',
        8: 'Launch a kingside attack once the center is stable.',
        10: 'Develop and guard against ...Qh4+.',
        12: 'Eliminate Black’s active c5 bishop.'
      }
    },
    {
      id: 'vienna-frankenstein-dracula',
      opening: 'Vienna Game',
      name: 'Frankenstein-Dracula — 4.Qh5 Sharp Attack',
      eco: 'C27',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nc3', 'Nf6', 'Bc4', 'Nxe4', 'Qh5', 'Nd6', 'Bb3', 'Nc6', 'Nb5', 'g6', 'Qf3'],
      notes: {
        4: 'Invite the tactical fork trick on e4.',
        6: 'Counterattack both f7 and e5 immediately.',
        8: 'Keep the bishop on the dangerous a2-g8 diagonal.',
        10: 'Threaten Nxd6+ and Qf3-xf7#.',
        12: 'Keep pressure on f7 and f6.'
      }
    },
    {
      id: 'vienna-falkbeer',
      opening: 'Vienna Game',
      name: 'Mieses Fianchetto — 3.g3 Positional Setup',
      eco: 'C25',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nc3', 'Nc6', 'g3', 'Bc5', 'Bg2', 'd6', 'd3', 'Nf6', 'Nge2', 'O-O', 'O-O'],
      notes: {
        4: 'Fianchetto the bishop to control d5 and prepare a quiet f2-f4 later.',
        6: 'Station the bishop on the long diagonal.',
        8: 'Consolidate e4 and give the c1 bishop scope.',
        10: 'Develop the knight without blocking the f-pawn.',
        12: 'Castle safely before opening the f-file.'
      }
    },
    {
      id: 'vienna-gambit-qf3',
      opening: 'Vienna Game',
      name: 'Vienna Gambit — 5.Qf3 Queen Attack',
      eco: 'C29',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nc3', 'Nf6', 'f4', 'd5', 'fxe5', 'Nxe4', 'Qf3', 'Nxc3', 'bxc3', 'Be7', 'd4'],
      notes: {
        8: 'Directly challenge the e4 knight and target f7.',
        10: 'Recapture toward the center to open the b-file and support d4.',
        12: 'Build a massive central pawn duo.'
      }
    },
    {
      id: 'vienna-copycat',
      opening: 'Vienna Game',
      name: 'vs Copycat (3...Bc5) — 4.Qg4 Attack',
      eco: 'C25',
      color: 'w',
      category: '1.e4',
      moves: ['e4', 'e5', 'Nc3', 'Nc6', 'Bc4', 'Bc5', 'Qg4', 'Qf6', 'Nd5', 'Qxf2+', 'Kd1', 'Kf8', 'Nh3'],
      notes: {
        6: 'Immediately exploit the undefended g7 pawn.',
        8: 'Counterattack c7 and the queen simultaneously.',
        10: 'Step safely out of check; Black’s king will lose castling rights.',
        12: 'Develop with tempo against Black’s trapped queen.'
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
      id: 'queens-gambit-harrwitz',
      opening: "Queen's Gambit",
      name: 'QGD — Harrwitz Attack (5.Bf4)',
      eco: 'D37',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7', 'Bf4', 'O-O', 'e3', 'c5', 'dxc5', 'Bxc5', 'Qc2'],
      notes: {
        6: 'Develop the kingside knight first to keep options open.',
        8: 'Develop the dark-squared bishop to control e5 and c7.',
        10: 'Solidify d4 and open the f1 bishop.',
        12: 'Clarify the center and leave Black with an isolated d-pawn.',
        14: 'Control e4 and prepare O-O-O or Rd1.'
      }
    },
    {
      id: 'queens-gambit-tarrasch',
      opening: "Queen's Gambit",
      name: 'vs Tarrasch Defense — Rubinstein Fianchetto',
      eco: 'D34',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'c5', 'cxd5', 'exd5', 'Nf3', 'Nc6', 'g3', 'Nf6', 'Bg2', 'Be7', 'O-O'],
      notes: {
        6: 'Fix Black’s isolated d5 pawn early.',
        8: 'Attack d5 and control e5.',
        10: 'Fianchetto the bishop to pile pressure directly onto d5.',
        12: 'Complete the kingside fianchetto.',
        14: 'Castle safely before targeting the d5 pawn with Bg5 and dxc5.'
      }
    },
    {
      id: 'queens-gambit-albin',
      opening: "Queen's Gambit",
      name: 'vs Albin Countergambit (2...e5)',
      eco: 'D08',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'd5', 'c4', 'e5', 'dxe5', 'd4', 'Nf3', 'Nc6', 'a3', 'Bg4', 'Nbd2', 'Qe7', 'h3'],
      notes: {
        4: 'Accept the central pawn before Black reinforces it.',
        6: 'Develop and prevent ...Bb4+ tricks while attacking d4.',
        8: 'Prevent ...Bb4+ so you can undermine d4 safely.',
        10: 'Keep the knights coordinated without allowing doubled f-pawns.',
        12: 'Question the bishop and gain kingside space.'
      }
    },
    {
      id: 'queens-gambit-chigorin',
      opening: "Queen's Gambit",
      name: 'vs Chigorin Defense (2...Nc6)',
      eco: 'D07',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'd5', 'c4', 'Nc6', 'Nc3', 'Nf6', 'cxd5', 'Nxd5', 'e4', 'Nxc3', 'bxc3', 'e5', 'Nf3'],
      notes: {
        4: 'Develop and pressure d5 immediately.',
        6: 'Force the knight into the center where it can be kicked.',
        8: 'Seize full central control with tempo.',
        10: 'Reinforce the d4 center with the b-pawn.',
        12: 'Develop and defend d4 against ...exd4.'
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
      id: 'london-jobava',
      opening: 'London System',
      name: 'Jobava London — 2.Nc3 & Queenside Attack',
      eco: 'D01',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'd5', 'Nc3', 'Nf6', 'Bf4', 'e6', 'e3', 'Bd6', 'Bg3', 'O-O', 'Bd3', 'c5', 'dxc5', 'Bxc5', 'Nf3'],
      notes: {
        2: 'Delay c3 to jump into b5 or push e4 aggressively.',
        4: 'Complete the London bishop-knight battery against c7.',
        6: 'Support d4 and open the kingside bishop.',
        8: 'Preserve the bishop on the h2-b8 diagonal.',
        12: 'Open the center cleanly once Black commits ...c5.',
        14: 'Control e5 and prepare O-O.'
      }
    },
    {
      id: 'london-vs-qb6',
      opening: 'London System',
      name: 'vs Early ...Qb6 — Queen Trade Trap',
      eco: 'D02',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'd5', 'Bf4', 'c5', 'e3', 'Nc6', 'c3', 'Qb6', 'Qb3', 'c4', 'Qc2', 'Bf5', 'Qc1'],
      notes: {
        8: 'Counter ...Qb6 by offering a queen trade (if ...Qxb2??, Na3-Nb5 traps it).',
        10: 'Keep the queen active while guarding b2.',
        12: 'Step out of the ...Bf5 attack cleanly; b2 remains defended and e4 is next.'
      }
    },
    {
      id: 'london-vs-kid',
      opening: 'London System',
      name: 'vs King’s Indian Setup — h4 Attack',
      eco: 'A48',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'Nf6', 'Bf4', 'g6', 'Nc3', 'd5', 'e3', 'Bg7', 'h4', 'O-O', 'h5', 'Nxh5', 'Rxh5', 'gxh5', 'Qxh5'],
      notes: {
        4: 'Set up the active Jobava-style knight.',
        8: 'Launch a direct flank pawn storm against Black’s fianchetto.',
        10: 'Crack open the h-file immediately.',
        12: 'Sacrifice the exchange to rip open Black’s king.',
        14: 'Recapture with devastating threats along the h-file.'
      }
    },
    {
      id: 'london-vs-e6-b6',
      opening: 'London System',
      name: 'vs Queen’s Indian Setup (3...e6 / 4...b6)',
      eco: 'A46',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'Nf6', 'Bf4', 'e6', 'e3', 'c5', 'c3', 'b6', 'Nd2', 'Bb7', 'Ngf3', 'Be7', 'h3', 'O-O', 'Bd3'],
      notes: {
        6: 'Keep d4 rock-solid against ...c5 and ...Bb7.',
        8: 'Reinforce e4 and support f3.',
        12: 'Give the f4 bishop a safe retreat square on h2.',
        14: 'Aim at h7 before castling.'
      }
    },
    {
      id: 'london-ne5-attack',
      opening: 'London System',
      name: 'Stonewall / Ne5 Kingside Attack',
      eco: 'D02',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nd2', 'Bd6', 'Bg3', 'O-O', 'Bd3', 'c5', 'c3', 'Nc6', 'f4'],
      notes: {
        12: 'Complete the pawn pyramid.',
        14: 'Clamp down on the e5 outpost and prepare Ngf3-Ne5 followed by a kingside attack.'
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
      id: 'catalan-closed-bb4',
      opening: 'Catalan Opening',
      name: 'Closed Catalan — 4...Bb4+ Check',
      eco: 'E06',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'g3', 'd5', 'Bg2', 'Bb4+', 'Bd2', 'Be7', 'Nf3', 'O-O', 'O-O'],
      notes: {
        8: 'Block cleanly with the bishop; after ...Be7, c3 remains available for the knight.',
        10: 'Develop smoothly toward the center.',
        12: 'Castle and prepare Qc2 + Bf4 or Nc3.'
      }
    },
    {
      id: 'catalan-closed-c6',
      opening: 'Catalan Opening',
      name: 'Closed Catalan — 4...c6 Solid Triangle',
      eco: 'E06',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'Nf3', 'Nbd7', 'O-O', 'Bd6', 'Nfd2'],
      notes: {
        8: 'Develop and prepare O-O.',
        10: 'Castle before opening the center.',
        12: 'Clear the g2 bishop’s diagonal and prepare e2-e4!'
      }
    },
    {
      id: 'catalan-open-b5',
      opening: 'Catalan Opening',
      name: 'Open Catalan — 5...b5 Gambit Hold',
      eco: 'E04',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'g3', 'd5', 'Bg2', 'dxc4', 'Nf3', 'b5', 'Ne5', 'Nd5', 'a4', 'c6', 'O-O'],
      notes: {
        10: 'Exploit the weakened h1-a8 diagonal immediately.',
        12: 'Undermine Black’s overextended queenside pawn chain.',
        14: 'Castle into safety with huge pressure on b5 and c6.'
      }
    },
    {
      id: 'catalan-open-nc6',
      opening: 'Catalan Opening',
      name: 'Open Catalan — 5...Nc6 6.Qa4',
      eco: 'E04',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'g3', 'd5', 'Bg2', 'dxc4', 'Nf3', 'Nc6', 'Qa4', 'Bb4+', 'Bd2', 'Nd5', 'Bxb4'],
      notes: {
        10: 'Pin the c6 knight and threaten Ne5 + Qxc4.',
        12: 'Interpose and challenge Black’s active bishop.',
        14: 'Trade off the defender and win back the c4 pawn smoothly.'
      }
    },
    {
      id: 'catalan-vs-benoni',
      opening: 'Catalan Opening',
      name: 'vs Benoni (3...c5) — Central Knight Leap',
      eco: 'E01',
      color: 'w',
      category: '1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'g3', 'c5', 'Nf3', 'cxd4', 'Nxd4', 'd5', 'Bg2', 'e5', 'Nf3', 'd4', 'O-O'],
      notes: {
        6: 'Invite the trade on d4 so the g2 bishop dominates the center.',
        8: 'Centralize the knight.',
        10: 'Target d5 and e4 along the long diagonal.',
        12: 'Step back cleanly; Black’s central pawns become targets for e3 and b4.',
        14: 'Castle safely before undermining d4.'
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
    {
      id: 'english-symmetrical',
      opening: 'English Opening',
      name: 'Symmetrical Variation — 7.d4 Break',
      eco: 'A36',
      color: 'w',
      category: 'Flank',
      moves: ['c4', 'c5', 'Nc3', 'Nc6', 'g3', 'g6', 'Bg2', 'Bg7', 'Nf3', 'Nf6', 'O-O', 'O-O', 'd4'],
      notes: {
        2: 'Reinforce d5 and e4.',
        4: 'Prepare the kingside fianchetto.',
        8: 'Develop smoothly and prepare d4.',
        12: 'Strike in the center as soon as castling is complete.'
      }
    },
    {
      id: 'english-four-knights',
      opening: 'English Opening',
      name: 'Four Knights — 4.g3 Open Center',
      eco: 'A29',
      color: 'w',
      category: 'Flank',
      moves: ['c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'g3', 'd5', 'cxd5', 'Nxd5', 'Bg2', 'Nb6', 'O-O'],
      notes: {
        4: 'Attack e5 and keep d4 flexible.',
        6: 'Fianchetto to target the d5 square.',
        10: 'Force Black’s knight to retreat or commit.',
        12: 'Castle safely and prepare d3 + Be3 + Rc1.'
      }
    },
    {
      id: 'english-botvinnik',
      opening: 'English Opening',
      name: 'Botvinnik System — c4-d3-e4 Triangle',
      eco: 'A26',
      color: 'w',
      category: 'Flank',
      moves: ['c4', 'e5', 'Nc3', 'Nc6', 'g3', 'g6', 'Bg2', 'Bg7', 'e4', 'd6', 'Nge2', 'Nge7', 'd3'],
      notes: {
        8: 'Clamp down on d5 before playing Nge2.',
        10: 'Keep the f-pawn free to push f2-f4 later.',
        12: 'Complete the Botvinnik pawn clamp with f4 and Be3 coming next.'
      }
    },
    {
      id: 'english-kramnik-sicilian',
      opening: 'English Opening',
      name: 'Reversed Rossolimo — 4.e4 Bb4',
      eco: 'A28',
      color: 'w',
      category: 'Flank',
      moves: ['c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'e4', 'Bb4', 'd3', 'd6', 'a3', 'Bxc3+', 'bxc3'],
      notes: {
        6: 'Fix the center and prevent ...d5.',
        8: 'Solidify e4 and free the c1 bishop.',
        10: 'Challenge the b4 bishop and gain the bishop pair.',
        12: 'Reinforce d4 with a flexible pawn center.'
      }
    },
    {
      id: 'english-agincourt',
      opening: 'English Opening',
      name: 'Agincourt Defense (1...e6) — Double Fianchetto',
      eco: 'A14',
      color: 'w',
      category: 'Flank',
      moves: ['c4', 'e6', 'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'Be7', 'O-O', 'O-O', 'b3', 'c5', 'Bb2'],
      notes: {
        4: 'Invite Black to commit in the center while you fianchetto.',
        10: 'Prepare the queenside fianchetto to fight for e5 and d4.',
        12: 'Control the a1-h8 diagonal in classic Réti/English style.'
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
      id: 'sicilian-sveshnikov',
      opening: 'Sicilian Defense',
      name: 'Sveshnikov Variation — 5...e5 Dynamic Counter',
      eco: 'B33',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c5', 'Nf3', 'Nc6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'e5', 'Ndb5', 'd6', 'Bg5', 'a6', 'Na3', 'b5'],
      notes: {
        9: 'Drive the knight away immediately, embracing the d5 hole for active piece play.',
        11: 'Stop Nd6+ and guard e5.',
        13: 'Kick the b5 knight before White consolidates.',
        15: 'Gain queenside space and threaten ...b4, chasing the c3 knight.'
      }
    },
    {
      id: 'sicilian-classical',
      opening: 'Sicilian Defense',
      name: 'Classical / Richter-Rauzer — 5...Nc6',
      eco: 'B60',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'Nc6', 'Bg5', 'e6', 'Qd2', 'a6', 'O-O-O', 'Bd7'],
      notes: {
        9: 'Develop the knight naturally to fight for d4 and e5.',
        11: 'Blunt the g5 pin and prepare ...Be7.',
        13: 'Guard b5 and prepare queenside counterplay.',
        15: 'Finish queenside development and connect rooks against White’s king.'
      }
    },
    {
      id: 'sicilian-rossolimo',
      opening: 'Sicilian Defense',
      name: 'vs Rossolimo (3.Bb5) — 3...g6 Fianchetto',
      eco: 'B31',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c5', 'Nf3', 'Nc6', 'Bb5', 'g6', 'O-O', 'Bg7', 'Re1', 'e5', 'c3', 'Nge7'],
      notes: {
        5: 'Fianchetto on g7 to control d4 and avoid doubled c-pawns.',
        7: 'Place the bishop on the long dark diagonal.',
        9: 'Clamp down on d4 while keeping the f8 bishop open.',
        11: 'Develop flexibly toward c6 or f5 without blocking the f-pawn.'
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
      id: 'french-tarrasch',
      opening: 'French Defense',
      name: 'Tarrasch (3.Nd2) — 3...c5 Center Strike',
      eco: 'C07',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e6', 'd4', 'd5', 'Nd2', 'c5', 'exd5', 'exd5', 'Ngf3', 'Nc6', 'Bb5', 'Bd6', 'O-O', 'Ne7'],
      notes: {
        5: 'Strike at d4 right away — Nd2 avoids the Winawer pin but leaves d4 lightly defended.',
        7: 'Open the c8 bishop and embrace active piece play around the isolated d5 pawn.',
        9: 'Develop toward the center.',
        11: 'Aim at h2 and prepare kingside castling.',
        13: 'Protect c6 and prepare ...O-O.'
      }
    },
    {
      id: 'french-classical',
      opening: 'French Defense',
      name: 'Classical Variation — 3...Nf6 4.Bg5 Be7',
      eco: 'C14',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e6', 'd4', 'd5', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e5', 'Nfd7', 'Bxe7', 'Qxe7', 'f4', 'O-O'],
      notes: {
        5: 'Attack e4 immediately.',
        7: 'Break the pin solidly before White plays e5.',
        9: 'Route the knight toward b6/c5 or f8-g6 while preparing ...c5.',
        11: 'Recapture without losing tempo; the queen also eyes b4.',
        13: 'Castle before launching the ...c5 queenside break.'
      }
    },
    {
      id: 'french-rubinstein',
      opening: 'French Defense',
      name: 'Rubinstein Variation — 3...dxe4 Solid Setup',
      eco: 'C10',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nd7', 'Nf3', 'Ngf6', 'Nxf6+', 'Nxf6', 'Bd3', 'c5'],
      notes: {
        5: 'Clarify the center cleanly to avoid sharp tactical complications.',
        7: 'Prepare ...Ngf6 so ...Nxf6 leaves Black with healthy pawns.',
        9: 'Challenge the centralized e4 knight.',
        11: 'Recapture smoothly toward the center.',
        13: 'Challenge White’s center and open lines for the c8 bishop.'
      }
    },
    {
      id: 'french-exchange',
      opening: 'French Defense',
      name: 'vs Exchange Variation (3.exd5) — Dynamic Symmetry',
      eco: 'C01',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e6', 'd4', 'd5', 'exd5', 'exd5', 'Nf3', 'Bd6', 'Bd3', 'Ne7', 'O-O', 'O-O', 'Bg5', 'f6'],
      notes: {
        5: 'Open the c8 bishop immediately.',
        7: 'Place the bishop on its active diagonal.',
        9: 'Keep the bishop path clear and prepare ...Bf5 to trade off the bad light-squared bishop.',
        11: 'Castle cleanly.',
        13: 'Kick the bishop and prepare ...Bf5 or ...Nbc6.'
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
      id: 'caro-kann-tartakower',
      opening: 'Caro-Kann Defense',
      name: 'Tartakower Variation — 4...Nf6 5...exf6',
      eco: 'B15',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nf6', 'Nxf6+', 'exf6', 'c3', 'Bd6', 'Bd3', 'O-O'],
      notes: {
        7: 'Immediately challenge the e4 knight.',
        9: 'Recapture toward the center; the half-open e-file and easy piece play compensate for the doubled f-pawn.',
        11: 'Target h2 and activate the dark-squared bishop.',
        13: 'Castle quickly and follow up with ...Re8.'
      }
    },
    {
      id: 'caro-kann-exchange',
      opening: 'Caro-Kann Defense',
      name: 'vs Exchange Variation — Carlsbad Structure',
      eco: 'B13',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c6', 'd4', 'd5', 'exd5', 'cxd5', 'Bd3', 'Nc6', 'c3', 'Nf6', 'Bf4', 'Bg4', 'Qb3', 'Qd7'],
      notes: {
        5: 'Open the c-file for queenside minority-attack counterplay.',
        7: 'Pressure d4 right away.',
        9: 'Control e4 and d5.',
        11: 'Develop the light-squared bishop actively before ...e6.',
        13: 'Defend b7 without weakening the queenside pawns.'
      }
    },
    {
      id: 'caro-kann-panov',
      opening: 'Caro-Kann Defense',
      name: 'vs Panov Attack (4.c4) — IQP Defense',
      eco: 'B14',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c6', 'd4', 'd5', 'exd5', 'cxd5', 'c4', 'Nf6', 'Nc3', 'e6', 'Nf3', 'Bb4', 'cxd5', 'Nxd5'],
      notes: {
        7: 'Control d5 and prepare ...e6.',
        9: 'Reinforce d5 solidly.',
        11: 'Pin the c3 knight to neutralize pressure on d5.',
        13: 'Recapture with the knight to blockade the isolated d4 pawn.'
      }
    },
    {
      id: 'caro-kann-two-knights',
      opening: 'Caro-Kann Defense',
      name: 'vs Two Knights Attack (2.Nc3) — 3...Bg4',
      eco: 'B11',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'c6', 'Nc3', 'd5', 'Nf3', 'Bg4', 'h3', 'Bxf3', 'Qxf3', 'e6', 'd4', 'Nf6', 'Bd3', 'dxe4'],
      notes: {
        5: 'Pin the f3 knight before playing ...e6.',
        7: 'Give up the bishop pair for rapid dark-square control and solid center pawns.',
        9: 'Build a rock-solid d5-e6 barrier.',
        11: 'Develop and contest e4.',
        13: 'Clarify the center once White commits the bishop to d3.'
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
      id: 'scandinavian-qd6',
      opening: 'Scandinavian Defense',
      name: '3...Qd6 — Flexible Central Queen',
      eco: 'B01',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd6', 'd4', 'Nf6', 'Nf3', 'a6', 'g3', 'Bg4', 'Bg2', 'Nc6'],
      notes: {
        5: 'Place the queen on d6 where it guards e5/c5 and prepares ...a6 + ...Nc6.',
        7: 'Develop toward the center.',
        9: 'Stop Nb5 from harassing the d6 queen.',
        11: 'Pin the f3 knight actively before ...e6.',
        13: 'Pressure d4 and prepare ...O-O-O.'
      }
    },
    {
      id: 'scandinavian-qd8',
      opening: 'Scandinavian Defense',
      name: '3...Qd8 — Classical Retreat',
      eco: 'B01',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Nf6', 'Nf3', 'Bg4', 'h3', 'Bxf3', 'Qxf3', 'c6'],
      notes: {
        5: 'Return the queen to d8 so White gains no further tempos chasing it.',
        9: 'Pin the f3 knight before closing the chain.',
        11: 'Trade off the knight and weaken White’s dark squares.',
        13: 'Protect b7 and build a solid ...e6/...c6 structure.'
      }
    },
    {
      id: 'scandinavian-modern',
      opening: 'Scandinavian Defense',
      name: 'Modern Variation — 2...Nf6 & 3...Nxd5',
      eco: 'B01',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'd5', 'exd5', 'Nf6', 'd4', 'Nxd5', 'c4', 'Nb6', 'Nf3', 'g6', 'Nc3', 'Bg7', 'Be3', 'O-O'],
      notes: {
        3: 'Develop the knight first to avoid exposing the queen.',
        5: 'Recapture without losing queen tempos.',
        7: 'Side-step c4 while eyeing d4 and c4 as future targets.',
        9: 'Prepare to fianchetto the dark-squared bishop against d4.',
        11: 'Aim down the long diagonal at d4.',
        13: 'Castle before striking at d4 with ...Nc6 and ...Bg4.'
      }
    },
    {
      id: 'scandinavian-portuguese',
      opening: 'Scandinavian Defense',
      name: 'Portuguese Gambit — 3...Bg4',
      eco: 'B01',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'd5', 'exd5', 'Nf6', 'd4', 'Bg4', 'f3', 'Bf5', 'c4', 'e6', 'dxe6', 'Nc6', 'exf7+', 'Kxf7'],
      notes: {
        5: 'Provoke f3 so White weakens the dark squares and blocks the knight.',
        7: 'Drop back cleanly; White’s kingside is slightly loosened.',
        9: 'Gambit the e6 pawn for rapid development and open central files.',
        11: 'Develop with tempo against d4.',
        13: 'Recapture with an active rook coming to e8.'
      }
    },
    {
      id: 'scandinavian-icelandic',
      opening: 'Scandinavian Defense',
      name: 'Icelandic-Palme Gambit — 3.c4 e6',
      eco: 'B01',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'd5', 'exd5', 'Nf6', 'c4', 'e6', 'dxe6', 'Bxe6', 'd4', 'Bb4+', 'Bd2', 'Qe7'],
      notes: {
        5: 'Undermine White’s overextended d5/c4 pawns immediately.',
        7: 'Develop with tempo and target c4.',
        9: 'Check on b4 to disrupt White’s development.',
        11: 'Pin the e-file and prepare ...Nc6 + ...O-O-O.'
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
    {
      id: 'petrov-cochrane',
      opening: "Petrov's Defense",
      name: 'vs Cochrane Gambit (4.Nxf7)',
      eco: 'C42',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nf6', 'Nxe5', 'd6', 'Nxf7', 'Kxf7', 'd4', 'c5', 'Nc3', 'cxd4', 'Qxd4', 'Nc6'],
      notes: {
        7: 'Accept the piece sacrifice — Black’s extra knight outweighs White’s initiative with accurate play.',
        9: 'Strike back at White’s center immediately.',
        11: 'Eliminate a central pawn and open lines.',
        13: 'Develop with tempo against the queen and prepare ...Be7/...Rf8.'
      }
    },
    {
      id: 'petrov-steinitz',
      opening: "Petrov's Defense",
      name: 'vs Steinitz Attack (3.d4) — 3...Nxe4',
      eco: 'C43',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nf6', 'd4', 'Nxe4', 'Bd3', 'd5', 'Nxe5', 'Nd7', 'Nxd7', 'Bxd7', 'O-O', 'Bd6'],
      notes: {
        5: 'Capture on e4 since White left it undefended with 3.d4.',
        7: 'Anchor the e4 knight firmly in the center.',
        9: 'Challenge the e5 knight cleanly.',
        11: 'Recapture and prepare active kingside development.',
        13: 'Aim at h2 and prepare ...O-O.'
      }
    },
    {
      id: 'petrov-three-knights',
      opening: "Petrov's Defense",
      name: 'vs 3.Nc3 — 3...Bb4 Counter-Pin',
      eco: 'C42',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nf6', 'Nc3', 'Bb4', 'Bc4', 'O-O', 'O-O', 'd6', 'd3', 'Bxc3', 'bxc3'],
      notes: {
        5: 'Pin the c3 knight to pressure e4 rather than transposing to the Four Knights.',
        7: 'Castle immediately before addressing e5.',
        9: 'Support e5 solidly.',
        11: 'Give White doubled c-pawns while keeping a flexible structure.'
      }
    },
    {
      id: 'petrov-stafford',
      opening: "Petrov's Defense",
      name: 'Stafford Gambit — 3...Nc6 Sharp Trap',
      eco: 'C42',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nf6', 'Nxe5', 'Nc6', 'Nxc6', 'dxc6', 'd3', 'Bc5', 'Be2', 'h5'],
      notes: {
        5: 'Offer the gambit for open diagonals and quick piece attacks.',
        7: 'Recapture toward the center to open both bishops and the d-file.',
        9: 'Aim directly at f2.',
        11: 'Launch ...Ng4 ideas with a dangerous kingside attack.'
      }
    },
    {
      id: 'petrov-kaufmann',
      opening: "Petrov's Defense",
      name: 'vs Nimzowitsch / Kaufmann (5.c4)',
      eco: 'C42',
      color: 'b',
      category: 'vs 1.e4',
      moves: ['e4', 'e5', 'Nf3', 'Nf6', 'Nxe5', 'd6', 'Nf3', 'Nxe4', 'c4', 'Be7', 'd4', 'O-O', 'Bd3', 'd5'],
      notes: {
        9: 'Develop smoothly and prepare ...O-O before confronting White’s c4/d4 pawns.',
        11: 'Get the king safe first.',
        13: 'Plant a pawn on d5 to support the e4 knight and challenge c4.'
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
      id: 'kid-samisch',
      opening: "King's Indian Defense",
      name: 'vs Sämisch Variation (5.f3) — ...e5 & ...c6',
      eco: 'E81',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'f3', 'O-O', 'Be3', 'e5', 'Nge2', 'c6'],
      notes: {
        9: 'Castle immediately before challenging the center.',
        11: 'Strike at the center while White’s kingside pieces are still undeveloped.',
        13: 'Prepare ...d5 or ...b5 queenside expansion against White’s likely O-O-O.'
      }
    },
    {
      id: 'kid-fianchetto',
      opening: "King's Indian Defense",
      name: 'vs Fianchetto Variation (3.g3) — ...Nbd7 & ...e5',
      eco: 'E67',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'g3', 'Bg7', 'Bg2', 'O-O', 'Nf3', 'd6', 'O-O', 'Nbd7', 'Nc3', 'e5'],
      notes: {
        9: 'Control e5 before pushing ...e5.',
        11: 'Develop flexibly to support ...e5 without blocking the c-pawn.',
        13: 'Claim central space now that preparation is complete.'
      }
    },
    {
      id: 'kid-four-pawns',
      opening: "King's Indian Defense",
      name: 'vs Four Pawns Attack (5.f4) — ...c5 Counter',
      eco: 'E76',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'f4', 'O-O', 'Nf3', 'c5', 'd5', 'e6'],
      notes: {
        9: 'Get the king safe first.',
        11: 'Undermine White’s overextended four-pawn center with ...c5!',
        13: 'Attack the d5 pawn base immediately before White consolidates.'
      }
    },
    {
      id: 'kid-averbakh',
      opening: "King's Indian Defense",
      name: 'vs Averbakh System (6.Bg5) — ...c5 Strike',
      eco: 'E73',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'Be2', 'O-O', 'Bg5', 'c5', 'd5', 'e6'],
      notes: {
        11: 'Strike at d4 immediately since White’s bishop left the queenside.',
        13: 'Open the e-file and target White’s dark squares.'
      }
    },
    {
      id: 'kid-bayonet',
      opening: "King's Indian Defense",
      name: 'Mar del Plata — vs Bayonet Attack (9.b4)',
      eco: 'E97',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'Nf3', 'O-O', 'Be2', 'e5', 'O-O', 'Nc6', 'd5', 'Ne7', 'b4', 'Nh5'],
      notes: {
        17: 'Clear the f-pawn immediately to start the classic ...f5 kingside pawn storm!'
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
      id: 'nimzo-classical',
      opening: 'Nimzo-Indian Defense',
      name: 'vs Classical (4.Qc2) — 4...O-O & ...b6',
      eco: 'E32',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'O-O', 'a3', 'Bxc3+', 'Qxc3', 'b6', 'Bg5', 'Bb7'],
      notes: {
        7: 'Castle quickly and invite White to spend a tempo with a3.',
        9: 'Give up the bishop pair only after forcing White to move the queen twice.',
        11: 'Prepare to fianchetto the light-squared bishop onto the long diagonal.',
        13: 'Seize the h1-a8 diagonal and control e4.'
      }
    },
    {
      id: 'nimzo-samisch',
      opening: 'Nimzo-Indian Defense',
      name: 'vs Sämisch (4.a3) — Blockading Doubled Pawns',
      eco: 'E24',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'a3', 'Bxc3+', 'bxc3', 'c5', 'e3', 'Nc6', 'Bd3', 'O-O'],
      notes: {
        7: 'Trade immediately when White forces the issue.',
        9: 'Attack the doubled c-pawns right away before White plays e4.',
        11: 'Prepare ...b6, ...Ba6, and ...Na5 to target c4.',
        13: 'Castle cleanly with a clear plan against c4.'
      }
    },
    {
      id: 'nimzo-kasparov',
      opening: 'Nimzo-Indian Defense',
      name: 'vs Kasparov (4.Nf3) — 4...c5 Central Counter',
      eco: 'E21',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Nf3', 'c5', 'g3', 'cxd4', 'Nxd4', 'O-O', 'Bg2', 'd5'],
      notes: {
        7: 'Challenge d4 immediately.',
        9: 'Open the c-file and fight for central dark squares.',
        11: 'Castle before striking back in the center.',
        13: 'Stake an equal share of the center with tempo.'
      }
    },
    {
      id: 'nimzo-leningrad',
      opening: 'Nimzo-Indian Defense',
      name: 'vs Leningrad (4.Bg5) — 4...h6 & ...c5',
      eco: 'E30',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Bg5', 'h6', 'Bh4', 'c5', 'd5', 'Bxc3+', 'bxc3', 'd6'],
      notes: {
        7: 'Force the bishop to declare its intentions.',
        9: 'Strike at White’s center while the queenside is unguarded.',
        11: 'Damage White’s queenside pawn structure before White plays e3.',
        13: 'Lock down the center and prepare ...e5 or ...Qe7.'
      }
    },
    {
      id: 'nimzo-hubner',
      opening: 'Nimzo-Indian Defense',
      name: 'Hübner Variation — 4.e3 c5 & Closed Center',
      eco: 'E41',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'e3', 'c5', 'Bd3', 'Nc6', 'Nf3', 'Bxc3+', 'bxc3', 'd6'],
      notes: {
        7: 'Challenge the center immediately with ...c5.',
        9: 'Put pressure on d4.',
        11: 'Inflict doubled c-pawns and prepare the classic Hübner dark-square blockade (...d6, ...e5).'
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
      id: 'slav-semi-slav',
      opening: 'Slav Defense',
      name: 'Semi-Slav — Meran Setup (...e6 & ...b5)',
      eco: 'D47',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'e6', 'e3', 'Nbd7', 'Bd3', 'dxc4', 'Bxc4', 'b5'],
      notes: {
        7: 'Reinforce d5 solidly and prepare ...dxc4 + ...b5.',
        9: 'Support ...c5 and ...e5 breaks.',
        11: 'Wait until White’s bishop moves to d3, then capture to gain a tempo.',
        13: 'Expand on the queenside with tempo and prepare ...Bb7 + ...c5.'
      }
    },
    {
      id: 'slav-exchange',
      opening: 'Slav Defense',
      name: 'vs Exchange Slav (3.cxd5) — Active Bishops',
      eco: 'D13',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'd5', 'c4', 'c6', 'cxd5', 'cxd5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'Bf4', 'Bf5', 'e3', 'e6'],
      notes: {
        5: 'Recapture symmetrically with a healthy, open c-file.',
        9: 'Control e5 and d4 symmetrically.',
        11: 'Develop the light-squared bishop actively outside the chain.',
        13: 'Solidify d5 and prepare ...Bb4 or ...Bd6.'
      }
    },
    {
      id: 'slav-chebanenko',
      opening: 'Slav Defense',
      name: 'Chebanenko Slav — 4...a6 Queenside Play',
      eco: 'D15',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'a6', 'e3', 'b5', 'b3', 'Bg4', 'Be2', 'e6'],
      notes: {
        7: 'Prepare ...b5 and ...dxc4 without allowing Bb5 checks.',
        9: 'Seize queenside space immediately.',
        11: 'Develop the light-squared bishop actively before playing ...e6.',
        13: 'Complete the solid central triangle.'
      }
    },
    {
      id: 'slav-dutch-6-ne5',
      opening: 'Slav Defense',
      name: 'Main Line vs 6.Ne5 — 6...e6 & 7...Bb4',
      eco: 'D17',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5', 'Ne5', 'e6', 'f3', 'Bb4'],
      notes: {
        11: 'Solidify the position and prepare ...Bb4 counterplay.',
        13: 'Pin the knight and threaten ...Nd5 / ...c5.'
      }
    },
    {
      id: 'slav-winawer-countergambit',
      opening: 'Slav Defense',
      name: 'Winawer Countergambit — 3...e5',
      eco: 'D10',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'd5', 'c4', 'c6', 'Nc3', 'e5', 'dxe5', 'd4', 'Ne4', 'Qa5+', 'Bd2', 'Qxe5', 'Ng3', 'Nf6'],
      notes: {
        5: 'Gambit a pawn dynamically to seize central initiative.',
        7: 'Push past d4 with tempo against the c3 knight.',
        9: 'Check on a5 to win back the e5 pawn immediately.',
        11: 'Restore material equality with an active central queen.',
        13: 'Develop cleanly and prepare ...c5.'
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
    },
    {
      id: 'grunfeld-russian',
      opening: 'Grünfeld Defense',
      name: 'vs Russian System (4.Nf3 & 5.Qb3)',
      eco: 'D97',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'd5', 'Nf3', 'Bg7', 'Qb3', 'dxc4', 'Qxc4', 'O-O', 'e4', 'Na6'],
      notes: {
        9: 'Release central tension so White’s queen recaptures on c4.',
        11: 'Castle rapidly before launching ...c5 or ...Bg4.',
        13: 'Prepare ...c5 without blocking the g7 bishop or c6 square (Prins ...Na6 idea).'
      }
    },
    {
      id: 'grunfeld-bf4',
      opening: 'Grünfeld Defense',
      name: 'vs Bf4 System — 6...c5 & ...Qa5',
      eco: 'D82',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'd5', 'Bf4', 'Bg7', 'e3', 'O-O', 'Rc1', 'c5', 'dxc5', 'Qa5'],
      notes: {
        9: 'Castle first to avoid early tactics on the e-file.',
        11: 'Counterattack d4 right away.',
        13: 'Pin the c3 knight and target a2/c5.'
      }
    },
    {
      id: 'grunfeld-bg5',
      opening: 'Grünfeld Defense',
      name: 'vs 4.Bg5 — 4...Ne4 Tactical Counter',
      eco: 'D80',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'd5', 'Bg5', 'Ne4', 'Bh4', 'Nxc3', 'bxc3', 'dxc4', 'e3', 'Be6'],
      notes: {
        7: 'Counterattack g5 and c3 immediately.',
        9: 'Trade off the knight and prepare to grab c4.',
        11: 'Win the c4 pawn while opening the g7 bishop.',
        13: 'Reinforce c4 and prepare ...Qd5 or ...c5.'
      }
    },
    {
      id: 'grunfeld-fianchetto',
      opening: 'Grünfeld Defense',
      name: 'vs Fianchetto System (3.g3) — 5...Nxd5 & ...Nb6',
      eco: 'D78',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'g3', 'Bg7', 'Bg2', 'd5', 'cxd5', 'Nxd5', 'Nf3', 'Nb6', 'Nc3', 'Nc6'],
      notes: {
        7: 'Challenge d4 directly in the center.',
        9: 'Recapture actively.',
        11: 'Sidestep e4 and clear the g7 bishop’s sightline onto d4.',
        13: 'Pile pressure directly onto d4.'
      }
    },
    {
      id: 'grunfeld-spassky',
      opening: 'Grünfeld Defense',
      name: 'Exchange — 7.Bc4 Classical Line',
      eco: 'D87',
      color: 'b',
      category: 'vs 1.d4',
      moves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'd5', 'cxd5', 'Nxd5', 'e4', 'Nxc3', 'bxc3', 'Bg7', 'Bc4', 'c5', 'Ne2', 'Nc6'],
      notes: {
        13: 'Strike at d4 immediately before White develops Ne2 and O-O.',
        15: 'Triple-attack d4 with the bishop, pawn, and knight.'
      }
    }
  ];

  root.OPENINGS = OPENINGS;
})(typeof window !== 'undefined' ? window : globalThis);
