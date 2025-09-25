import {COMMON_DATA} from '../common-data.js';
import {DEFAULT_WRAPPER_CONFIG} from '../grid/wrapper.js';
import _cloneDeep from 'lodash.clonedeep';

// Email items parts
export const EMAIL_BASE = {
  'title': '',
  'width': 100,
  'width-type': '%',
  'margin-top': 0,
  'isStyleCustom': false,
};

export const EMAIL_BASE_HEIGHT = {
  ...EMAIL_BASE,
  'height': 34,
};

export const EMAIL_STYLE = {
  'background': {...COMMON_DATA['settings-background']},
  ...COMMON_DATA['settings-radius'],
  ...COMMON_DATA['settings-border'],
  'box-shadow': {...COMMON_DATA['box-shadow']},
};

export const EMAIL_STYLE_HOVER = {
  'background': {...COMMON_DATA['settings-background']},
  ...COMMON_DATA['settings-border'],
  'box-shadow': {...COMMON_DATA['box-shadow']},
};

export const EMAIL_TEXT_STYLE = {
  ...COMMON_DATA['settings-text'],
};

export const EMAIL_TEXT_STYLE_HOVER = {
  ...COMMON_DATA['settings-text-hover'],
};

export const EMAIL_ICON = {
  ...COMMON_DATA['settings-icon'],
};

// Email items
export const EMAIL_ITEM_INPUT = {
  'type': 'input',
  ...EMAIL_BASE_HEIGHT,
  'custom-style': {...EMAIL_STYLE},
  'custom-text-style': {...EMAIL_TEXT_STYLE},
  'input-type': 'none',
  'input-custom-value': null,
  'input-placeholder': 'Your input placeholder here',
  'required': false,
};

export const EMAIL_ITEM_BUTTON = {
  'type': 'button',
  ...EMAIL_BASE_HEIGHT,
  'text': 'BUTTON',
  'sub-text': '',
  'action-type': '', // submit, popup, survey, url, step, scroll, show
  'custom-style': {
    ...EMAIL_STYLE,
    'hover': {...EMAIL_STYLE_HOVER},
  },
  'custom-text-style': {
    ...EMAIL_TEXT_STYLE,
    'hover': {...EMAIL_TEXT_STYLE_HOVER},
  },
  'custom-icon': {
    ...EMAIL_ICON,
    'hover': {
      'color': '#000',
    },
  },

  // Action props
  'action-popup-id': '',

  'action-url': '',
  'action-url-type': '_blank', // _blank, _self

  'action-scroll': '',

  'action-hide': [],
  'action-show': [],
};

export const EMAIL_ITEM_SELECT = {
  'type': 'select',
  ...EMAIL_BASE_HEIGHT,
  'input-type': 'none',
  'input-custom-name': '',
  'input-custom': [], // store objects -> {value: 'ie: rex', text: 'ie: Rex'}
  'required': false,
  'custom-style': {...EMAIL_STYLE},
  'custom-text-style': {...EMAIL_TEXT_STYLE},
};

export const EMAIL_ITEM_AREA = {
  'type': 'area',
  ...EMAIL_BASE,
  'input-type': 'none', // 'custom'
  'input-custom-type': '',
  'input-placeholder': 'Enter your info here',
  'required': false,
  'rows': 'auto', // 'auto', 'number'
  'rows-number': 3,
  'custom-style': {...EMAIL_STYLE},
  'custom-text-style': {...EMAIL_TEXT_STYLE},
};

export const EMAIL_ITEM_CHECKBOX = {
  'type': 'checkbox',
  ...EMAIL_BASE,
  'required': false,
  'field-name': 'your_field_name',
  'eu-only': false,
  'text': 'This is a checkbox element',
  'custom-style': {
    ...EMAIL_STYLE,
    'selected': {...EMAIL_STYLE},
  },
  'custom-text-style': {...EMAIL_TEXT_STYLE},
  'custom-icon': {
    ...EMAIL_ICON,
    'selected': {
      'font-size': 20,
      'color': '#000',
    },
  },
};

export const EMAIL_ITEM_SMS = {
  'type': 'sms',
  ...EMAIL_BASE,
  'sms-text': 'I would like to receive an SMS before the event starts',
  'phone-placeholder': 'Enter the mobile phone here...',
  'sms-notice': '(Optional but highly recommended) Select Your Country Code'
    + 'and Enter Your Mobile Phone Number To Receive a Text Alert Reminder 15 '
    + 'Minutes Before Webinar Starts',
  'custom-style': {...EMAIL_STYLE},
  'custom-text-style': {...EMAIL_TEXT_STYLE},
};

export const EMAIL_ITEM_BILLING = {
  'type': 'billing',
  ...EMAIL_BASE,
  'address': 'Full address...',
  'city': 'City name...',
  'state': 'State / Province',
  'zip': 'Zip code...',
  'custom-style': {...EMAIL_STYLE},
  'custom-text-style': {...EMAIL_TEXT_STYLE},
};

export const EMAIL_ITEM_SHIPPING = {
  'type': 'shipping',
  ...EMAIL_BASE,
  'address': 'Full address...',
  'city': 'City name...',
  'state': 'State / Province',
  'zip': 'Zip code...',
  'custom-style': {...EMAIL_STYLE},
  'custom-text-style': {...EMAIL_TEXT_STYLE},
};

export const DEFAULT_EMAIL_CONFIG = {
  'wrapper': DEFAULT_WRAPPER_CONFIG,
  'animation': COMMON_DATA['animation'],
  'tools': ['style', 'themes', 'items', 'container', 'copy', 'remove'],
  'width': 100,
  'height': 100,
  'width-type': '%',
  'height-type': '%',
  'max-width': '100',
  'orientation': 'vertical',
  'account': null,
  'list': null,
  'distance': 20, // px
  'autoresponder': 'igloo',
  'customHtml': '',
  'gotowebinarUrl': '',
  'gdpr': {
    'value': true,
    'text': 'Accept our Privacy Policy',
  },
  'contest': 'none',
  'redirect': {
    'value': false,
    'url': '',
  },
  'items': [
    {..._cloneDeep(EMAIL_ITEM_INPUT), 'title': 'Input'},
    {..._cloneDeep(EMAIL_ITEM_SELECT), 'title': 'Select'},
    {..._cloneDeep(EMAIL_ITEM_AREA), 'title': 'Textarea'},
    {..._cloneDeep(EMAIL_ITEM_CHECKBOX), 'title': 'Checkbox'},
    {..._cloneDeep(EMAIL_ITEM_BUTTON), 'title': 'Button'},
  ],
  'theme': {
    'color': 'rgb(29, 137, 255)',
    'color1': 'rgb(29, 137, 255)',
    'color2': '#fff',
    'block': true,
    'size': 'md',
    'name': 'unite',
  },
};
