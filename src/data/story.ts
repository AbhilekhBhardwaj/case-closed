import type { Story } from "./types";

/**
 * THE HALE AFFAIR — the complete, fixed story model.
 *
 * Canonical truth (everything below must agree with this):
 *
 *  Friday 14 November 1947
 *   20:00  Mrs Pruitt washes Richard's brandy glass and returns it CLEAN to the desk.
 *   19:02–19:34  Julian visits, quarrels with Richard in the study, leaves (gate log).
 *   20:30  Richard goes to the library to take a long telephone call.
 *   20:40  Margaret Voss — who claims she left at 5:30 — returns by the back door
 *          "for her spectacles". Alone in the study for ten minutes. She sees the
 *          ledger open with Richard's pencil notes, knows he has found out about
 *          "Calder & Rowe", and empties Richard's heart tincture (digitalis) into
 *          the clean glass.
 *   20:50  She leaves. Richard returns.
 *   21:00–21:05  Richard pours his nightcap over the poison, locks himself in.
 *   22:41–00:12  Dr Whitlock is secretly with Eleanor in the summerhouse.
 *   23:30–01:00  Richard dies of digitalis poisoning at his desk.
 *  Saturday 07:40  Body found. The locked room is no trick: Richard locked it himself.
 *
 *  Killer: Margaret Voss. Motive: she embezzled £11,240 through a fictitious firm
 *  (Calder & Rowe, at her own lodging) and Richard was about to expose her.
 *  Red herrings: Eleanor & Whitlock (affair, new will, lies about the evening),
 *  Julian (debts, cufflink, lies about the theatre).
 */
