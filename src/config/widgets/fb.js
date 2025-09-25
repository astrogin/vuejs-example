import {COMMON_DATA} from '../common-data.js';
import {DEFAULT_WRAPPER_CONFIG} from '../grid/wrapper.js';

export const DEFAULT_FB_CONFIG = {
  'tools': ['style', 'copy', 'remove'],
  'wrapper': DEFAULT_WRAPPER_CONFIG,
  'animation': COMMON_DATA['animation'],
  'content': '',
  'num_posts': 0,
  'url': '',
  'scheme': 'light',
  'schemes': [
    'Light', 'Dark',
  ],
};
