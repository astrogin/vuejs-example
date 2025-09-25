import {COMMON_DATA} from '../common-data.js';
import {DEFAULT_WRAPPER_CONFIG} from '../grid/wrapper.js';

export const DEFAULT_DIVIDER_CONFIG = {
  'wrapper': DEFAULT_WRAPPER_CONFIG,
  'tools': ['style', 'container', 'copy', 'remove'],
  'border-top-color': '#000',
  'border-top-style': 'solid',
  'border-top-styles': [
    {'name': 'line', 'value': 'solid'},
    {'name': 'dashed', 'value': 'dashed'},
    {'name': 'dotted', 'value': 'dotted'},
    {'name': 'double lines', 'value': 'double'},
  ],
  'border-top-width': 2,
  'opacity': 1,
  'width': 100,
  'max-width': 100,
  'height': 1,
  'margin-top': 0,
  'margin-bottom': 0,
  'margin-right': 'auto',
  'margin-left': 'auto',
  'border-radius': 0,
  'display': 'inline-block',
  'animation': COMMON_DATA['animation'],
};
