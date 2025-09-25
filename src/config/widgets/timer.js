import {COMMON_DATA} from '../common-data.js';
import {DEFAULT_WRAPPER_CONFIG} from '../grid/wrapper.js';

export const DEFAULT_TIMER_CONFIG = {
  'wrapper': DEFAULT_WRAPPER_CONFIG,
  'animation': COMMON_DATA['animation'],
  'tools': ['shape', 'text', 'timer', 'container', 'copy', 'remove'],
  'style': {
    'hdistance': 20,
    'vdistance': 5,
    'vpadding': 10,
    'hpadding': 10,
    'text-align': 'center',
    'enabled': false,
    'box-shadow': {...COMMON_DATA['box-shadow']},
    'border-width': 0,
    'border-style': 'solid',
    'border-color': 'rgba(0, 0, 0, 1)',
    'border-radius': 0,
    'numbers': {...COMMON_DATA['settings-text'], 'text-align': 'center'},
    'labels': {...COMMON_DATA['settings-text'], 'text-align': 'center'},
    'background': {...COMMON_DATA['settings-background']},
  },
  'settings': {
    date: null,
    mode: '',
    timezone: 'CDT',
    timeOffset: -6,
    cookieHours: 2,
    cookieMinutes: 0,
    showDays: true,
    showHours: true,
    showMinutes: true,
    showSeconds: true,
    divider: true,
    labels: {
      days: 'days',
      hours: 'hours',
      minutes: 'mins',
      seconds: 'secs',
    },
  },
};
