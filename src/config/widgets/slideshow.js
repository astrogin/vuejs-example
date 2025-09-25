import {COMMON_DATA} from '../common-data.js';
import {DEFAULT_WRAPPER_CONFIG} from '../grid/wrapper.js';

export const DEFAULT_SLIDE_SHOW_CONFIG = {
  'tools': ['container', 'image', 'style', 'copy', 'remove'],
  'wrapper': DEFAULT_WRAPPER_CONFIG,
  'animation': COMMON_DATA['animation'],
  'style': {
    'border-radius': 0,
    'border-width': 0,
    'border-color': 'rbga(1, 0, 0, 1)',
    'border-style': 'solid',
    'box-shadow': {...COMMON_DATA['box-shadow']},
    'margin-top': 0,
    'padding-left': 0,
    'padding-right': 0,
    'padding-top': 0,
    'padding-bottom': 0,
    'bullets': {
      'top': 1,
      'border-radius': 'Square',
      'size': 14,
      'distance': 14,
      'off': {
        'color': '#777777',
        'border-width': 0,
        'border-color': '#b6b6b6',
      },
      'on': {
        'color': '#dddddd',
        'border-width': 0,
        'border-color': '#b6b6b6',
      },
    },
  },
  'settings': {
    'items': [],
    'slide-speed': 2,
    'autoplay': false,
    'autoplay-pause': 2,
    'stop-on-hover': false,
    'show-bullets': false,
    'transition': 'bounce',
  },
};
