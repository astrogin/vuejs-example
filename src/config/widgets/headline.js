import {COMMON_DATA} from '../common-data.js';
import {DEFAULT_WRAPPER_CONFIG} from '../grid/wrapper.js';

export const DEFAULT_HEADLINE_CONFIG = {
  'tools': ['text', 'action', 'container', 'copy', 'remove'],
  'action': COMMON_DATA['action'],
  'wrapper': DEFAULT_WRAPPER_CONFIG,
  'padding': 10,
  'color': 'rgba(35, 35, 46, 1)',
  'font-size': 40,
  'letter-spacing': 0,
  'line-height': 120,
  'html-tag': 'none',
  'opacity': 1,
  'padding-top': 10,
  'padding-bottom': 10,
  'padding-right': 10,
  'padding-left': 10,
  'margin-top': 0,
  'margin-bottom': 0,
  'content': 'This is a headline',
  // 'text-shadow': COMMON_DATA['text-shadow'],
  'proportionsText': false,
  'editorConfig': COMMON_DATA['editorConfig'],
  'animation': COMMON_DATA['animation'],
  'text-align': 'center',
  'font-weight': '400',
  'font-style': 'normal',
  'text-decoration': 'none',
  'text-transform': 'uppercase',
  'htmlTag': 'none',
  'font-family': 'Titillium Web',
  /* 'hover': {
    'font-weight': '400',
    'color': 'rgba(35, 35, 46, 1)',
    'font-style': 'normal',
    'text-decoration': 'none',
  }*/
};
