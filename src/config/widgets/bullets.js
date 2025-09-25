import {COMMON_DATA} from '../common-data.js';
import {DEFAULT_WRAPPER_CONFIG} from '../grid/wrapper.js';

export const DEFAULT_BULLETS_CONFIG = {
  'tools': ['text', 'image', 'container', 'copy', 'remove'],
  'wrapper': DEFAULT_WRAPPER_CONFIG,
  'animation': COMMON_DATA['animation'],
  'style': {
    'margin-top': 0,
    'margin-bottom': 0,
    'padding-left': 0,
    'padding-right': 0,
    'padding-top': 0,
    'padding-bottom': 0,
    'color': '#8e8e8e',
    'opacity': 1,
    'text-align': 'left',
    'font-size': 18,
    'font-italic': false,
    'line-height': 140, // %
    'line-bottom-margin': 15,
    'letter-spacing': 0,
    'font-family': 'Titillium Web',
    'font-style': 'normal',
    'text-decoration': 'none',
    'font-weight': 400,
    'text-transform': 'none',
    'proportionsText': false,
    'icon': {
      'class': 'icons8-ok-filled',
      'align': 'left',
      'font-size-type': 'custom',
      'font-size': 17,
      'margin': 23,
      'color': '#000000',
    },
  },
  'items': [
    {
      'text': 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed '+
      'do eiusmod tempor.',
    },
    {
      'text': 'Icididunt ut labore et dolore magna aliqua.',
    },
    {
      'text': 'Ut enim ad minim veniam, quis nostrud' +
    'exercitation ullamco laboris nisi ut aliquip.',
    },
    {
      'text': 'Ex ea commodo consequat. Duis aute irure.',
    },
  ],
};
