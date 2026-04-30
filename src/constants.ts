/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const GRID_SIZE = 20;
export const CANVAS_SIZE = 400;
export const INITIAL_SPEED = 150;
export const SPEED_INCREMENT = 2;
export const MIN_SPEED = 50;

export interface Track {
  id: string;
  title: string;
  artist: string;
  albumArt: string;
  audioUrl: string;
  color: string;
}

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'TERMINAL_PULSE',
    artist: 'M_CHINE.01',
    albumArt: 'https://picsum.photos/seed/glitch1/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    color: '#FF00FF', // Magenta
  },
  {
    id: '2',
    title: 'DEBUG_RUNNER',
    artist: 'LOG_GHOST',
    albumArt: 'https://picsum.photos/seed/glitch2/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    color: '#00FFFF', // Cyan
  },
  {
    id: '3',
    title: 'GRID_FAILURE',
    artist: 'NULL_POINTER',
    albumArt: 'https://picsum.photos/seed/glitch3/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    color: '#39FF14', // Lime
  },
];