export const story: Story = {
  caseFile: {
    title: "The Hale Affair",
    victim: {
      name: "Richard Hale",
      age: 62,
      occupation: "Chairman, Hale & Co., shipping agents",
      profile:
        "A self-made man who trusted ledgers more than people. Feared, respected and, by several accounts, rarely liked. Richard kept his own counsel, his own books and, until last Friday, his own key.",
    },
    date: "Saturday, 15 November 1947",
    location: "Hale House, Ravenswood Lane, Ashcombe — the study",
    discovered: "7:40 a.m.",
    weather: "Fog off the estuary. Rain by noon.",
    summary: [
      "At 7:40 this morning Mrs Pruitt, the housekeeper, found the study door locked and no answer to her knocking. The gatekeeper, Dawes, forced the lock.",
      "Richard Hale was slumped over his desk, an empty brandy glass at his elbow. The key was in the lock on the inside. The window was latched. No wound, no weapon, no sign of a struggle.",
      "The police surgeon puts death between 11:30 p.m. and 1:00 a.m. and will say only 'heart failure — pending analysis'. You do not believe in locked rooms. You believe in people.",
    ],
    knownFacts: [
      "The study door was locked from the inside, with the key in the lock.",
      "The study window was latched. No sign of forced entry.",
      "Time of death: between 11:30 p.m. and 1:00 a.m. (police surgeon).",
      "Richard suffered from a heart condition and took a daily tincture prescribed by Dr Whitlock.",
      "Four people had reason to be in or near the house on Friday evening.",
      "Hale & Co. was due a visit from the family solicitor, Mr Ashby, on Monday morning.",
    ],
  },

  suspects: [
    {
      id: "eleanor",
      name: "Eleanor Hale",
      age: 51,
      role: "The widow",
      relationship: "Wife of the deceased, twenty-six years",
      motive:
        "Richard was said to be 'revising arrangements'. A divorce would have left Eleanor with an allowance and no house.",
      publicStatement:
        "\"I retired with a migraine at eight and took my powders. I saw no one and heard nothing until Mrs Pruitt screamed this morning.\"",
      alibi: "In her bedroom from eight o'clock, with a migraine.",
      truth:
        "Eleanor was Dr Whitlock's lover. She slipped out to the summerhouse at 10:45 and was with him until after midnight. She never went near the study.",
      initials: "EH",
      accent: "#a05a6a",
      look: "waves",
      tagline: "Composed. Too composed.",
    },
    {
      id: "whitlock",
      name: "Dr Thomas Whitlock",
      age: 58,
      role: "The family physician",
      relationship: "Richard's doctor and friend of fifteen years",
      motive:
        "Richard had threatened to change doctors and called his fees 'scandalous'. Whitlock prescribed the heart tincture that is now in question.",
      publicStatement:
        "\"I delivered his medicine on Wednesday and have not been in the house since. I spent Friday evening alone with my books.\"",
      alibi: "At home all evening — alone.",
      truth:
        "Whitlock arrived at the gate at 10:41 p.m. to meet Eleanor. He was with her until 12:10 a.m. He lied to protect her, and himself.",
      initials: "TW",
      accent: "#6d8a8f",
      look: "bald",
      tagline: "A healer with something to hide.",
    },
    {
      id: "julian",
      name: "Julian Hale",
      age: 36,
      role: "The nephew",
      relationship: "Richard's nephew and company director",
      motive:
        "Heavy debts, a recent quarrel over money, and a one-third share in Richard's estate.",
      publicStatement:
        "\"I called at seven, we had words about the dividend and I left before half past. Then the theatre. I never set foot in the study.\"",
      alibi: "At the theatre after leaving the house at 7:34 p.m.",
      truth:
        "Julian did quarrel with Richard in the study, asking for £2,000 to cover gambling debts. He spent the night at the Marlowe Club card room until 1:45 a.m. His lies were shame, not murder.",
      initials: "JH",
      accent: "#b08a4a",
      look: "short",
      tagline: "Charming, in debt, and lying.",
    },
    {
      id: "margaret",
      name: "Margaret Voss",
      age: 44,
      role: "The private secretary",
      relationship: "Richard's secretary for eleven years",
      motive:
        "None that is known. Loyal, discreet and indispensable — though there is talk that Richard planned to 'reorganise the office'.",
      publicStatement:
        "\"I finished at half past five and caught the 5:45 to Ashcombe. I did not go back. I cannot believe he is gone.\"",
      alibi: "Left at 5:30 p.m.; at her lodgings all evening.",
      truth:
        "Margaret had embezzled £11,240 through 'Calder & Rowe', a firm that exists only at her own address. When she saw Richard's ledger notes she returned at 8:40 p.m., emptied his heart tincture into his clean brandy glass, and left.",
      initials: "MV",
      accent: "#8a8a6a",
      look: "bun",
      tagline: "Indispensable. Invisible.",
    },
  ],

  evidence: [
    {
      id: "brandy-glass",
      name: "Brandy Glass",
      icon: "wine",
      category: "Physical",
      shortDescription: "Crystal snifter with a pale crust in the bowl.",
      description:
        "A heavy crystal snifter at Richard's elbow. A quarter-inch of amber dregs has dried to a pale crust. Beneath the brandy there is a bitter, green smell — crushed leaves. The decanter beside it is two-thirds full and the stopper is clean.",
      relevance: "The probable means of death.",
      analysis:
        "A bench test at the station: digitalis glycosides. The decanter tests clean, so the poison went into the GLASS, not the bottle — Richard poured brandy over it and the brandy masked the taste. Digitalis kills slowly, over hours: whoever did this need not have been in the room when he died.",
      source: "Study desk",
      weight: "key",
      clues: ["c-poison-glass", "c-delay"],
    },
    {
      id: "medicine-bottle",
      name: "Heart Tincture Bottle",
      icon: "pill",
      category: "Physical",
      shortDescription: "Chemist's bottle, almost empty, from the unlocked drawer.",
      description:
        "A brown glass bottle. The label: 'Tinct. Digitalis — 10 drops in water each morning — Mr R. Hale — Dr T. Whitlock — Pell's, Ashcombe — dispensed 12 Nov.' The 30 ml bottle holds barely 2 ml. It was in the unlocked top drawer.",
      relevance: "Source of the poison — and a measure of who could reach it.",
      analysis:
        "Ten drops a day would last months. Two days after dispensing, about 28 ml is gone: a lethal quantity. The drawer was never locked and everyone close to Richard knew where he kept it — secretary, housekeeper, family, doctor. The prescription itself is ordinary; this points to access, not to the prescriber.",
      source: "Desk, top drawer",
      weight: "supporting",
      clues: ["c-own-medicine"],
    },
    {
      id: "study-door",
      name: "Study Door and Key",
      icon: "key",
      category: "Physical",
      shortDescription: "Locked from inside. A card in Richard's hand: 'Not to be disturbed'.",
      description:
        "Heavy oak. The strike plate is splintered where Dawes forced it this morning, so the door was certainly bolted. The key still sits in the lock on the inside. A card in Richard's handwriting is tucked into the frame: 'NOT TO BE DISTURBED — R.H.'",
      relevance: "Explains the 'locked room'.",
      analysis:
        "Richard locked himself in. The 'impossible crime' is not impossible at all: the poison was already in his glass, so no one had to enter or leave the room at the time of death. The real question is who reached the glass beforehand.",
      source: "Study door",
      weight: "supporting",
      clues: ["c-self-locked"],
    },
    {
      id: "daybook",
      name: "Mrs Pruitt's Day-Book",
      icon: "book",
      category: "Document",
      shortDescription: "The housekeeper's log of Friday's comings and goings.",
      description:
        "A black oilcloth notebook. Friday: '6.15 Mr H and Madam — raised voices in dining room, something about arrangements. 7.02 Mr Julian arrived. 7.34 Mr J left in a temper. 7.50 Mr H rang for brandy. 8.00 Fetched his glass, washed and dried it, put it back clean on the desk; decanter topped up. 8.15 Took Madam's tea up. 8.25–8.55 In the hall, polishing brass and sorting post — saw no one but Miss V. 8.30 Mr H went to the library to take a long telephone call. 8.40 Miss Voss at the back door — left her spectacles in the study, she said. Let her through. 8.50 Miss V. came out, said she could not find them, went out by the back. Mr H returned from the library. 8.55 Took Madam her powders; Madam in bed. 9.05 Mr H said good night, glass in hand, locked himself in the study: sitting up with the books.'",
      relevance: "Fixes who could reach the glass, and when.",
      analysis:
        "Between 8:00 and 9:05 the glass sat clean on the desk. Whoever poisoned it did so in that hour. Mrs Pruitt watched the hall from 8:25 to 8:55: study visitors would have passed her. Julian was already gone; the doctor had not yet arrived. Weigh each name against that hour.",
      source: "Side table",
      weight: "key",
      clues: [
        "c-dinner-words",
        "c-julian-early",
        "c-glass-washed",
        "c-hall-watched",
        "c-voss-returned",
        "c-nightcap",
      ],
    },
    {
      id: "gatehouse-log",
      name: "Gatehouse Log",
      icon: "scroll",
      category: "Document",
      shortDescription: "Dawes's record of every car through the front gate.",
      description:
        "A ruled ledger kept in the gatehouse. Friday: '7.02 pm — Mr J. Hale, Riley, in. 7.34 pm — Mr J. Hale, out. 10.41 pm — Dr Whitlock, Austin, in (to see Madam — headache). 12.12 am — Dr Whitlock, out.' A footnote: 'Back gate not logged. Staff and Miss Voss use it.'",
      relevance: "Shows who came and went by car — and who lied about it.",
      analysis:
        "Julian left before the glass was washed. The doctor arrived at 10:41 — after Richard had locked himself in with the poisoned glass — yet told police he was home all evening. Why lie? The back gate, unlogged, is how a woman on foot would come and go unrecorded.",
      source: "Mantelpiece",
      weight: "supporting",
      clues: ["c-julian-early", "c-doctor-late", "c-back-gate"],
    },
    {
      id: "typewriter",
      name: "Study Typewriter",
      icon: "keyboard",
      category: "Physical",
      shortDescription: "A portable with a distinctive flaw.",
      description:
        "A black Remington portable on its own stand beside the bookcase. A half-typed letter sits in the roller. Look closely at the print: every lowercase 'e' rides a hair above the line, its lower curve chipped. Richard writes by hand. Typing in this room is done on this machine.",
      relevance: "A fingerprint made of ink.",
      analysis:
        "The raised, chipped 'e' is unique to this machine — anything typed with it was typed in this study. Compare it with other typed documents in the house.",
      source: "Typewriter stand",
      weight: "key",
      clues: ["c-typewriter-flaw"],
    },
    {
      id: "invoices",
      name: "Calder & Rowe Invoices",
      icon: "ledger",
      category: "Document",
      shortDescription: "Eleven invoices from a firm that does not exist.",
      description:
        "A buff folder of eleven typed invoices: 'Calder & Rowe, Consultants & Stationers, Flat 2, 14 Alder Mews, Ashcombe'. Each is for between £800 and £1,300, each stamped 'Approved — R. Hale'. Total: £11,240 over twenty-two months. On the top sheet, Richard's pencil: 'Who is C. Rowe??? Not in any directory.' The typeface looks slightly uneven.",
      relevance: "A motive for theft — and for silencing the man who found it.",
      analysis:
        "Under a glass, the lowercase 'e' sits high and chipped on every sheet. The firm is a fiction; its 'office' is a residential flat. Someone has bled Hale & Co. for two years — and Richard had found out.",
      source: "Ledger shelf",
      weight: "key",
      clues: ["c-fake-firm", "c-address"],
    },
    {
      id: "blotter",
      name: "Blotter Impression",
      icon: "pen",
      category: "Document",
      shortDescription: "Richard's last note, read in a mirror.",
      description:
        "Held to the mirror, the blotter gives up reversed pen strokes: '…must put it to — tomorrow, 9 sharp, before Ashby sees the books Monday. C. & R.' Below it: '£11,000+', underscored twice.",
      relevance: "Richard knew, and meant to act.",
      analysis:
        "The note names no one. But Richard planned to confront the thief himself, the next morning. Anyone who learned he knew had one night to stop him.",
      source: "Desk blotter",
      weight: "supporting",
      clues: ["c-confront-plan"],
    },
    {
      id: "draft-will",
      name: "Draft Will (Ashby & Co.)",
      icon: "will",
      category: "Document",
      shortDescription: "A new will, unsigned, for Monday.",
      description:
        "A solicitor's draft marked 'for signature Monday, 10 a.m.'. Eleanor is reduced to a modest allowance. Julian is struck out entirely. The bulk goes to the Ashcombe Seamen's Trust. Richard's initials are in the margin.",
      relevance: "Gives Eleanor and Julian a motive.",
      analysis:
        "A strong motive — but the will was unsigned. Richard dying before Monday would preserve the OLD will, which favours Eleanor and Julian. That only makes sense if one of them knew the new will existed.",
      source: "Leather portfolio",
      weight: "herring",
      clues: ["c-new-will"],
    },
    {
      id: "burnt-note",
      name: "Crumpled Note",
      icon: "flame",
      category: "Document",
      shortDescription: "A love note in a doctor's scrawl, crumpled in the bin.",
      description:
        "Crumpled in the wastepaper basket under ledger sheets, in a hurried hand: 'E. — the summerhouse again, Friday after ten, once Pruitt has gone up. I cannot bear another week of pretending. — T.'",
      relevance: "A secret meeting planned for Friday night.",
      analysis:
        "'E.' and 'T.' — Eleanor and Thomas Whitlock, by the look of it. Richard evidently found the note; it may be what the dinner quarrel was about. It explains lies without proving murder.",
      source: "Wastepaper basket",
      weight: "herring",
      clues: ["c-affair"],
    },
    {
      id: "cufflink",
      name: "Monogrammed Cufflink",
      icon: "gem",
      category: "Physical",
      shortDescription: "Gold, engraved J.H., torn from a cuff.",
      description:
        "A gold cufflink engraved 'J.H.', its post bent, wedged under the armchair. The armchair itself has been dragged a foot from its place.",
      relevance: "Puts Julian in the study.",
      analysis:
        "Torn from a cuff in a moment of temper. Julian told police he never entered the study. A man who lies about small things is not necessarily a killer: find out what he is hiding.",
      source: "Armchair",
      weight: "herring",
      clues: ["c-julian-study"],
    },
    {
      id: "spectacles",
      name: "Miss Voss's Spectacles",
      icon: "glasses",
      category: "Physical",
      shortDescription: "Tortoiseshell spectacles, on a shelf in plain sight.",
      description:
        "Tortoiseshell spectacles in a worn case stamped 'M. Voss — Ashcombe Optical'. They sit on the shelf beside the typewriter, in plain view, dust-free: used every day.",
      relevance: "A pretext, exposed.",
      analysis:
        "On the most obvious shelf in the room, at eye level. Anyone who types here daily would have had them in her hand in a second. They were not what she came back for.",
      source: "Bookcase shelf",
      weight: "key",
      clues: ["c-spectacles"],
    },
    {
      id: "club-chit",
      name: "Marlowe Club Chit",
      icon: "chit",
      category: "Testimony",
      shortDescription: "A gambling IOU, timestamped 1:45 a.m.",
      description:
        "A card-room IOU for £1,800, signed 'J. Hale', countersigned and stamped by the Marlowe Club secretary at 1:45 a.m. on Saturday.",
      relevance: "Accounts for Julian's night.",
      analysis:
        "Julian's debts are real and his lies were about shame. He was in the card room long after Richard's death — and long before it, he had already left the house.",
      source: "Handed over by Julian Hale",
      weight: "herring",
      clues: ["c-club-alibi", "c-julian-debt"],
    },
  ],

  clues: [
    { id: "c-poison-glass", text: "Digitalis lies in the brandy glass, but the decanter is clean: the poison went into the glass itself." },
    { id: "c-delay", text: "Digitalis kills over hours. Richard could have been dying while alive and locked in — the poisoner need not have been present." },
    { id: "c-own-medicine", text: "The poison was Richard's own heart tincture, taken from an unlocked drawer. Nearly the whole bottle is gone." },
    { id: "c-self-locked", text: "Richard locked the study himself and the window is latched. The locked room is no trick." },
    { id: "c-glass-washed", text: "Mrs Pruitt washed the glass at 8:00 p.m. and set it back clean. The poison went in after 8:00." },
    { id: "c-hall-watched", text: "From 8:25 to 8:55 p.m. Mrs Pruitt was in the hall. No one could reach the study unseen." },
    { id: "c-voss-returned", text: "Miss Voss returned at 8:40 p.m. 'for her spectacles' and was alone in the study for ten minutes." },
    { id: "c-nightcap", text: "Richard poured his nightcap at about nine and locked himself in at 9:05 p.m." },
    { id: "c-dinner-words", text: "Richard and Eleanor quarrelled at dinner about 'arrangements'." },
    { id: "c-julian-early", text: "Julian left at 7:34 p.m., before the glass was washed." },
    { id: "c-doctor-late", text: "Dr Whitlock's car was at the gate from 10:41 p.m. to 12:12 a.m. — though he claims he was home all evening." },
    { id: "c-back-gate", text: "The back gate is unlogged; staff and Miss Voss use it." },
    { id: "c-typewriter-flaw", text: "The study typewriter prints a raised, chipped lowercase 'e'." },
    { id: "c-fake-firm", text: "'Calder & Rowe' is a fictitious firm that has drained £11,240 from Hale & Co. in 22 months." },
    { id: "c-address", text: "Calder & Rowe's address, 14 Alder Mews, Ashcombe, is a private flat." },
    { id: "c-confront-plan", text: "Richard had traced the thief and planned to confront them at nine the next morning." },
    { id: "c-new-will", text: "Richard's unsigned new will would have cut Eleanor to an allowance and Julian out entirely." },
    { id: "c-affair", text: "Eleanor and Dr Whitlock are lovers." },
    { id: "c-julian-study", text: "Julian was in the study that evening, despite saying he never entered it." },
    { id: "c-julian-debt", text: "Julian has gambling debts and asked Richard for £2,000." },
    { id: "c-club-alibi", text: "Julian was at the Marlowe Club until 1:45 a.m." },
    { id: "c-lovers-together", text: "Eleanor and Whitlock were together in the summerhouse from 10:45 p.m. to after midnight. They were never near the study." },
    { id: "c-spectacles", text: "Miss Voss's spectacles were on the study shelf in plain sight — her errand was a pretext." },
    { id: "c-time-of-death", text: "Time of death: 11:30 p.m. to 1:00 a.m. No wounds; found slumped at his desk." },
    { id: "c-no-intruder", text: "The window is latched from the inside, the ivy beneath it is untouched and the lawn is unmarked. No one came in from outside." },
    { id: "c-office-thief", text: "Richard told Dr Whitlock he suspected 'someone in his own office' of robbing him." },
    { id: "c-voss-claim", text: "Miss Voss claims she left at 5:30 and never returned." },
    { id: "c-voss-typist", text: "Miss Voss says only she uses the study typewriter, and denies any knowledge of the accounts." },
    { id: "c-typewriter-match", text: "The Calder & Rowe invoices were typed on the study typewriter — which only Miss Voss uses." },
    { id: "c-stamp", text: "Richard's 'Approved' signature stamp lives in Miss Voss's desk drawer. Julian could not have used it." },
    { id: "c-lovers-light", text: "Eleanor saw a light under the study door at about ten past midnight and heard nothing." },
  ],

  sceneObjects: [
    {
      id: "o-body",
      name: "The Desk Chair",
      icon: "chair",
      x: 51,
      y: 49,
      teaser: "Where Richard Hale was found.",
      inspection: [
        "The leather chair is still pushed back at an angle. Richard was found slumped forward over the blotter, one hand curled near the glass. The body has been taken to the mortuary but the chair keeps his shape.",
        "The police surgeon's note, pinned to the desk lamp: 'No wounds, no bruising. Pallor and vomit staining on the shirt front. Death between 11.30 and 01.00. Heart failure — pending analysis.'",
      ],
      grantsClues: ["c-time-of-death"],
    },
    {
      id: "o-window",
      name: "The Window",
      icon: "window",
      x: 50,
      y: 22,
      teaser: "Latched, fogged, and undisturbed.",
      inspection: [
        "The sash window is latched from the inside, the paint across the join unbroken. Fog beads on the glass. Beneath it, the ivy is untouched and the lawn shows no footprints.",
        "Nobody came in this way, and nobody left this way. Whatever happened here was done by someone who was let in through the door.",
      ],
      grantsClues: ["c-no-intruder"],
    },
    {
      id: "o-door",
      name: "Study Door",
      icon: "door",
      x: 10.5,
      y: 42,
      teaser: "Splintered strike plate. Key on the inside.",
      inspection: [
        "Dawes put his shoulder to this door at ten to eight. The strike plate has torn from the frame, and the key is still in the lock on the inside.",
        "Tucked into the doorframe is a card in Richard's handwriting: 'NOT TO BE DISTURBED — R.H.' He wanted to be alone with his ledgers. He got his wish.",
      ],
      evidenceId: "study-door",
    },
    {
      id: "o-glass",
      name: "Brandy Glass and Decanter",
      icon: "wine",
      x: 43.5,
      y: 59,
      teaser: "An empty glass on the blotter.",
      inspection: [
        "A crystal snifter, an inch from the edge of the desk, the decanter beside it. Brandy dregs have dried to a pale crust in the bowl. Lean closer and there is something green and bitter under the spirit — crushed leaves.",
        "You smell the decanter: ordinary cognac. The glass is a different matter.",
      ],
      evidenceId: "brandy-glass",
    },
    {
      id: "o-blotter",
      name: "Desk Blotter",
      icon: "pen",
      x: 53,
      y: 64,
      teaser: "Pressed ink, ghosts of a last note.",
      inspection: [
        "The blotter is a map of Richard's last evening: coffee rings, doodles, and the reversed ghost of a note he wrote with a heavy hand. You hold it to the mirror over the mantel and read it.",
      ],
      evidenceId: "blotter",
    },
    {
      id: "o-ledger",
      name: "Ledger and Buff Folder",
      icon: "ledger",
      x: 61,
      y: 62,
      teaser: "Hale & Co.'s accounts, open at a page marked in pencil.",
      inspection: [
        "The great ledger lies open on the desk. Richard has run a pencil down a column of payments to the same name, again and again, and circled the total. A buff folder beside it holds the matching invoices.",
        "He was not working late for pleasure. He was auditing his own firm — and he had found something.",
      ],
      evidenceId: "invoices",
    },
    {
      id: "o-portfolio",
      name: "Leather Portfolio",
      icon: "will",
      x: 67,
      y: 63.5,
      teaser: "A legal document, unsigned.",
      inspection: [
        "A leather portfolio embossed 'Ashby & Co.', unlatched. A draft will lies inside, unsigned. Richard has made notes all over it.",
      ],
      evidenceId: "draft-will",
    },
    {
      id: "o-drawer",
      name: "Desk Drawer",
      icon: "pill",
      x: 44,
      y: 76,
      teaser: "Top drawer, not quite shut.",
      inspection: [
        "The top drawer is unlocked and not quite shut. Inside: stamps, a paper knife, a prescription pad — and a small brown bottle lying on its side, uncorked.",
      ],
      evidenceId: "medicine-bottle",
    },
    {
      id: "o-typewriter",
      name: "Typewriter Stand",
      icon: "keyboard",
      x: 24,
      y: 71,
      teaser: "A portable typewriter with a letter in the roller.",
      inspection: [
        "A black Remington on its own stand, a half-typed letter to a supplier in the roller. The ribbon is fresh. The machine is well used: there is a groove worn in the carriage return.",
        "Richard dictated; someone typed. Everyone in the house would tell you whose machine this is.",
      ],
      evidenceId: "typewriter",
    },
    {
      id: "o-shelf",
      name: "The Bookcase",
      icon: "glasses",
      x: 28.5,
      y: 46,
      teaser: "Ledgers, law books — and something small on a shelf.",
      inspection: [
        "Bound ledgers by the decade, shipping registers, a tide table. At eye level, beside the typewriter, sits a worn spectacle case.",
      ],
      evidenceId: "spectacles",
    },
    {
      id: "o-basket",
      name: "Wastepaper Basket",
      icon: "flame",
      x: 33,
      y: 82,
      teaser: "Crumpled paper under the desk.",
      inspection: [
        "Mostly spoiled ledger sheets. But at the bottom, balled up and then smoothed flat again, is a handwritten note.",
      ],
      evidenceId: "burnt-note",
    },
    {
      id: "o-armchair",
      name: "The Armchair",
      icon: "gem",
      x: 77,
      y: 81,
      teaser: "Dragged a foot from its place.",
      inspection: [
        "The armchair has been shoved sideways, as if kicked. The rug is rucked up beneath it. Something glints beneath the skirt of the chair.",
      ],
      evidenceId: "cufflink",
    },
    {
      id: "o-mantel",
      name: "The Mantelpiece",
      icon: "scroll",
      x: 75,
      y: 23,
      teaser: "A clock stopped at nine, and a ruled ledger.",
      inspection: [
        "A carriage clock, a pair of brass candlesticks, and a ruled ledger that does not belong: Dawes's gatehouse log, brought up this morning by the first constable and left here.",
        "The clock has simply run down. It is a clock, not a clue.",
      ],
      evidenceId: "gatehouse-log",
    },
    {
      id: "o-sidetable",
      name: "Side Table",
      icon: "book",
      x: 92,
      y: 65,
      teaser: "A black notebook left by the housekeeper.",
      inspection: [
        "A black oilcloth notebook, left on the side table by Mrs Pruitt when she gave her first statement. She asked that the police read it 'properly this time'.",
      ],
      evidenceId: "daybook",
    },
  ],

  questions: [
    // ---------------------------------------------------------------- ELEANOR
    {
      id: "q-el-1",
      suspectId: "eleanor",
      kind: "ask",
      prompt: "Where were you on Friday evening, Mrs Hale?",
      answer:
        "In my room from eight. A migraine — I took my powders and went to bed. Mrs Pruitt brought tea at a quarter past eight and the powders at five to nine. After that I saw no one, and heard nothing. I slept like the dead. Forgive me.",
      important: true,
    },
    {
      id: "q-el-2",
      suspectId: "eleanor",
      kind: "ask",
      prompt: "How were things between you and your husband?",
      answer:
        "We had our difficulties. At dinner he spoke about 'revising arrangements'. Richard liked to threaten before he acted — usually he did nothing at all. I left the table. I will not pretend we were happy.",
      reveals: { clues: ["c-dinner-words"] },
    },
    {
      id: "q-el-3",
      suspectId: "eleanor",
      kind: "ask",
      prompt: "Did anyone call at the house that evening?",
      answer:
        "Julian, at seven. I heard him shouting from the stairs — Richard's nephew will shout at anyone who won't lend him money. Dr Whitlock? Not since Wednesday, when he brought the new bottle. I saw no one else.",
      important: true,
    },
    {
      id: "q-el-4",
      suspectId: "eleanor",
      kind: "ask",
      prompt: "Did you go near the study at any point?",
      answer:
        "Never. Richard loathed being disturbed. And the hall was Mrs Pruitt's kingdom that evening; she was polishing brass until nearly nine. One does not creep past Mrs Pruitt.",
    },
    {
      id: "q-el-5",
      suspectId: "eleanor",
      kind: "ask",
      prompt: "Who, in your opinion, would want your husband dead?",
      answer:
        "Everyone and no one. Julian would sell the roof for a bet. And Margaret Voss knows more about Richard's affairs than I ever did — she has been in that study eleven years. But Richard dead helps nobody I can think of. Least of all me.",
    },
    {
      id: "q-el-6",
      suspectId: "eleanor",
      kind: "present",
      prompt: "Present: Gatehouse Log and the crumpled note",
      answer:
        "(She is silent for a long moment.) ...Very well. Thomas and I have loved each other for two years. He came to the gate at a quarter to eleven, 'to see me for my headache'. We met in the summerhouse. We were together until just after midnight. When I came back through the hall at ten past twelve there was a light under the study door and not a sound. I thought nothing of it. God forgive me, I thought nothing of it.",
      requires: { evidence: ["gatehouse-log", "burnt-note"] },
      reveals: {
        clues: ["c-affair", "c-lovers-together", "c-lovers-light"],
        contradiction: "x-eleanor-room",
      },
      important: true,
    },
    {
      id: "q-el-7",
      suspectId: "eleanor",
      kind: "present",
      prompt: "Present: Draft Will",
      answer:
        "So that was what 'arrangements' meant. An allowance, like a housemaid. I did not know — I swear it. If I had wanted to be rid of him I would have waited until Monday had made him sign. Killing him on Friday kept the old will, yes — but only a woman who knew about the new one would see the sense in it. I did not know.",
      requires: { evidence: ["draft-will"] },
    },

    // --------------------------------------------------------------- WHITLOCK
    {
      id: "q-wh-1",
      suspectId: "whitlock",
      kind: "ask",
      prompt: "Where were you on Friday evening, Doctor?",
      answer:
        "At home, with my books and a pipe. My housekeeper retires at eight, so I have no one to vouch for me. I am a bachelor of regular habits, Inspector.",
      important: true,
    },
    {
      id: "q-wh-2",
      suspectId: "whitlock",
      kind: "ask",
      prompt: "Tell me about Richard's heart medicine.",
      answer:
        "Tincture of digitalis. Ten drops in water each morning — a perfectly ordinary dose. Taken in quantity it is lethal, as every doctor knows, but not quickly. A few hours before the heart gives way. A teaspoon in a spirit glass would do it, and the brandy would hide the bitterness.",
      reveals: { clues: ["c-delay"] },
      important: true,
    },
    {
      id: "q-wh-3",
      suspectId: "whitlock",
      kind: "ask",
      prompt: "Could Richard have taken an overdose by accident?",
      answer:
        "Out of the question. He counted drops with a jeweller's care. Besides, the tincture lived in his top drawer, unlocked, and everyone close to him knew it. Anyone who sat in that study for five minutes could have helped themselves.",
    },
    {
      id: "q-wh-4",
      suspectId: "whitlock",
      kind: "ask",
      prompt: "Had you quarrelled with Richard?",
      answer:
        "He said my fees were scandalous and threatened to take his custom to a London man. Bluster. He was unwell and worried about money — or rather, about money going missing. Last Wednesday he told me he suspected 'someone in his own office' of robbing him. I assumed he meant his nephew.",
      reveals: { clues: ["c-office-thief"] },
      important: true,
    },
    {
      id: "q-wh-5",
      suspectId: "whitlock",
      kind: "present",
      prompt: "Present: Gatehouse Log",
      answer:
        "(He removes his glasses.) You have caught me out. I went to Ravenswood at a quarter to eleven. Not to see Richard — to see Eleanor. We have been... close. I lied because the scandal would ruin us both. I was in the summerhouse with her until after midnight. I never went near the study, and I would have no reason to wish Richard dead before he signed anything.",
      requires: { evidence: ["gatehouse-log"] },
      reveals: { clues: ["c-lovers-together"], contradiction: "x-whitlock-home" },
      important: true,
    },
    {
      id: "q-wh-6",
      suspectId: "whitlock",
      kind: "present",
      prompt: "Present: Heart Tincture Bottle",
      answer:
        "My prescription, my handwriting on the label. It was dispensed on the twelfth — full. If you think I'd poison a man with a bottle bearing my own name, Inspector, you flatter my stupidity. Whoever did this wanted the doctor to hang.",
      requires: { evidence: ["medicine-bottle"] },
    },

    // ----------------------------------------------------------------- JULIAN
    {
      id: "q-ju-1",
      suspectId: "julian",
      kind: "ask",
      prompt: "Walk me through your Friday evening.",
      answer:
        "I called on Uncle Richard at seven — a family matter, the dividend. We had words. I left before half past and drove into town for the theatre. The Regent. I stayed to the final curtain and went straight home. I'm afraid I have no programme.",
      important: true,
    },
    {
      id: "q-ju-2",
      suspectId: "julian",
      kind: "ask",
      prompt: "What did you argue about?",
      answer:
        "Business. Uncle Richard was being impossible about the company's dividend. We both said things. I'd rather not repeat them.",
    },
    {
      id: "q-ju-3",
      suspectId: "julian",
      kind: "ask",
      prompt: "Did you go into the study?",
      answer:
        "No. We talked in the hall. I haven't set foot in that study in weeks — Uncle kept it like a vault.",
      important: true,
    },
    {
      id: "q-ju-4",
      suspectId: "julian",
      kind: "present",
      prompt: "Present: Monogrammed Cufflink",
      answer:
        "(He examines the cuff of his shirt, then sighs.) All right. We were in the study. I asked him for two thousand pounds. I owe it, Inspector — cards. He refused, called me a parasite and I kicked the armchair across the room. That's where my cufflink went. I left at half past seven and I was ashamed. I didn't kill him over two thousand pounds.",
      requires: { evidence: ["cufflink"] },
      reveals: { clues: ["c-julian-study", "c-julian-debt"], contradiction: "x-julian-study" },
      important: true,
    },
    {
      id: "q-ju-5",
      suspectId: "julian",
      kind: "ask",
      prompt: "Then where were you really after half past seven?",
      answer:
        "The Marlowe Club — the card room — until a quarter to two. There's no theatre, Inspector. I couldn't say 'gambling' in front of Aunt Eleanor. Here: my chit for the night, stamped by the secretary. Check it with anyone you like.",
      requires: { asked: ["q-ju-4"] },
      reveals: { evidence: ["club-chit"], clues: ["c-club-alibi"] },
      important: true,
    },
    {
      id: "q-ju-6",
      suspectId: "julian",
      kind: "ask",
      prompt: "Did Richard say anything about the firm's accounts?",
      answer:
        "He said there was 'a rotten apple in the office' and I assumed he meant me. He wouldn't say more. He kept the books locked away and checked them himself. Everyone in the firm will tell you he trusted nobody with the ledgers.",
    },
    {
      id: "q-ju-7",
      suspectId: "julian",
      kind: "present",
      prompt: "Present: Calder & Rowe Invoices",
      answer:
        "Never heard of them. And look — 'Approved, R. Hale' — that's Uncle's rubber stamp. He never used it himself; he said a signature stamp was for clerks. Miss Voss keeps it in her desk drawer for the post. I couldn't have touched it. I'm a gambler, Inspector, not a clerk.",
      requires: { evidence: ["invoices"] },
      reveals: { clues: ["c-stamp"] },
      important: true,
    },

    // --------------------------------------------------------------- MARGARET
    {
      id: "q-ma-1",
      suspectId: "margaret",
      kind: "ask",
      prompt: "Tell me about your Friday, Miss Voss.",
      answer:
        "I typed his correspondence until half past five, then took the 5:45 to Ashcombe. I had supper in my rooms and went to bed early. I did not go back to Ravenswood. I cannot believe he is gone — eleven years, Inspector.",
      reveals: { clues: ["c-voss-claim"] },
      important: true,
    },
    {
      id: "q-ma-2",
      suspectId: "margaret",
      kind: "ask",
      prompt: "How did Mr Hale seem on Friday?",
      answer:
        "Preoccupied. He had the ledgers out all afternoon. He said nothing to me, but he rarely did. I made his tea and I let him be.",
    },
    {
      id: "q-ma-3",
      suspectId: "margaret",
      kind: "ask",
      prompt: "Who handled the firm's accounts?",
      answer:
        "Mr Hale kept the books himself. I type, I file, I post letters. I wouldn't know a ledger from a laundry list — the figures were his and his alone. I never so much as touched the books.",
      reveals: { clues: ["c-voss-typist"] },
      important: true,
    },
    {
      id: "q-ma-4",
      suspectId: "margaret",
      kind: "ask",
      prompt: "The typewriter in the study — who uses it?",
      answer:
        "Only me, Inspector. Mr Hale wouldn't touch it; he called it 'Miss Voss's machine'. Nobody else in the house can type.",
      reveals: { clues: ["c-voss-typist"] },
      important: true,
    },
    {
      id: "q-ma-5",
      suspectId: "margaret",
      kind: "ask",
      prompt: "Does the name 'Calder & Rowe' mean anything to you?",
      answer:
        "Calder & Rowe? Never heard of them. A supplier, I suppose. If they were a customer I should have typed the letters. They are not.",
      important: true,
    },
    {
      id: "q-ma-6",
      suspectId: "margaret",
      kind: "ask",
      prompt: "You knew about Mr Hale's heart medicine?",
      answer:
        "Everyone did. It lived in his top drawer and I reminded him of his drops at noon. A dear man, for all his ways. I should have thought a heart like his would simply stop.",
    },
    {
      id: "q-ma-7",
      suspectId: "margaret",
      kind: "present",
      prompt: "Present: Mrs Pruitt's Day-Book",
      answer:
        "(A pause, barely a heartbeat.) Oh — that. Yes, I did look in. My spectacles; I'd left them in the study and I couldn't read in bed without them. A moment's errand. I'd quite forgotten — one doesn't think of a thing like that when a man is dead. It was nothing at all.",
      requires: { evidence: ["daybook"] },
      reveals: { clues: ["c-voss-returned"], contradiction: "x-margaret-left" },
      important: true,
    },
    {
      id: "q-ma-8",
      suspectId: "margaret",
      kind: "present",
      prompt: "Present: Calder & Rowe Invoices",
      answer:
        "Alder Mews, Number 14? That is my address — how very odd. A coincidence, surely; it is a large house, divided into flats. Or someone is using my address to... I don't know. I've told you I never saw these.",
      requires: { evidence: ["invoices"] },
      reveals: { clues: ["c-address"], contradiction: "x-margaret-calder" },
      important: true,
    },
    {
      id: "q-ma-9",
      suspectId: "margaret",
      kind: "present",
      prompt: "Present: the invoices AND the study typewriter",
      answer:
        "(Her hands tighten in her lap.) A typewriter is a typewriter. Anyone might have used it when I was out of the room. You are building a great deal on a letter 'e'. I told you: the figures were Mr Hale's.",
      requires: { evidence: ["typewriter", "invoices"] },
      reveals: { clues: ["c-typewriter-match"], contradiction: "x-margaret-typewriter" },
      important: true,
    },
    {
      id: "q-ma-10",
      suspectId: "margaret",
      kind: "present",
      prompt: "Present: your spectacles — on the shelf, in plain sight",
      answer:
        "...I must have overlooked them. One is flustered. It was dark. (Her voice cools.) You have a typewriter, a stamp, an address and a pair of spectacles, Inspector. A good solicitor would call that coincidence. I should be careful what you say next.",
      requires: { evidence: ["spectacles"], asked: ["q-ma-7"] },
      reveals: { clues: ["c-spectacles"], contradiction: "x-margaret-spectacles" },
      important: true,
    },
  ],

  contradictions: [
    {
      id: "x-margaret-left",
      suspectId: "margaret",
      title: "\"I did not go back.\"",
      claim: "Margaret Voss said she left at 5:30 p.m. and did not return to Ravenswood.",
      counter:
        "Mrs Pruitt's day-book records Miss Voss at the back door at 8:40 p.m., alone in the study for ten minutes while Richard took a call in the library.",
      explanation:
        "She returned during the one hour in which the freshly washed glass sat unguarded on the desk. She hid the visit, then called it 'nothing at all'.",
      isKey: true,
    },
    {
      id: "x-margaret-calder",
      suspectId: "margaret",
      title: "\"Never heard of Calder & Rowe.\"",
      claim: "Margaret Voss said she had never heard of Calder & Rowe.",
      counter:
        "Every Calder & Rowe invoice carries the address Flat 2, 14 Alder Mews — her own home.",
      explanation:
        "The fictitious firm's address is a private flat. Hers. Suspicious alone; damning with the rest.",
      isKey: true,
    },
    {
      id: "x-margaret-typewriter",
      suspectId: "margaret",
      title: "\"Only I use that typewriter — and I never touched the books.\"",
      claim:
        "Margaret Voss said only she uses the study typewriter, and that she had nothing to do with the accounts.",
      counter:
        "The Calder & Rowe invoices were typed on that typewriter — the raised, chipped 'e' is identical. And the 'Approved' stamp lives in her drawer.",
      explanation:
        "The forged invoices were typed in the study by the only person who typed there, and approved with a stamp she kept.",
      isKey: true,
    },
    {
      id: "x-margaret-spectacles",
      suspectId: "margaret",
      title: "\"I came back for my spectacles.\"",
      claim:
        "Margaret Voss said she returned at 8:40 for her spectacles, and left without finding them.",
      counter:
        "The spectacles sit in plain sight on the bookcase shelf, dust-free, beside her own typewriter.",
      explanation:
        "The errand was a pretext to be alone in the study. Ten minutes was enough to empty the tincture into the glass.",
      isKey: true,
    },
    {
      id: "x-eleanor-room",
      suspectId: "eleanor",
      title: "\"I saw no one and heard nothing.\"",
      claim: "Eleanor Hale said she stayed in her room all night, and saw no one after Mrs Pruitt.",
      counter:
        "The gatehouse log shows Dr Whitlock arriving at 10:41 'to see Madam', and a crumpled note arranges a Friday meeting in the summerhouse.",
      explanation:
        "RED HERRING. She lied to hide an affair. She and Whitlock were together from 10:45 p.m. — long after the poison was in the glass, and never near the study. Mrs Pruitt's watched hall rules her out for 8:00–9:00.",
      isKey: false,
    },
    {
      id: "x-whitlock-home",
      suspectId: "whitlock",
      title: "\"I spent the evening alone with my books.\"",
      claim: "Dr Whitlock said he was at home alone on Friday evening.",
      counter:
        "Dawes logged his Austin through the gate at 10:41 p.m. and out at 12:12 a.m.",
      explanation:
        "RED HERRING. He lied to protect Eleanor. He arrived two hours after the glass was poisoned, and his own prescription — in a bottle with his name on it — is the last thing a poisoner would choose to use.",
      isKey: false,
    },
    {
      id: "x-julian-study",
      suspectId: "julian",
      title: "\"I never set foot in the study.\"",
      claim: "Julian Hale said he and Richard spoke only in the hall.",
      counter: "His monogrammed cufflink was under the study armchair, which had been kicked sideways.",
      explanation:
        "RED HERRING. He lied about a loan refused and a lost temper. But he left at 7:34 — before the glass was even washed — and the Marlowe Club chit places him at cards until 1:45 a.m.",
      isKey: false,
    },
  ],

  timeline: [
    {
      id: "t-1730",
      time: "5:30 p.m.",
      title: "Miss Voss's claimed departure",
      detail: "By her own account, Margaret Voss finishes work and leaves for the 5:45 train. (Statement — unverified.)",
      requiresClue: ["c-voss-claim"],
    },
    {
      id: "t-1815",
      time: "6:15 p.m.",
      title: "Dinner-table quarrel",
      detail: "Richard and Eleanor exchange words about 'arrangements'. Mrs Pruitt hears raised voices.",
      requiresClue: ["c-dinner-words"],
    },
    {
      id: "t-1902",
      time: "7:02 – 7:34 p.m.",
      title: "Julian's visit",
      detail: "Julian arrives, quarrels with Richard and storms out at 7:34 p.m. (day-book, gate log).",
      requiresClue: ["c-julian-early"],
    },
    {
      id: "t-2000",
      time: "8:00 p.m.",
      title: "The glass is washed",
      detail: "Mrs Pruitt washes Richard's brandy glass and puts it back, clean, on the desk. From this moment any poison must be new.",
      requiresClue: ["c-glass-washed"],
    },
    {
      id: "t-2030",
      time: "8:30 p.m.",
      title: "Richard leaves the study",
      detail: "Richard crosses to the library to take a long telephone call. Mrs Pruitt is in the hall from 8:25.",
      requiresClue: ["c-hall-watched"],
    },
    {
      id: "t-2040",
      time: "8:40 – 8:50 p.m.",
      title: "Miss Voss is alone in the study",
      detail: "Miss Voss, who said she had left at 5:30, enters by the back door 'for her spectacles'. She is alone with the glass for ten minutes.",
      requiresClue: ["c-voss-returned"],
    },
    {
      id: "t-2100",
      time: "9:00 – 9:05 p.m.",
      title: "The nightcap",
      detail: "Richard pours his brandy, tells Mrs Pruitt goodnight and locks himself in.",
      requiresClue: ["c-nightcap"],
    },
    {
      id: "t-2241",
      time: "10:41 p.m.",
      title: "Dr Whitlock arrives",
      detail: "The doctor's Austin passes the gate 'to see Madam'. He and Eleanor meet in the summerhouse.",
      requiresClue: ["c-doctor-late"],
    },
    {
      id: "t-2330",
      time: "11:30 p.m. – 1:00 a.m.",
      title: "Richard dies",
      detail: "Digitalis stops his heart at his desk, behind a locked door. No one is in the room.",
      requiresClue: ["c-time-of-death"],
    },
    {
      id: "t-0012",
      time: "12:10 a.m.",
      title: "Light under the study door",
      detail: "Eleanor, returning from the summerhouse, sees a light under the door and hears nothing.",
      requiresClue: ["c-lovers-light"],
    },
    {
      id: "t-0145",
      time: "1:45 a.m.",
      title: "Julian at the Marlowe Club",
      detail: "Julian settles his night's IOU at the card room. He was never in the house after 7:34.",
      requiresClue: ["c-club-alibi"],
    },
    {
      id: "t-0740",
      time: "7:40 a.m. (Sat.)",
      title: "The body is found",
      detail: "Mrs Pruitt finds the study locked. Dawes forces the door. Richard Hale is dead at his desk.",
      requiresClue: [],
    },
  ],

  solution: {
    killer: "margaret",
    keyEvidence: ["brandy-glass", "daybook", "invoices", "typewriter", "spectacles"],
    keyEvidenceNeeded: 3,
    motiveOptions: [
      {
        id: "m-embezzle",
        label: "She had embezzled from Hale & Co. through a fictitious firm, and Richard was about to expose her.",
        correct: true,
      },
      {
        id: "m-inherit",
        label: "To stop Richard signing a new will that would have cut his family out of his estate.",
        correct: false,
      },
      {
        id: "m-passion",
        label: "Jealousy and a secret love affair that Richard had discovered.",
        correct: false,
      },
      {
        id: "m-debts",
        label: "Desperate gambling debts that Richard refused to cover.",
        correct: false,
      },
    ],
    windowOptions: [
      { id: "w-afternoon", label: "Before 8:00 p.m., while the glass sat on the desk all afternoon.", correct: false },
      { id: "w-julian", label: "Between 7:00 and 7:35 p.m., during Julian's quarrel with Richard.", correct: false },
      {
        id: "w-window",
        label: "Between 8:00 and 9:00 p.m. — after the glass was washed, before Richard poured his nightcap.",
        correct: true,
      },
      { id: "w-late", label: "After 10:40 p.m., once the doctor had arrived at the gate.", correct: false },
    ],
    reconstruction: [
      "For twenty-two months Margaret Voss siphoned £11,240 out of Hale & Co. through 'Calder & Rowe', a firm that existed only on typed invoices from the study typewriter, approved with Richard's own signature stamp, and billed to her own address.",
      "On Wednesday, Richard noticed the pattern. By Friday afternoon he had the ledger open and the invoices in a folder, and he meant to confront the thief at nine on Saturday — before Mr Ashby saw the books on Monday.",
      "At 8:00 p.m. Mrs Pruitt washed Richard's brandy glass and returned it clean. At 8:30 Richard went to the library to take a long call. Margaret, who swore she had left at 5:30, came in by the back door at 8:40 on a pretext about her spectacles. Alone for ten minutes, she saw Richard's pencil notes in the ledger. She emptied his heart tincture into the clean glass.",
      "At nine Richard poured his nightcap over the poison and locked himself in. Digitalis worked slowly; he died at his desk sometime after half past eleven behind a door he had locked himself.",
      "Eleanor and Dr Whitlock lied to hide an affair, Julian lied to hide his debts. All three lies were human, and none of them touched the glass.",
    ],
    redHerrings: [
      {
        suspectId: "eleanor",
        text: "Eleanor lied about her night to hide her affair with Dr Whitlock. She never went near the study, and Mrs Pruitt's watched hall rules her out between 8:00 and 9:00.",
      },
      {
        suspectId: "whitlock",
        text: "Whitlock lied about being at home, but he arrived at 10:41 — after the poison was in the glass — and a poisoner would never use a bottle bearing his own name.",
      },
      {
        suspectId: "julian",
        text: "Julian lied about the theatre and the study to hide a refused loan and a card-room debt. He left at 7:34, before the glass was washed, and the Marlowe Club has him until 1:45 a.m.",
      },
    ],
  },
};
