/*
 * Io's programme: tone up to support bouldering, first pull-up.
 * 12 weeks, 3 phases, 1–2 gym sessions a week alongside 1–2 climbing sessions.
 *
 * To add another person: copy this file, change the id/name/content,
 * add a <script> tag for it in index.html. Shared exercises live in
 * programmes/exercises.js so you only write the plan, not the cues.
 */
(window.PROGRAMMES = window.PROGRAMMES || {}).io = {
  id: 'io',
  name: 'Io',
  version: 1,
  title: 'Climb stronger: first pull-up',
  weeks: 12,
  sessionsPerWeek: { min: 1, target: 2 },

  about: [
    'Two gym sessions a week is ideal, one is fine. If you only make it once, do Session A — it has the pull-up work.',
    'Don’t do Session A the day before a climbing session: tired fingers and lats make climbing worse. The day after climbing, or two days before, is best.',
    'Every exercise has a “How to do it” section. Pick a weight where the last 2 reps of each set feel hard but your form stays clean. If form breaks, drop the weight.',
    'When you hit the top of the rep range on every set with good form, go up a little next time (next dumbbell, next pin, or a thinner band).',
    'A bit of muscle soreness 1–2 days later is normal. Sharp pain, or pain in a joint (elbow, shoulder, finger), is not: skip that exercise and note it.',
  ],

  goals: [
    { id: 'pullup', text: 'First full pull-up (chin over the bar from a dead hang)', test: 'pullups', target: 1, byWeek: 12, primary: true },
    { id: 'hang', text: 'Hold an active dead hang for 30 s', test: 'dead_hang', target: 30, byWeek: 4 },
    { id: 'flexed', text: 'Hold chin above the bar for 10 s', test: 'flexed_hang', target: 10, byWeek: 8 },
    { id: 'negative', text: 'Lower from the top of a pull-up in 5 s or more', test: 'negative', target: 5, byWeek: 8 },
    { id: 'pushup', text: '8 push-ups from the floor', test: 'pushups_floor', target: 8, byWeek: 12 },
    { id: 'consistency', text: 'Turn up: at least 1 gym session every week', adherence: true, target: 80 },
  ],

  // Benchmarks recorded at each check-in (start of Session A that week, after warm-up).
  tests: [
    { id: 'dead_hang', name: 'Active dead hang', unit: 's', how: 'Hang from the pull-up bar, shoulders pulled down, as long as you can.' },
    { id: 'flexed_hang', name: 'Flexed-arm hang', unit: 's', how: 'Step up so your chin is above the bar, step off, hold as long as you can.' },
    { id: 'negative', name: 'Slowest negative', unit: 's', how: 'From chin over bar, lower as slowly as you can. Time it to straight arms.' },
    { id: 'pullups', name: 'Pull-ups', unit: 'reps', how: 'Full pull-ups from a still dead hang. 0 is a perfectly fine answer.' },
    { id: 'pushups_floor', name: 'Push-ups from the floor', unit: 'reps', how: 'Chest to a fist-height off the floor, body straight. 0 is fine.' },
    { id: 'pushups_incline', name: 'Push-ups on a bench', unit: 'reps', how: 'Hands on a standard bench. Max clean reps.' },
    { id: 'plank', name: 'Front plank', unit: 's', how: 'On forearms, body straight, until your hips sag.' },
  ],

  // Questions asked at each check-in, scored 1–5.
  feelQuestions: [
    { id: 'energy', text: 'Energy in sessions' },
    { id: 'climbing', text: 'How climbing feels compared with before' },
    { id: 'confidence', text: 'Confidence in the gym' },
    { id: 'enjoyment', text: 'Enjoying the sessions' },
  ],

  checkins: [
    { week: 1, title: 'Baseline', note: 'Do the tests at the start of your first Session A. No pressure, this is just where you start.' },
    { week: 4, title: 'Check-in 1', note: 'Re-test, then export and send it over. Phase 2 adds pull-up negatives.' },
    { week: 8, title: 'Check-in 2', note: 'Re-test, then export. Phase 3 goes for the pull-up.' },
    { week: 12, title: 'Final test', note: 'Re-test and try for the pull-up. Export and we plan the next block.' },
  ],

  warmup: {
    duration: 8,
    items: [
      { ex: 'cardio', reps: '5 min', note: 'Rower, bike or cross-trainer. Easy pace, slightly out of breath by the end.' },
      { ex: 'arm_circles', reps: '10 each way' },
      { ex: 'band_pull_apart', reps: '2 × 15' },
      { ex: 'bodyweight_squat', reps: '10' },
    ],
  },

  phases: [
    {
      id: 'p1', name: 'Phase 1 · Foundations', weeks: [1, 4],
      focus: 'Learn the movements, build the habit, get your shoulders and grip used to hanging. Weights should feel moderate.',
      sessions: [
        {
          id: 'A', name: 'Session A · Pull + full body', minutes: 45, priority: true,
          blocks: [
            { ex: 'dead_hang', sets: 3, reps: '15–20 s', rest: 60 },
            { ex: 'scap_pull', sets: 3, reps: '6', rest: 60 },
            { ex: 'lat_pulldown', sets: 3, reps: '10–12', rest: 90 },
            { ex: 'goblet_squat', sets: 3, reps: '10', rest: 90 },
            { ex: 'incline_pushup', sets: 3, reps: '8–10', rest: 60 },
            { ex: 'dead_bug', sets: 3, reps: '6 / side', rest: 45 },
          ],
        },
        {
          id: 'B', name: 'Session B · Legs, back + core', minutes: 40,
          blocks: [
            { ex: 'inverted_row', sets: 3, reps: '8', rest: 90 },
            { ex: 'db_rdl', sets: 3, reps: '10', rest: 90 },
            { ex: 'reverse_lunge', sets: 3, reps: '8 / leg', rest: 60 },
            { ex: 'db_press', sets: 3, reps: '10', rest: 60 },
            { ex: 'side_plank', sets: 2, reps: '20 s / side', rest: 30 },
            { ex: 'dead_hang', sets: 2, reps: 'max', rest: 60, note: 'Finisher: hang as long as you can with good shoulders.' },
          ],
        },
      ],
    },
    {
      id: 'p2', name: 'Phase 2 · Build', weeks: [5, 8],
      focus: 'Start working the top and bottom of the pull-up: negatives, assisted pull-ups and holds. Go a bit heavier on the rest.',
      sessions: [
        {
          id: 'A', name: 'Session A · Pull-up work', minutes: 50, priority: true,
          blocks: [
            { ex: 'negative', sets: 3, reps: '3 (3–5 s down)', rest: 120 },
            { ex: 'assisted_pullup', sets: 3, reps: '5–6', rest: 90 },
            { ex: 'lat_pulldown', sets: 3, reps: '8–10', rest: 90 },
            { ex: 'goblet_squat', sets: 3, reps: '8', rest: 90, note: 'Go heavier than Phase 1.' },
            { ex: 'incline_pushup', sets: 3, reps: '8–10', rest: 60, note: 'Use a lower bench/box than Phase 1.' },
            { ex: 'hollow_hold', sets: 3, reps: '15–20 s', rest: 45 },
          ],
        },
        {
          id: 'B', name: 'Session B · Legs, back + core', minutes: 45,
          blocks: [
            { ex: 'flexed_hang', sets: 3, reps: 'max (aim 10 s)', rest: 90 },
            { ex: 'inverted_row', sets: 3, reps: '10', rest: 90, note: 'Lower the bar a notch from Phase 1.' },
            { ex: 'db_rdl', sets: 3, reps: '8', rest: 90 },
            { ex: 'reverse_lunge', sets: 3, reps: '10 / leg', rest: 60 },
            { ex: 'db_press', sets: 3, reps: '8', rest: 60 },
            { ex: 'knee_raise', sets: 3, reps: '8', rest: 60 },
          ],
        },
      ],
    },
    {
      id: 'p3', name: 'Phase 3 · Pull-up push', weeks: [9, 12],
      focus: 'Fewer reps, more effort on the pull. Slower negatives, less assistance, and a pull-up attempt every Session A.',
      sessions: [
        {
          id: 'A', name: 'Session A · Pull-up attempts', minutes: 50, priority: true,
          blocks: [
            { ex: 'pullup_attempt', sets: 3, reps: '1', rest: 120, note: 'Fresh, right after the warm-up. If it doesn’t go yet, that’s normal: log 0 and move on.' },
            { ex: 'negative', sets: 4, reps: '3 (5–8 s down)', rest: 120 },
            { ex: 'assisted_pullup', sets: 3, reps: '4–6', rest: 90, note: 'Less assistance than Phase 2.' },
            { ex: 'goblet_squat', sets: 3, reps: '8', rest: 90 },
            { ex: 'incline_pushup', sets: 3, reps: '6–10', rest: 60, note: 'Try some from the floor.' },
            { ex: 'hollow_hold', sets: 3, reps: '20–30 s', rest: 45 },
          ],
        },
        {
          id: 'B', name: 'Session B · Strength + core', minutes: 45,
          blocks: [
            { ex: 'flexed_hang', sets: 3, reps: 'max', rest: 90 },
            { ex: 'db_row', sets: 3, reps: '8 / side', rest: 60 },
            { ex: 'db_rdl', sets: 3, reps: '8', rest: 90 },
            { ex: 'reverse_lunge', sets: 3, reps: '10 / leg', rest: 60 },
            { ex: 'db_press', sets: 3, reps: '8', rest: 60 },
            { ex: 'knee_raise', sets: 3, reps: '10', rest: 60 },
          ],
        },
      ],
    },
  ],
};
