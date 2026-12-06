/*
 * Io's programme: tone up to support bouldering, first pull-up.
 * Gym novice, but climbs V3–V4 1–2x/week, so pulling and grip are already decent.
 * 12 weeks: short 2-week calibration, then build, then pull-up focus.
 * 1–2 gym sessions a week alongside climbing.
 *
 * To add another person: copy this file, change the id/name/content,
 * add a <script> tag for it in index.html. Shared exercises live in
 * programmes/exercises.js so you only write the plan, not the cues.
 */
(window.PROGRAMMES = window.PROGRAMMES || {}).io = {
  id: 'io',
  name: 'Io',
  version: 2,
  title: 'Climb stronger: pull-ups',
  weeks: 12,
  sessionsPerWeek: { min: 1, target: 2 },

  about: [
    'Two gym sessions a week is ideal, one is fine. If you only make it once, do Session A: it has the pull-up work.',
    'You already pull hard on the wall, so the gym keeps pulling to two exercises a session and spends the rest on legs, pushing, core and shoulder care. That balance is what keeps climbers’ shoulders and elbows healthy.',
    'Never do Session A the day before climbing. Session B is light on pulling, so it’s OK the day before if that’s the only slot.',
    'Climbed hard yesterday and your fingers or elbows feel tired? Do one set fewer on the pull-up exercises, or swap to Session B.',
    'Starting weights in the notes are a guess for someone who climbs. If a set ends with more than 3 reps left in the tank, go up next set. If form breaks, go down.',
    'When you hit the top of the rep range on every set with good form, go up next time (next dumbbell, next pin, or less assistance).',
    'Muscle soreness for 1–2 days is normal. Sharp pain, or pain in a joint (elbow, shoulder, finger), is not: skip that exercise and note why.',
  ],

  goals: [
    { id: 'pullup', text: 'First full pull-up (chin over the bar from a dead hang)', test: 'pullups', target: 1, byWeek: 8, primary: true },
    { id: 'pullup3', text: '3 pull-ups in a row', test: 'pullups', target: 3, byWeek: 12 },
    { id: 'negative', text: 'Lower from the top of a pull-up in 8 s or more', test: 'negative', target: 8, byWeek: 4 },
    { id: 'flexed', text: 'Hold chin above the bar for 15 s', test: 'flexed_hang', target: 15, byWeek: 6 },
    { id: 'pushup', text: '10 push-ups from the floor', test: 'pushups_floor', target: 10, byWeek: 12 },
    { id: 'consistency', text: 'Turn up: at least 1 gym session every week', adherence: true, target: 80 },
  ],

  // Benchmarks recorded at each check-in (start of Session A that week, after warm-up).
  tests: [
    { id: 'pullups', name: 'Pull-ups', unit: 'reps', how: 'Full pull-ups from a still dead hang, chin over the bar. 0 is a perfectly fine answer.' },
    { id: 'negative', name: 'Slowest negative', unit: 's', how: 'From chin over the bar, lower as slowly as you can. Time it to straight arms.' },
    { id: 'flexed_hang', name: 'Flexed-arm hang', unit: 's', how: 'Step up so your chin is above the bar, step off, hold as long as you can.' },
    { id: 'dead_hang', name: 'Active dead hang', unit: 's', how: 'Shoulders pulled down, as long as you can.' },
    { id: 'pushups_floor', name: 'Push-ups from the floor', unit: 'reps', how: 'Chest to a fist off the floor, body straight. Max clean reps.' },
    { id: 'plank', name: 'Front plank', unit: 's', how: 'On forearms, body straight, until your hips sag.' },
  ],

  feelQuestions: [
    { id: 'energy', text: 'Energy in sessions' },
    { id: 'climbing', text: 'How climbing feels compared with before' },
    { id: 'joints', text: 'Fingers, elbows and shoulders feel fine' },
    { id: 'enjoyment', text: 'Enjoying the sessions' },
  ],

  checkins: [
    { week: 1, title: 'Baseline', note: 'Tests at the start of your first Session A. If you can already do a pull-up, say so in the notes and we’ll raise the targets.' },
    { week: 3, title: 'Check-in 1', note: 'Re-test, then share your log. Your working weights from weeks 1–2 set the Build phase.' },
    { week: 8, title: 'Check-in 2', note: 'Pull-up test. Share your log; phase 3 is tuned to the result.' },
    { week: 12, title: 'Final test', note: 'Re-test everything, share, and we plan the next block.' },
  ],

  warmup: {
    duration: 8,
    items: [
      { ex: 'cardio', reps: '4 min', note: 'Rower, bike or cross-trainer. Easy pace.' },
      { ex: 'arm_circles', reps: '10 each way' },
      { ex: 'band_pull_apart', reps: '2 × 15' },
      { ex: 'bodyweight_squat', reps: '10' },
      { ex: 'scap_pull', reps: '1 × 6', note: 'Wakes up the shoulders before pulling.' },
    ],
  },

  phases: [
    {
      id: 'p1', name: 'Phase 1 · Calibrate', weeks: [1, 2],
      focus: 'Two weeks to learn the gym lifts and find your working weights. Your pulling is already strong, so pull-up work starts straight away.',
      sessions: [
        {
          id: 'A', name: 'Session A · Pull-ups + legs', minutes: 45, priority: true,
          blocks: [
            { ex: 'negative', sets: 3, reps: '3 (4–5 s down)', rest: 120 },
            { ex: 'assisted_pullup', sets: 3, reps: '6', rest: 90, note: 'Pick the assistance so rep 6 is hard but clean. Note the kg or band colour.' },
            { ex: 'goblet_squat', sets: 3, reps: '10', rest: 90, note: 'Try 10–12 kg.' },
            { ex: 'pushup', sets: 3, reps: '8–10', rest: 60, note: 'Floor if you can get 8 clean, otherwise hands on a bench.' },
            { ex: 'hollow_hold', sets: 3, reps: '20 s', rest: 45 },
          ],
        },
        {
          id: 'B', name: 'Session B · Legs, push + shoulders', minutes: 40,
          blocks: [
            { ex: 'db_rdl', sets: 3, reps: '10', rest: 90, note: 'Try 2 × 10 kg.' },
            { ex: 'split_squat', sets: 3, reps: '8 / leg', rest: 60, note: 'Try 2 × 6 kg.' },
            { ex: 'db_press', sets: 3, reps: '10', rest: 60, note: 'Try 2 × 5–6 kg.' },
            { ex: 'inverted_row', sets: 3, reps: '10', rest: 60, note: 'Light pulling day: stop with 2–3 reps left.' },
            { ex: 'band_external_rotation', sets: 2, reps: '15 / arm', rest: 30 },
            { ex: 'dead_bug', sets: 3, reps: '8 / side', rest: 45 },
          ],
        },
      ],
    },
    {
      id: 'p2', name: 'Phase 2 · Build', weeks: [3, 7],
      focus: 'Heavier and harder. Pull-up attempts while fresh, slower negatives, less assistance. Legs and pushing go up in weight too.',
      sessions: [
        {
          id: 'A', name: 'Session A · Pull-ups + legs', minutes: 50, priority: true,
          blocks: [
            { ex: 'pullup_attempt', sets: 3, reps: '1', rest: 120, note: 'Right after the warm-up. Log 0 if it doesn’t go yet, that’s still useful.' },
            { ex: 'negative', sets: 4, reps: '3 (5–8 s down)', rest: 120 },
            { ex: 'assisted_pullup', sets: 3, reps: '4–6', rest: 90, note: 'Less assistance than Phase 1.' },
            { ex: 'goblet_squat', sets: 4, reps: '8', rest: 90, note: 'Heavier than Phase 1.' },
            { ex: 'pushup', sets: 3, reps: '6–10', rest: 60 },
            { ex: 'hollow_hold', sets: 3, reps: '25–30 s', rest: 45 },
          ],
        },
        {
          id: 'B', name: 'Session B · Legs, push + shoulders', minutes: 45,
          blocks: [
            { ex: 'db_rdl', sets: 4, reps: '8', rest: 90 },
            { ex: 'split_squat', sets: 3, reps: '10 / leg', rest: 60 },
            { ex: 'db_press', sets: 3, reps: '8', rest: 60 },
            { ex: 'db_row', sets: 3, reps: '8 / side', rest: 60, note: 'Moderate: this is a lighter pulling day.' },
            { ex: 'face_pull', sets: 2, reps: '15', rest: 45 },
            { ex: 'knee_raise', sets: 3, reps: '10', rest: 60 },
            { ex: 'wrist_extension', sets: 2, reps: '15', rest: 30 },
          ],
        },
      ],
    },
    {
      id: 'p3', name: 'Phase 3 · Pull-up+', weeks: [8, 12],
      focus: 'Get the first pull-up, then turn it into several. Heavier legs and pushing, same shoulder care.',
      sessions: [
        {
          id: 'A', name: 'Session A · Pull-ups + legs', minutes: 50, priority: true,
          blocks: [
            { ex: 'pullup_attempt', sets: 5, reps: '1–2', rest: 150, note: 'Have a pull-up? Singles or doubles, full rest, perfect form. Not yet? Attempt, then lower slowly from wherever you get to.' },
            { ex: 'negative', sets: 3, reps: '3 (8 s down)', rest: 120, note: 'Once you can do 3 pull-ups in a row, swap these for an extra set of pull-ups.' },
            { ex: 'flexed_hang', sets: 3, reps: 'max', rest: 90 },
            { ex: 'goblet_squat', sets: 4, reps: '6–8', rest: 90, note: 'Go heavy. If the heaviest dumbbell is too easy, hold it longer at the bottom.' },
            { ex: 'pushup', sets: 3, reps: '8–12', rest: 60 },
            { ex: 'hollow_hold', sets: 3, reps: '30 s', rest: 45 },
          ],
        },
        {
          id: 'B', name: 'Session B · Legs, push + shoulders', minutes: 45,
          blocks: [
            { ex: 'db_rdl', sets: 4, reps: '6–8', rest: 90 },
            { ex: 'split_squat', sets: 3, reps: '8 / leg', rest: 60, note: 'Heavier, or back foot on a bench.' },
            { ex: 'db_press', sets: 3, reps: '6–8', rest: 60 },
            { ex: 'db_row', sets: 3, reps: '8 / side', rest: 60 },
            { ex: 'face_pull', sets: 2, reps: '15', rest: 45 },
            { ex: 'knee_raise', sets: 3, reps: '12', rest: 60 },
            { ex: 'band_external_rotation', sets: 2, reps: '15 / arm', rest: 30 },
          ],
        },
      ],
    },
  ],
};
