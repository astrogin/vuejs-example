import {COMMON_DATA} from '../common-data.js';
import {DEFAULT_WRAPPER_CONFIG} from '../grid/wrapper.js';

export const DEFAULT_TEXT_CONFIG = {
  'tools': ['action', 'text', 'container', 'copy', 'remove'],
  'padding': 10,
  'action': COMMON_DATA['action'],
  'font-size': 18,
  'font-weight': '400',
  'color': 'rgba(142, 142, 142, 1)',
  'font-style': 'normal',
  'text-decoration': 'none',
  /* 'hover': {
    'font-weight': '400',
    "color": 'rgba(142, 142, 142, 1)',
    'font-style': 'normal',
    'text-decoration': 'none',
  },*/
  'letter-spacing': 0,
  'line-height': 136,
  'html-tag': 'none',
  'opacity': 1,
  'padding-top': 10,
  'padding-bottom': 10,
  'padding-right': 10,
  'padding-left': 10,
  'margin-top': 0,
  'margin-bottom': 0,
  'content': 'Lorem Ipsum is simply dummy text of the printing and typesetting'+
    ' industry. Lorem Ipsum has been the industry\'s standard dummy text ever '+
    'since the 1500s, when an unknown printer took a galley of type and '+
    'scrambled it to make a type specimen book.',
  // 'text-shadow': COMMON_DATA['text-shadow'],
  'editorConfig': COMMON_DATA['editorConfig'],
  'animation': COMMON_DATA['animation'],
  'text-align': 'left',
  'text-transform': 'none',
  'htmlTag': 'none',
  'font-family': 'Titillium Web',
  'proportionsText': false,
  'wrapper': DEFAULT_WRAPPER_CONFIG,
};
