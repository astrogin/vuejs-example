import {COMMON_DATA} from '../common-data.js';
import {DEFAULT_WRAPPER_CONFIG} from '../grid/wrapper.js';

export const DEFAULT_IMAGE_SELECTOR_CONFIG = {
  'wrapper': DEFAULT_WRAPPER_CONFIG,
  'src': '',
  'opacity': 1,
  'width': 100,
  'width-type': '%',
  'padding-top': 0,
  'padding-bottom': 0,
  'padding-right': 0,
  'padding-left': 0,
  'margin-top': 0,
  'margin-bottom': 0,
  'background-color': '#fff',
  'color-alpha': 0,
  'tools': ['image', 'action', 'container', 'copy', 'remove'],
  'box-shadow': {...COMMON_DATA['box-shadow']},
  'border-width': {
    'all': 0,
    'top': 0,
    'right': 0,
    'bottom': 0,
    'left': 0,
  },
  'border-style': 'solid',
  'border-color': 'rgba(0, 0, 0, 1)',
  'border-radius': {
    'all': 0,
    'top-right': 0,
    'top-left': 0,
    'bottom-right': 0,
    'bottom-left': 0,
  },
  'text-align': 'center',
  'animation': COMMON_DATA['animation'],
  'action': COMMON_DATA['action'],
};
