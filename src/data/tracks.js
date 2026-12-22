// Audio page content. To add a track: paste the SoundCloud link (share links with
// ?si=... are fine; tracking params are stripped automatically) and a title.

export const sections = [
  {
    heading: '//songs',
    tracks: [
      { title: 'cntrldchaos · mourning wind', url: 'https://soundcloud.com/cntrldchaos/mourning_wind?si=365e9a2951c54c269a39949c3652c45f&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing' },
      { title: 'cntrldchaos · syndicate rebellion // part 1 & 2', url: 'https://soundcloud.com/cntrldchaos/syndicate-rebellion' },
      { title: 'dreez · the calling', url: 'https://soundcloud.com/dreez_cc/the-calling_master_02' },
    ],
  },
  {
    heading: '//live mixes',
    tracks: [
      { title: 'cntrldchaos · dystopian diary // live mix', url: 'https://soundcloud.com/cntrldchaos/sound-assault-live-mix' },
      { title: 'cntrldchaos · dark groove techno mix 001', url: 'https://soundcloud.com/cntrldchaos/dark-groove-techno-mix-001' },
      { title: 'cntrldchaos · new year journey // live mix', url: 'https://soundcloud.com/cntrldchaos/2026-01a' },
    ],
  },
];

// Strip ?si=… / utm params so links and embeds stay clean.
export const cleanUrl = (url) => {
  const u = new URL(url);
  return `${u.origin}${u.pathname}`;
};

export const playerSrc = (url) =>
  'https://w.soundcloud.com/player/?' +
  new URLSearchParams({
    url: cleanUrl(url),
    color: '#090909',
    auto_play: 'false',
    hide_related: 'true',
    show_comments: 'true',
    show_user: 'true',
    show_reposts: 'false',
    show_teaser: 'false',
    visual: 'true',
  }).toString();
