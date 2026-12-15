(function (root) {
  'use strict';

  const DAY_MS = 24 * 60 * 60 * 1000;

  // Lightweight SM-2 spaced-repetition scheduler.
  // quality: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
  function scheduleReview(card, quality, now = Date.now()) {
    const prev = card || { reps: 0, intervalDays: 0, ease: 2.5, due: 0, lapses: 0 };
    let { reps, intervalDays, ease, lapses } = prev;

    if (quality === 1) {
      reps = 0;
      intervalDays = 0;
      lapses += 1;
      ease = Math.max(1.3, ease - 0.2);
      return {
        reps,
        intervalDays,
        ease: Number(ease.toFixed(2)),
        lapses,
        due: now + 60 * 1000, // 1 minute
        lastReviewed: now,
      };
    }

    if (reps === 0) {
      intervalDays = quality === 4 ? 4 : quality === 3 ? 1 : 0.5;
    } else if (reps === 1) {
      intervalDays = quality === 4 ? 6 : quality === 3 ? 3 : 1;
    } else {
      const mult = quality === 4 ? 1.3 : quality === 2 ? 0.8 : 1;
      intervalDays = Math.max(1, Math.round(intervalDays * ease * mult));
    }

    reps += 1;
    const easeDelta = quality === 4 ? 0.15 : quality === 2 ? -0.15 : 0;
    ease = Math.max(1.3, Math.min(3.0, ease + easeDelta));

    return {
      reps,
      intervalDays,
      ease: Number(ease.toFixed(2)),
      lapses,
      due: now + intervalDays * DAY_MS,
      lastReviewed: now,
    };
  }

  function isDue(card, now = Date.now()) {
    if (!card || !card.due) return true;
    return card.due <= now;
  }

  function formatInterval(days) {
    if (!days || days <= 0) return '1m';
    if (days < 1) return `${Math.round(days * 24)}h`;
    if (days === 1) return '1d';
    if (days < 30) return `${Math.round(days)}d`;
    return `${Math.round(days / 30)}mo`;
  }

  function cardStatus(card, now = Date.now()) {
    if (!card || card.reps === 0 && !card.lastReviewed) return { label: 'New', kind: 'new' };
    if (isDue(card, now)) return { label: 'Due', kind: 'due' };
    if (card.intervalDays >= 6) return { label: `Mastered · ${formatInterval(card.intervalDays)}`, kind: 'mastered' };
    return { label: formatInterval(card.intervalDays), kind: 'learning' };
  }

  root.SRS = {
    scheduleReview,
    isDue,
    formatInterval,
    cardStatus,
  };
})(typeof window !== 'undefined' ? window : globalThis);
