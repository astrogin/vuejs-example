export const ANIMATION_EFFECTS ={
  'enter.fade': {
    'name': 'fade',
    'before': {
      'values': {
        'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'enter.slideLeft': {
    'name': 'slideLeft',
    'before': {
      'values': {
        'autoAlpha': 0, 'x': 250, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'skewX': 0, 'ease': 'Strong.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.slideLeftLong': {
    'name': 'slideLeftLong',
    'before': {
      'values': {
        'autoAlpha': 0, 'x': 1000, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'skewX': 0, 'ease': 'Strong.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.slideRight': {
    'name': 'slideRight',
    'before': {
      'values': {
        'autoAlpha': 0, 'x': -250, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'skewX': 0, 'ease': 'Strong.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.slideRightLong': {
    'name': 'slideRightLong',
    'before': {
      'values': {
        'autoAlpha': 0, 'x': -1000, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'skewX': 0, 'ease': 'Strong.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.slideUp': {
    'name': 'slideUp',
    'before': {
      'values': {
        'autoAlpha': 0, 'y': 250, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Strong.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.slideUpLong': {
    'name': 'slideUpLong',
    'before': {
      'values': {
        'autoAlpha': 0, 'y': 1000, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Strong.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.slideDown': {
    'name': 'slideDown',
    'before': {
      'values': {
        'autoAlpha': '0', 'y': -250, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'skewX': 0, 'ease': 'Strong.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.slideDownLong': {
    'name': 'slideDownLong',
    'before': {
      'values': {
        'autoAlpha': '0', 'y': -1000, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'skewX': 0, 'ease': 'Strong.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.skewRight': {
    'name': 'skewRight',
    'before': {
      'values': {
        'autoAlpha': 0, 'x': -250, 'skewX': 60, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'skewX': 0, 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.skewRightLong': {
    'name': 'skewRightLong',
    'before': {
      'values': {
        'autoAlpha': 0, 'x': -1000, 'skewX': 60, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'skewX': 0, 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.skewLeft': {
    'name': 'skewLeft',
    'before': {
      'values': {
        'autoAlpha': 0, 'x': 250, 'skewX': -60, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'skewX': 0, 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.skewLeftLong': {
    'name': 'skewLeftLong',
    'before': {
      'values': {
        'autoAlpha': 0, 'x': 1000, 'skewX': -60, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'skewX': 0, 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.skewRightBounce': {
    'name': 'skewRightBounce',
    'before': {
      'values': {
        'autoAlpha': 0, 'x': -1000, 'skewX': 60, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'skewX': 0, 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.skewLeftBounce': {
    'name': 'skewLeftBounce',
    'before': {
      'values': {
        'autoAlpha': 0, 'x': 1000, 'skewX': -60, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'skewX': 0, 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.fallOutTop': {
    'name': 'fallOutTop',
    'before': {
      'values': {
        'autoAlpha': 0, 'rotationX': -90, 'transformOrigin': '50% 0% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.1,
      'time': 0.1,
    },
    {
      'values': {
        'rotationX': 0, 'ease': 'Elastic.easeOut',
      },
      'start': 0.04,
      'end': 1,
      'time': 0.96,
    },
    ],
    'after': {},
  },
  'enter.fallOutLeft': {
    'name': 'fallOutLeft',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '0% 50% 0px', 'rotationY': '90',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.1,
      'time': 0.1,
    },
    {
      'values': {
        'ease': 'Strong.easeOut', 'rotationY': '0',
      },
      'start': 0.04,
      'end': 1,
      'time': 0.96,
    },
    ],
    'after': {},
  },
  'enter.fallOutRight': {
    'name': 'fallOutRight',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '100% 50% 0px', 'rotationY': '-90',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.1,
      'time': 0.1,
    },
    {
      'values': {
        'ease': 'Strong.easeOut', 'rotationY': '0',
      },
      'start': 0.04,
      'end': 1,
      'time': 0.96,
    },
    ],
    'after': {},
  },
  'enter.flipSwingX': {
    'name': 'flipSwingX',
    'before': {
      'values': {
        'autoAlpha': '0', 'rotationX': '-90', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.08,
      'time': 0.08,
    },
    {
      'values': {
        'rotationX': '0', 'ease': 'Elastic.easeOut',
      },
      'start': 0.03,
      'end': 1,
      'time': 0.97,
    },
    ],
    'after': {},
  },
  'enter.flipSwingY': {
    'name': 'flipSwingY',
    'before': {
      'values': {
        'autoAlpha': '0', 'rotationY': '-90', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.08,
      'time': 0.08,
    },
    {
      'values': {
        'rotationY': '0', 'ease': 'Elastic.easeOut',
      },
      'start': 0.02,
      'end': 1,
      'time': 0.98,
    },
    ],
    'after': {},
  },
  'enter.rotateYZ': {
    'name': 'rotateYZ',
    'before': {
      'values': {
        'autoAlpha': '0', 'rotationY': '90', 'rotationZ': '-90', 'transformOrigin': '50% 50% 0px', 'ease': 'Power2.easeOut',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.04,
      'time': 0.04,
    },
    {
      'values': {
        'rotationY': '0', 'rotationZ': '0', 'ease': 'Power2.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.boing': {
    'name': 'boing',
    'before': {
      'values': {
        'y': -300, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'y': 0, 'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.14,
      'time': 0.14,
    },
    {
      'values': {
        'y': 0, 'ease': 'Bounce.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.boingShort': {
    'name': 'boingShort',
    'before': {
      'values': {
        'y': -50, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'y': 0, 'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.14,
      'time': 0.14,
    },
    {
      'values': {
        'y': 0, 'ease': 'Bounce.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.boingLong': {
    'name': 'boingLong',
    'before': {
      'values': {
        'y': -800, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'y': 0, 'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.14,
      'time': 0.14,
    },
    {
      'values': {
        'y': 0, 'ease': 'Bounce.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.dive': {
    'name': 'dive',
    'before': {
      'values': {
        'autoAlpha': '0', 'rotationX': '180', 'transformOrigin': '50% 50% -400px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.32,
      'time': 0.32,
    },
    {
      'values': {
        'rotationX': 0, 'ease': 'Power2.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.diveSwing': {
    'name': 'diveSwing',
    'before': {
      'values': {
        'autoAlpha': '0', 'rotationX': '180', 'transformOrigin': '50% 50% -400px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.32,
      'time': 0.32,
    },
    {
      'values': {
        'rotationX': 0, 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.zoomIn': {
    'name': 'zoomIn',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'scaleX': 1, 'scaleY': 1, 'ease': 'Power2.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.zoomOut': {
    'name': 'zoomOut',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 3, 'scaleY': 3, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'scaleX': 1, 'scaleY': 1, 'ease': 'Power2.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.zoomInRotate': {
    'name': 'zoomInRotate',
    'before': {
      'values': {
        'rotationZ': '-180', 'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.21,
      'time': 0.21,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Quart.easeOut', 'scaleX': 1, 'scaleY': 1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.zoomOutRotate': {
    'name': 'zoomOutRotate',
    'before': {
      'values': {
        'rotationZ': '-180', 'autoAlpha': '0', 'scaleX': 3, 'scaleY': 3, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.21,
      'time': 0.21,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Quart.easeOut', 'scaleX': 1, 'scaleY': 1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.bounce': {
    'name': 'bounce',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.07,
      'time': 0.07,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'enter.bounceSoft': {
    'name': 'bounceSoft',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0.6, 'scaleY': 0.6, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.07,
      'time': 0.07,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'enter.bounceRotate': {
    'name': 'bounceRotate',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'transformOrigin': '50% 50% 0px', 'rotationX': '-720',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.04,
      'time': 0.04,
    },
    {
      'values': {
        'rotationX': '0', 'scaleX': 1, 'scaleY': 1, 'ease': 'Bounce.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.slideLeftZoom': {
    'name': 'slideLeftZoom',
    'before': {
      'values': {
        'autoAlpha': '0', 'x': 600, 'scaleX': 1, 'scaleY': 1, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'scaleX': 0.5, 'scaleY': 0.5, 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 0.63,
      'time': 0.63,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Back.easeInOut',
      },
      'start': 0.4,
      'end': 1,
      'time': 0.6,
    },
    ],
    'after': {},
  },
  'enter.slideRightZoom': {
    'name': 'slideRightZoom',
    'before': {
      'values': {
        'autoAlpha': '0', 'x': -600, 'scaleX': 1, 'scaleY': 1, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'x': 0, 'scaleX': 0.5, 'scaleY': 0.5, 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 0.63,
      'time': 0.63,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Back.easeInOut',
      },
      'start': 0.4,
      'end': 1,
      'time': 0.6,
    },
    ],
    'after': {},
  },
  'enter.scaleHBounce': {
    'name': 'scaleHBounce',
    'before': {
      'values': {
        'scaleX': 2, 'autoAlpha': '0', 'scaleY': 0, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.26,
      'time': 0.26,
    },
    {
      'values': {
        'scaleX': 1, 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'scaleY': 1, 'ease': 'Bounce.easeOut',
      },
      'start': 0.07,
      'end': 1,
      'time': 0.93,
    },
    ],
    'after': {},
    '_steps_idx': 3,
  },
  'enter.scaleVBounce': {
    'name': 'scaleVBounce',
    'before': {
      'values': {
        'scaleX': 0, 'autoAlpha': '0', 'scaleY': 2, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.17,
      'time': 0.17,
    },
    {
      'values': {
        'scaleX': 1, 'ease': 'Back.easeOut',
      },
      'start': 0.05,
      'end': 1,
      'time': 0.95,
    },
    {
      'values': {
        'scaleY': 1, 'ease': 'Bounce.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 3,
  },
  'enter.bounceRotateRight': {
    'name': 'bounceRotateRight',
    'before': {
      'values': {
        'rotationZ': '-90', 'autoAlpha': '0', 'transformOrigin': '0% 100% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.23,
      'time': 0.23,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Bounce.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.bounceRotateLeft': {
    'name': 'bounceRotateLeft',
    'before': {
      'values': {
        'rotationZ': '90', 'autoAlpha': '0', 'transformOrigin': '100% 100% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.24,
      'time': 0.24,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Bounce.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.rotateTwister': {
    'name': 'rotateTwister',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': -52, 'y': -91, 'rotationX': -360, 'rotationY': 0, 'rotationZ': -360, 'scaleX': 0, 'scaleY': 0,
      },
    },
    'steps': [{
      'start': 0.02,
      'end': 0.98,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'ease': 'Strong.easeOut',
      },
      'time': 0.96,
    },
    ],
    'after': {},
  },
  'enter.windScattered': {
    'name': 'windScattered',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': 246, 'y': 66, 'rotationX': -360, 'rotationY': -360, 'rotationZ': 0, 'scaleX': 0, 'scaleY': 0, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.89,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': -360, 'rotationZ': 0, 'scaleX': 0, 'scaleY': 0, 'skewX': 0, 'skewY': 0, 'ease': 'Strong.easeOut',
      },
      'time': 0.89,
    },
    {
      'start': 0.06,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Quad.easeInOut',
      },
      'time': 0.94,
    },
    ],
    'after': {},
  },
  'enter.windScatteredAlternative': {
    'name': 'windScatteredAlternative',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': -33, 'y': -269, 'rotationX': 0, 'rotationY': -360, 'rotationZ': -360, 'scaleX': 0, 'scaleY': 0, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.69,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': -360, 'rotationY': -360, 'rotationZ': 0, 'scaleX': 0, 'scaleY': 0, 'skewX': 0, 'skewY': 0, 'ease': 'Elastic.easeOut',
      },
      'time': 0.69,
    },
    {
      'start': 0.07,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Quad.easeInOut',
      },
      'time': 0.93,
    },
    ],
    'after': {},
  },
  'enter.twistAngleTop': {
    'name': 'twistAngleTop',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': 35, 'y': -280, 'rotationX': -360, 'rotationY': 0, 'rotationZ': -360, 'scaleX': 0, 'scaleY': 0, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Power2.easeOut',
      },
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.twistAngleMiddle': {
    'name': 'twistAngleMiddle',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': 67, 'y': 33, 'rotationX': -360, 'rotationY': -360, 'rotationZ': 0, 'scaleX': 0, 'scaleY': 0, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.57,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': -360, 'rotationY': 0, 'rotationZ': -360, 'scaleX': 0, 'scaleY': 0, 'skewX': 0, 'skewY': 0, 'ease': 'Circ.easeOut',
      },
      'time': 0.57,
    },
    {
      'start': 0.04,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Quad.easeInOut',
      },
      'time': 0.96,
    },
    ],
    'after': {},
  },
  'enter.twistStopAndSpin': {
    'name': 'twistStopAndSpin',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': 276, 'y': 160, 'rotationX': -360, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 0.95, 'scaleY': 0.95, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.8,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': -360, 'rotationZ': 0, 'scaleX': 0.95, 'scaleY': 0.95, 'skewX': 0, 'skewY': 0, 'ease': 'Quart.easeOut',
      },
      'time': 0.8,
    },
    {
      'start': 0.3,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Elastic.easeInOut',
      },
      'time': 0.7,
    },
    ],
    'after': {},
  },
  'enter.spinner': {
    'name': 'spinner',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': -236, 'y': 0, 'rotationX': -360, 'rotationY': 0, 'rotationZ': -360, 'scaleX': 0, 'scaleY': 0, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.81,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': -360, 'rotationY': -360, 'rotationZ': -360, 'scaleX': 0, 'scaleY': 0, 'skewX': 0, 'skewY': 0, 'ease': 'Back.easeOut',
      },
      'time': 0.81,
    },
    {
      'start': 0.23,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Quad.easeInOut',
      },
      'time': 0.77,
    },
    ],
    'after': {},
  },
  'enter.seeMeCloser': {
    'name': 'seeMeCloser',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': 8, 'y': 283, 'rotationX': 0, 'rotationY': 0, 'rotationZ': -360, 'scaleX': 0.14, 'scaleY': 0.14, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.5,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': -360, 'rotationZ': -360, 'scaleX': 0.14, 'scaleY': 0.14, 'skewX': 0, 'skewY': 0, 'ease': 'Circ.easeOut',
      },
      'time': 0.5,
    },
    {
      'start': 0.44,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Quad.easeInOut',
      },
      'time': 0.56,
    },
    ],
    'after': {},
  },
  'enter.abstractSpin': {
    'name': 'abstractSpin',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': 73, 'y': -35, 'rotationX': -360, 'rotationY': -360, 'rotationZ': -360, 'scaleX': 0.8, 'scaleY': 0.8, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.69,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': -360, 'scaleX': 0.8, 'scaleY': 0.8, 'skewX': 0, 'skewY': 0, 'ease': 'Expo.easeOut',
      },
      'time': 0.69,
    },
    {
      'start': 0.51,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Back.easeInOut',
      },
      'time': 0.49,
    },
    ],
    'after': {},
  },
  'enter.angleRolling': {
    'name': 'angleRolling',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': -275, 'y': 89, 'rotationX': -360, 'rotationY': -360, 'rotationZ': -360, 'scaleX': 0.53, 'scaleY': 0.53, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.3,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': -360, 'rotationY': -360, 'rotationZ': -360, 'scaleX': 0.53, 'scaleY': 0.53, 'skewX': 0, 'skewY': 0, 'ease': 'Quint.easeOut',
      },
      'time': 0.3,
    },
    {
      'start': 0.26,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Sine.easeInOut',
      },
      'time': 0.74,
    },
    ],
    'after': {},
  },
  'enter.smoothEntrance': {
    'name': 'smoothEntrance',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': 185, 'y': -187, 'rotationX': 0, 'rotationY': 0, 'rotationZ': -360, 'scaleX': 0.15, 'scaleY': 0.15, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.45,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': -360, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 0.15, 'scaleY': 0.15, 'skewX': 0, 'skewY': 0, 'ease': 'Strong.easeOut',
      },
      'time': 0.45,
    },
    {
      'start': 0.4,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Quart.easeInOut',
      },
      'time': 0.6,
    },
    ],
    'after': {},
  },
  'enter.choppyLanding': {
    'name': 'choppyLanding',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': -27, 'y': -151, 'rotationX': 0, 'rotationY': -360, 'rotationZ': -360, 'scaleX': 0.35, 'scaleY': 0.35, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.4,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': -360, 'rotationZ': 0, 'scaleX': 0.35, 'scaleY': 0.35, 'skewX': 0, 'skewY': 0, 'ease': 'Bounce.easeOut',
      },
      'time': 0.4,
    },
    {
      'start': 0.37,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Strong.easeInOut',
      },
      'time': 0.63,
    },
    ],
    'after': {},
  },
  'enter.fabulous': {
    'name': 'fabulous',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': -183, 'y': -45, 'rotationX': 0, 'rotationY': 0, 'rotationZ': -360, 'scaleX': 0.14, 'scaleY': 0.14, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.74,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': -360, 'rotationZ': 0, 'scaleX': 0.14, 'scaleY': 0.14, 'skewX': 0, 'skewY': 0, 'ease': 'Strong.easeOut',
      },
      'time': 0.74,
    },
    {
      'start': 0.44,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Back.easeInOut',
      },
      'time': 0.56,
    },
    ],
    'after': {},
  },
  'enter.spinDelayed': {
    'name': 'spinDelayed',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': 265, 'y': -107, 'rotationX': 0, 'rotationY': 0, 'rotationZ': -360, 'scaleX': 0.3, 'scaleY': 0.3, 'skewX': 0, 'skewY': 0,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.6,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': -360, 'rotationY': -360, 'rotationZ': -360, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Back.easeOut',
      },
      'time': 0.6,
    },
    {
      'start': 0.38,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'skewX': 0, 'skewY': 0, 'ease': 'Circ.easeInOut',
      },
      'time': 0.62,
    },
    ],
    'after': {},
  },
  'enter.floatRotate': {
    'name': 'floatRotate',
    'before': {
      'values': {
        'autoAlpha': 0, 'transformOrigin': '50% 50% 0px', 'x': 265, 'y': 293, 'rotationX': -360, 'rotationY': -360, 'rotationZ': -360, 'scaleX': 0.89, 'scaleY': 0.89,
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.46,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': -360, 'rotationY': 0, 'rotationZ': -360, 'scaleX': 1, 'scaleY': 1, 'ease': 'Quad.easeOut',
      },
      'time': 0.46,
    },
    {
      'start': 0.36,
      'end': 1,
      'values': {
        'autoAlpha': 1, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 1, 'scaleY': 1, 'ease': 'Back.easeInOut',
      },
      'time': 0.64,
    },
    ],
    'after': {},
  },
  'enter.zoomInRotateBack': {
    'name': 'zoomInRotateBack',
    'before': {
      'values': {
        'rotationZ': '180', 'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.21,
      'time': 0.21,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Quart.easeOut', 'scaleX': 1, 'scaleY': 1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.zoomOutRotateBack': {
    'name': 'zoomOutRotateBack',
    'before': {
      'values': {
        'rotationZ': '180', 'autoAlpha': '0', 'scaleX': 3, 'scaleY': 3, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.21,
      'time': 0.21,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Quart.easeOut', 'scaleX': 1, 'scaleY': 1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.bounceRotateY': {
    'name': 'bounceRotateY',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'transformOrigin': '50% 50% 0px', 'rotationY': '-720',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.04,
      'time': 0.04,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Bounce.easeOut', 'rotationY': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.bounceRotateZ': {
    'name': 'bounceRotateZ',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'transformOrigin': '50% 50% 0px', 'rotationZ': '-720',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': 1, 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.04,
      'time': 0.04,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Bounce.easeOut', 'rotationZ': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'enter.jumpUp': {
    'name': 'jumpUp',
    'before': {
      'values': {
        'autoAlpha': '0', 'y': 400, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.2,
      'time': 0.2,
    },
    {
      'values': {
        'y': 0, 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.jumpUpRotate': {
    'name': 'jumpUpRotate',
    'before': {
      'values': {
        'autoAlpha': '0', 'y': 400, 'rotationZ': '-50', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.2,
      'time': 0.2,
    },
    {
      'values': {
        'y': 0, 'rotationZ': '0', 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.jumpUpRotateBack': {
    'name': 'jumpUpRotateBack',
    'before': {
      'values': {
        'autoAlpha': '0', 'y': 400, 'rotationZ': '50', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.2,
      'time': 0.2,
    },
    {
      'values': {
        'y': 0, 'rotationZ': '0', 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.jumpDown': {
    'name': 'jumpDown',
    'before': {
      'values': {
        'autoAlpha': '0', 'y': -400, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.2,
      'time': 0.2,
    },
    {
      'values': {
        'y': 0, 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.jumpDownRotate': {
    'name': 'jumpDownRotate',
    'before': {
      'values': {
        'autoAlpha': '0', 'y': -400, 'rotationZ': '-50', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.2,
      'time': 0.2,
    },
    {
      'values': {
        'y': 0, 'rotationZ': '0', 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.jumpDownRotateBack': {
    'name': 'jumpDownRotateBack',
    'before': {
      'values': {
        'autoAlpha': '0', 'y': -400, 'rotationZ': '50', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.2,
      'time': 0.2,
    },
    {
      'values': {
        'y': 0, 'rotationZ': '0', 'ease': 'Back.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.zoomInDown': {
    'name': 'zoomInDown',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'y': -400, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'autoAlpha': '1', 'scaleX': 1, 'scaleY': 1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Back.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.zoomInUp': {
    'name': 'zoomInUp',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'y': 400, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'autoAlpha': '1', 'scaleX': 1, 'scaleY': 1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Back.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.zoomInDownBounce': {
    'name': 'zoomInDownBounce',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'y': -400, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'autoAlpha': '1', 'scaleX': 1, 'scaleY': 1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Bounce.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 0.72,
      'time': 0.72,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.zoomInUpBounce': {
    'name': 'zoomInUpBounce',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'y': 400, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'autoAlpha': '1', 'scaleX': 1, 'scaleY': 1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Bounce.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 0.72,
      'time': 0.72,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.zoomInRightBounce': {
    'name': 'zoomInRightBounce',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'x': -400, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'autoAlpha': '1', 'scaleX': 1, 'scaleY': 1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Bounce.easeOut', 'x': 0,
      },
      'start': 0,
      'end': 0.72,
      'time': 0.72,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.zoomInLeftBounce': {
    'name': 'zoomInLeftBounce',
    'before': {
      'values': {
        'autoAlpha': '0', 'scaleX': 0, 'scaleY': 0, 'x': 400, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'autoAlpha': '1', 'scaleX': 1, 'scaleY': 1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Bounce.easeOut', 'x': 0,
      },
      'start': 0,
      'end': 0.72,
      'time': 0.72,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.rollInRight': {
    'name': 'rollInRight',
    'before': {
      'values': {
        'x': -500, 'rotationZ': '-90', 'y': 100, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'x': 0, 'ease': 'Power2.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Power2.easeOut', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.85,
      'time': 0.85,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'enter.rollInLeft': {
    'name': 'rollInLeft',
    'before': {
      'values': {
        'x': 500, 'rotationZ': '90', 'y': 100, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'x': 0, 'ease': 'Power2.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Power2.easeOut', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.85,
      'time': 0.85,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'enter.elasticRight': {
    'name': 'elasticRight',
    'before': {
      'values': {
        'x': -300, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.12,
      'time': 0.12,
    },
    {
      'values': {
        'ease': 'Elastic.easeOut', 'x': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.elasticLeft': {
    'name': 'elasticLeft',
    'before': {
      'values': {
        'x': 300, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.12,
      'time': 0.12,
    },
    {
      'values': {
        'ease': 'Elastic.easeOut', 'x': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.elasticUp': {
    'name': 'elasticUp',
    'before': {
      'values': {
        'y': 300, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.12,
      'time': 0.12,
    },
    {
      'values': {
        'y': 0, 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.elasticDown': {
    'name': 'elasticDown',
    'before': {
      'values': {
        'y': -300, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.12,
      'time': 0.12,
    },
    {
      'values': {
        'y': 0, 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.pinTop': {
    'name': 'pinTop',
    'before': {
      'values': {
        'rotationZ': '90', 'autoAlpha': '0', 'transformOrigin': '50% -300% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '0', 'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.1,
      'time': 0.1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.pinBottom': {
    'name': 'pinBottom',
    'before': {
      'values': {
        'rotationZ': '-90', 'autoAlpha': '0', 'transformOrigin': '50% 300% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '0', 'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.1,
      'time': 0.1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.pinRight': {
    'name': 'pinRight',
    'before': {
      'values': {
        'rotationZ': '90', 'autoAlpha': '0', 'transformOrigin': '300% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '0', 'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.1,
      'time': 0.1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.pinLeft': {
    'name': 'pinLeft',
    'before': {
      'values': {
        'rotationZ': '-90', 'autoAlpha': '0', 'transformOrigin': '-300% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '0', 'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.1,
      'time': 0.1,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.springRight': {
    'name': 'springRight',
    'before': {
      'values': {
        'y': -300, 'x': -300, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.12,
      'time': 0.12,
    },
    {
      'values': {
        'ease': 'Power2.easeOut', 'x': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'y': 0, 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.springLeft': {
    'name': 'springLeft',
    'before': {
      'values': {
        'y': -300, 'x': 300, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.12,
      'time': 0.12,
    },
    {
      'values': {
        'ease': 'Power2.easeOut', 'x': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'y': 0, 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.springDown': {
    'name': 'springDown',
    'before': {
      'values': {
        'y': -300, 'x': -300, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.12,
      'time': 0.12,
    },
    {
      'values': {
        'y': 0, 'ease': 'Power2.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'ease': 'Elastic.easeOut', 'x': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.springUp': {
    'name': 'springUp',
    'before': {
      'values': {
        'y': 300, 'x': -300, 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.12,
      'time': 0.12,
    },
    {
      'values': {
        'y': 0, 'ease': 'Power2.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    {
      'values': {
        'ease': 'Elastic.easeOut', 'x': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'enter.rotateLeft': {
    'name': 'rotateLeft',
    'before': {
      'values': {
        'rotationZ': '180', 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power3.easeOut', 'rotationZ': '0', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 3,
  },
  'enter.rotateRight': {
    'name': 'rotateRight',
    'before': {
      'values': {
        'rotationZ': '-180', 'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power3.easeOut', 'rotationZ': '0', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 3,
  },
  'spark.shake': {
    'name': 'shake',
    'before': {},
    'steps': [{
      'values': {
        'x': -20, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.14,
      'time': 0.14,
    },
    {
      'values': {
        'x': 40, 'ease': 'Power1.easeInOut',
      },
      'start': 0.14,
      'end': 0.29,
      'time': 0.15,
    },
    {
      'values': {
        'x': -40, 'ease': 'Power1.easeInOut',
      },
      'start': 0.29,
      'end': 0.43,
      'time': 0.14,
    },
    {
      'values': {
        'x': 40, 'ease': 'Power1.easeInOut',
      },
      'start': 0.43,
      'end': 0.57,
      'time': 0.14,
    },
    {
      'values': {
        'x': -40, 'ease': 'Power1.easeInOut',
      },
      'start': 0.57,
      'end': 0.71,
      'time': 0.14,
    },
    {
      'values': {
        'x': 40, 'ease': 'Power1.easeInOut',
      },
      'start': 0.71,
      'end': 0.86,
      'time': 0.15,
    },
    {
      'values': {
        'x': 0, 'ease': 'Power1.easeInOut',
      },
      'start': 0.86,
      'end': 1,
      'time': 0.14,
    },
    ],
    'after': {},
  },
  'spark.shakeSoft': {
    'name': 'shakeSoft',
    'before': {},
    'steps': [{
      'values': {
        'x': -7, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.14,
      'time': 0.14,
    },
    {
      'values': {
        'x': 14, 'ease': 'Power1.easeInOut',
      },
      'start': 0.14,
      'end': 0.29,
      'time': 0.15,
    },
    {
      'values': {
        'x': -14, 'ease': 'Power1.easeInOut',
      },
      'start': 0.29,
      'end': 0.43,
      'time': 0.14,
    },
    {
      'values': {
        'x': 14, 'ease': 'Power1.easeInOut',
      },
      'start': 0.43,
      'end': 0.57,
      'time': 0.14,
    },
    {
      'values': {
        'x': -14, 'ease': 'Power1.easeInOut',
      },
      'start': 0.57,
      'end': 0.71,
      'time': 0.14,
    },
    {
      'values': {
        'x': 14, 'ease': 'Power1.easeInOut',
      },
      'start': 0.71,
      'end': 0.86,
      'time': 0.15,
    },
    {
      'values': {
        'x': 0, 'ease': 'Power1.easeInOut',
      },
      'start': 0.86,
      'end': 1,
      'time': 0.14,
    },
    ],
    'after': {},
  },
  'spark.shakeRotate': {
    'name': 'shakeRotate',
    'before': {},
    'steps': [{
      'values': {
        'x': -20, 'rotationZ': -2, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.14,
      'time': 0.14,
    },
    {
      'values': {
        'x': 40, 'rotationZ': 2, 'ease': 'Power1.easeInOut',
      },
      'start': 0.14,
      'end': 0.29,
      'time': 0.15,
    },
    {
      'values': {
        'x': -40, 'rotationZ': -2, 'ease': 'Power1.easeInOut',
      },
      'start': 0.29,
      'end': 0.43,
      'time': 0.14,
    },
    {
      'values': {
        'x': 40, 'rotationZ': 2, 'ease': 'Power1.easeInOut',
      },
      'start': 0.43,
      'end': 0.57,
      'time': 0.14,
    },
    {
      'values': {
        'x': -40, 'rotationZ': -2, 'ease': 'Power1.easeInOut',
      },
      'start': 0.57,
      'end': 0.71,
      'time': 0.14,
    },
    {
      'values': {
        'x': 40, 'rotationZ': 2, 'ease': 'Power1.easeInOut',
      },
      'start': 0.71,
      'end': 0.86,
      'time': 0.15,
    },
    {
      'values': {
        'x': 0, 'rotationZ': 0, 'ease': 'Power1.easeInOut',
      },
      'start': 0.86,
      'end': 1,
      'time': 0.14,
    },
    ],
    'after': {},
  },
  'spark.shakeRotateSoft': {
    'name': 'shakeRotateSoft',
    'before': {},
    'steps': [{
      'values': {
        'x': -7, 'rotationZ': '-1', 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.14,
      'time': 0.14,
    },
    {
      'values': {
        'x': 14, 'rotationZ': '1', 'ease': 'Power1.easeInOut',
      },
      'start': 0.14,
      'end': 0.29,
      'time': 0.15,
    },
    {
      'values': {
        'x': -14, 'rotationZ': '-1', 'ease': 'Power1.easeInOut',
      },
      'start': 0.29,
      'end': 0.43,
      'time': 0.14,
    },
    {
      'values': {
        'x': 14, 'rotationZ': '1', 'ease': 'Power1.easeInOut',
      },
      'start': 0.43,
      'end': 0.57,
      'time': 0.14,
    },
    {
      'values': {
        'x': -14, 'rotationZ': '-1', 'ease': 'Power1.easeInOut',
      },
      'start': 0.57,
      'end': 0.71,
      'time': 0.14,
    },
    {
      'values': {
        'x': 14, 'rotationZ': '1', 'ease': 'Power1.easeInOut',
      },
      'start': 0.71,
      'end': 0.86,
      'time': 0.15,
    },
    {
      'values': {
        'x': 0, 'rotationZ': 0, 'ease': 'Power1.easeInOut',
      },
      'start': 0.86,
      'end': 1,
      'time': 0.14,
    },
    ],
    'after': {},
  },
  'spark.pulse': {
    'name': 'pulse',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'scaleX': 1.2, 'scaleY': 1.2, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Power1.easeInOut',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'spark.pulse2': {
    'name': 'pulse2',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'scaleX': 1.2, 'scaleY': 1.2, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.22,
      'time': 0.22,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Power1.easeInOut',
      },
      'start': 0.22,
      'end': 0.48,
      'time': 0.26,
    },
    {
      'values': {
        'scaleX': 1.2, 'scaleY': 1.2, 'ease': 'Power1.easeInOut',
      },
      'start': 0.48,
      'end': 0.74,
      'time': 0.26,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Power1.easeInOut',
      },
      'start': 0.74,
      'end': 1,
      'time': 0.26,
    },
    ],
    'after': {},
  },
  'spark.flash2': {
    'name': 'flash2',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '0', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.25,
      'time': 0.25,
    },
    {
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0.25,
      'end': 0.5,
      'time': 0.25,
    },
    {
      'values': {
        'autoAlpha': '0', 'ease': 'Linear.easeNone',
      },
      'start': 0.5,
      'end': 0.75,
      'time': 0.25,
    },
    {
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0.75,
      'end': 1,
      'time': 0.25,
    },
    ],
    'after': {},
  },
  'spark.flash3': {
    'name': 'flash3',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '0', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 0.17,
      'time': 0.17,
    },
    {
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0.17,
      'end': 0.33,
      'time': 0.16,
    },
    {
      'values': {
        'autoAlpha': '0', 'ease': 'Linear.easeNone',
      },
      'start': 0.33,
      'end': 0.5,
      'time': 0.17,
    },
    {
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0.5,
      'end': 0.67,
      'time': 0.17,
    },
    {
      'values': {
        'autoAlpha': '0', 'ease': 'Linear.easeNone',
      },
      'start': 0.67,
      'end': 0.83,
      'time': 0.16,
    },
    {
      'values': {
        'autoAlpha': '1', 'ease': 'Linear.easeNone',
      },
      'start': 0.83,
      'end': 1,
      'time': 0.17,
    },
    ],
    'after': {},
  },
  'spark.swing': {
    'name': 'swing',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '10', 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.2,
      'time': 0.2,
    },
    {
      'values': {
        'rotationZ': '-10', 'ease': 'Power1.easeInOut',
      },
      'start': 0.2,
      'end': 0.4,
      'time': 0.2,
    },
    {
      'values': {
        'rotationZ': '10', 'ease': 'Power1.easeInOut',
      },
      'start': 0.4,
      'end': 0.6,
      'time': 0.2,
    },
    {
      'values': {
        'rotationZ': '-10', 'ease': 'Power1.easeInOut',
      },
      'start': 0.6,
      'end': 0.8,
      'time': 0.2,
    },
    {
      'values': {
        'rotationZ': '0', 'ease': 'Power1.easeInOut',
      },
      'start': 0.8,
      'end': 1,
      'time': 0.2,
    },
    ],
    'after': {},
  },
  'spark.tada': {
    'name': 'tada',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '-5', 'scaleX': 0.9, 'scaleY': 0.9, 'ease': 'Power2.easeInOut',
      },
      'start': 0,
      'end': 0.3,
      'time': 0.3,
    },
    {
      'values': {
        'rotationZ': '5', 'scaleX': 1.1, 'scaleY': 1.1, 'ease': 'Power2.easeInOut',
      },
      'start': 0.3,
      'end': 0.42,
      'time': 0.12,
    },
    {
      'values': {
        'rotationZ': '-5', 'scaleX': 1.1, 'scaleY': 1.1, 'ease': 'Power2.easeInOut',
      },
      'start': 0.42,
      'end': 0.53,
      'time': 0.11,
    },
    {
      'values': {
        'rotationZ': '5', 'scaleX': 1.1, 'scaleY': 1.1, 'ease': 'Power2.easeInOut',
      },
      'start': 0.53,
      'end': 0.63,
      'time': 0.1,
    },
    {
      'values': {
        'rotationZ': '-5', 'scaleX': 1.1, 'scaleY': 1.1, 'ease': 'Power2.easeInOut',
      },
      'start': 0.63,
      'end': 0.73,
      'time': 0.1,
    },
    {
      'values': {
        'rotationZ': '5', 'scaleX': 1.1, 'scaleY': 1.1, 'ease': 'Power2.easeInOut',
      },
      'start': 0.73,
      'end': 0.83,
      'time': 0.1,
    },
    {
      'values': {
        'rotationZ': '0', 'scaleX': 1, 'scaleY': 1, 'ease': 'Power2.easeInOut',
      },
      'start': 0.83,
      'end': 1,
      'time': 0.17,
    },
    ],
    'after': {},
  },
  'spark.spin': {
    'name': 'spin',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '360', 'ease': 'Power2.easeInOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'spark.spin2X': {
    'name': 'spin2X',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '720', 'ease': 'Power2.easeInOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'spark.spinElastic': {
    'name': 'spinElastic',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '360', 'ease': 'Elastic.easeOut',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'spark.rotateY': {
    'name': 'rotateY',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationY': '360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'spark.rotateX': {
    'name': 'rotateX',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationX': '-360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'spark.rotateBackY': {
    'name': 'rotateBackY',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationY': '-360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'spark.rotateBackX': {
    'name': 'rotateBackX',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationX': '360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'spark.elasticX': {
    'name': 'elasticX',
    'before': {
      'values': {
        'autoAlpha': '1', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'scaleX': 1.5, 'scaleY': 0.02, 'ease': 'Power2.easeInOut',
      },
      'start': 0,
      'end': 0.17,
      'time': 0.17,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Elastic.easeOut',
      },
      'start': 0.17,
      'end': 1,
      'time': 0.83,
    },
    ],
    'after': {},
  },
  'spark.elasticY': {
    'name': 'elasticY',
    'before': {
      'values': {
        'autoAlpha': 1, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'scaleX': 0.02, 'scaleY': 1.5, 'ease': 'Power2.easeInOut',
      },
      'start': 0,
      'end': 0.17,
      'time': 0.17,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Elastic.easeOut',
      },
      'start': 0.17,
      'end': 1,
      'time': 0.83,
    },
    ],
    'after': {},
  },
  'spark.slowZoom': {
    'name': 'slowZoom',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'scaleX': 1.4, 'scaleY': 1.4,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'spark.slowRotateLeft': {
    'name': 'slowRotateLeft',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'rotationZ': '-5',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'spark.slowRotateRight': {
    'name': 'slowRotateRight',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'rotationZ': '5',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'spark.boing': {
    'name': 'boing',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'y': -200, 'ease': 'Power1.easeOut',
      },
      'start': 0,
      'end': 0.16,
      'time': 0.16,
    },
    {
      'values': {
        'y': 0, 'ease': 'Bounce.easeOut',
      },
      'start': 0.16,
      'end': 1,
      'time': 0.84,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'spark.boingSoft': {
    'name': 'boingSoft',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'y': -50, 'ease': 'Power1.easeOut',
      },
      'start': 0,
      'end': 0.16,
      'time': 0.16,
    },
    {
      'values': {
        'y': 0, 'ease': 'Bounce.easeOut',
      },
      'start': 0.16,
      'end': 1,
      'time': 0.84,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'mouseover.alpha50': {
    'name': 'alpha50',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '0.5',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.alpha75': {
    'name': 'alpha75',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '0.75',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.rotateZoom': {
    'name': 'rotateZoom',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationZ': '5', 'scaleX': 1.2, 'scaleY': 1.2,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.zoomTilt': {
    'name': 'zoomTilt',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationX': '40', 'y': 20, 'scaleX': 1.1, 'scaleY': 1.1,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.moveTop': {
    'name': 'moveTop',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'y': -20,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.moveRight': {
    'name': 'moveRight',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'x': 20,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.moveBottom': {
    'name': 'moveBottom',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'y': 20,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.moveLeft': {
    'name': 'moveLeft',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'x': -20,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.spinX': {
    'name': 'spinX',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationX': '360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.spinY': {
    'name': 'spinY',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationY': '360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.spinZ': {
    'name': 'spinZ',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationZ': '360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseover.pulse': {
    'name': 'pulse',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'scaleX': 1.2, 'scaleY': 1.2, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.46,
      'time': 0.46,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Power1.easeInOut',
      },
      'start': 0.46,
      'end': 1,
      'time': 0.54,
    },
    ],
    'after': {},
  },
  'mouseover.shake': {
    'name': 'shake',
    'before': {},
    'steps': [{
      'values': {
        'x': -10, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.29,
      'time': 0.29,
    },
    {
      'values': {
        'x': 20, 'ease': 'Power1.easeInOut',
      },
      'start': 0.29,
      'end': 0.63,
      'time': 0.34,
    },
    {
      'values': {
        'x': 0, 'ease': 'Power1.easeInOut',
      },
      'start': 0.63,
      'end': 1,
      'time': 0.37,
    },
    ],
    'after': {},
  },
  'mouseout.alpha50': {
    'name': 'alpha50',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.alpha75': {
    'name': 'alpha75',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.rotateZoom': {
    'name': 'rotateZoom',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'scaleX': 1, 'scaleY': 1, 'rotationZ': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.zoomTilt': {
    'name': 'zoomTilt',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'scaleX': 1, 'scaleY': 1, 'rotationX': '0', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.moveTop': {
    'name': 'moveTop',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.moveRight': {
    'name': 'moveRight',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'x': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.moveBottom': {
    'name': 'moveBottom',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'y': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.moveLeft': {
    'name': 'moveLeft',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'x': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.spinX': {
    'name': 'spinX',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationX': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.spinY': {
    'name': 'spinY',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationY': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.spinZ': {
    'name': 'spinZ',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeOut', 'rotationZ': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'mouseout.pulse': {
    'name': 'pulse',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'scaleX': 0.8, 'scaleY': 0.8, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.46,
      'time': 0.46,
    },
    {
      'values': {
        'scaleX': 1, 'scaleY': 1, 'ease': 'Power1.easeInOut',
      },
      'start': 0.46,
      'end': 1,
      'time': 0.54,
    },
    ],
    'after': {},
  },
  'mouseout.shake': {
    'name': 'shake',
    'before': {},
    'steps': [{
      'values': {
        'x': 10, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.29,
      'time': 0.29,
    },
    {
      'values': {
        'x': -20, 'ease': 'Power1.easeInOut',
      },
      'start': 0.29,
      'end': 0.63,
      'time': 0.34,
    },
    {
      'values': {
        'x': 0, 'ease': 'Power1.easeInOut',
      },
      'start': 0.63,
      'end': 1,
      'time': 0.37,
    },
    ],
    'after': {},
  },
  'exit.fade': {
    'name': 'fade',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'autoAlpha': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
    '_steps_idx': 1,
  },
  'exit.slideLeft': {
    'name': 'slideLeft',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'x': -250, 'autoAlpha': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideLeftLong': {
    'name': 'slideLeftLong',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'x': -1000, 'autoAlpha': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideRight': {
    'name': 'slideRight',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'x': 250, 'autoAlpha': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideRightLong': {
    'name': 'slideRightLong',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'x': 1000, 'autoAlpha': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideTop': {
    'name': 'slideTop',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'autoAlpha': '0', 'y': -250,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'y': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideTopLong': {
    'name': 'slideTopLong',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'autoAlpha': '0', 'y': -1000,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'y': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideBottom': {
    'name': 'slideBottom',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'autoAlpha': '0', 'y': 250,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'y': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideBottomLong': {
    'name': 'slideBottomLong',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'autoAlpha': '0', 'y': 1000,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'y': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideLeftBack': {
    'name': 'slideLeftBack',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Back.easeIn', 'x': -1000, 'autoAlpha': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideRightBack': {
    'name': 'slideRightBack',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Back.easeIn', 'x': 1000, 'autoAlpha': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideTopBack': {
    'name': 'slideTopBack',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Back.easeIn', 'autoAlpha': '0', 'y': -1000,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'y': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.slideBottomBack': {
    'name': 'slideBottomBack',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Back.easeIn', 'autoAlpha': '0', 'y': 1000,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'y': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.skewLeft': {
    'name': 'skewLeft',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'x': -250, 'autoAlpha': '0', 'skewX': 60,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0, 'skewX': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.skewLeftLong': {
    'name': 'skewLeftLong',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'x': -1000, 'autoAlpha': '0', 'skewX': 60,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0, 'skewX': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.skewRight': {
    'name': 'skewRight',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'x': 250, 'autoAlpha': '0', 'skewX': -60,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0, 'skewX': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.skewRightLong': {
    'name': 'skewRightLong',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'x': 1000, 'autoAlpha': '0', 'skewX': -60,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0, 'skewX': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.skewLeftBack': {
    'name': 'skewLeftBack',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Back.easeIn', 'x': -1000, 'autoAlpha': '0', 'skewX': 60,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0, 'skewX': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.skewRightBack': {
    'name': 'skewRightBack',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Back.easeIn', 'x': 1000, 'autoAlpha': '0', 'skewX': -60,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'x': 0, 'skewX': 0,
      },
    },
    '_steps_idx': 1,
  },
  'exit.fallOutBottom': {
    'name': 'fallOutBottom',
    'before': {
      'values': {
        'transformOrigin': '50% 100% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'rotationX': '90',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {},
    },
    '_steps_idx': 1,
  },
  'exit.fallOutTop': {
    'name': 'fallOutTop',
    'before': {
      'values': {
        'transformOrigin': '50% 0% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'rotationX': '-90',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {},
    },
    '_steps_idx': 1,
  },
  'exit.fallOutBounce': {
    'name': 'fallOutBounce',
    'before': {
      'values': {
        'transformOrigin': '50% 100% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Bounce.easeOut', 'rotationX': '90',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {},
    },
    '_steps_idx': 1,
  },
  'exit.flipX': {
    'name': 'flipX',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Back.easeIn', 'rotationY': '90',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {},
    },
    '_steps_idx': 1,
  },
  'exit.flipY': {
    'name': 'flipY',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Back.easeIn', 'rotationX': '90',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {},
    },
    '_steps_idx': 1,
  },
  'exit.zoomIn': {
    'name': 'zoomIn',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'scaleX': 3, 'scaleY': 3, 'autoAlpha': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'scaleX': 1, 'scaleY': 1,
      },
    },
    '_steps_idx': 1,
  },
  'exit.zoomOut': {
    'name': 'zoomOut',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'scaleX': 0, 'scaleY': 0, 'autoAlpha': '0',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'scaleX': 1, 'scaleY': 1,
      },
    },
    '_steps_idx': 1,
  },
  'exit.zoomInRotate': {
    'name': 'zoomInRotate',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'scaleX': 3, 'scaleY': 3, 'autoAlpha': '0', 'rotationZ': '360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'scaleX': 1, 'scaleY': 1,
      },
    },
    '_steps_idx': 1,
  },
  'exit.zoomOutRotate': {
    'name': 'zoomOutRotate',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power2.easeIn', 'scaleX': 0, 'scaleY': 0, 'autoAlpha': '0', 'rotationZ': '360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'scaleX': 1, 'scaleY': 1,
      },
    },
    '_steps_idx': 1,
  },
  'exit.gravityLeft': {
    'name': 'gravityLeft',
    'before': {
      'values': {
        'transformOrigin': '0% 0% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '120', 'ease': 'Power2.easeInOut',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'y': 1000, 'x': 200, 'rotationZ': '50', 'autoAlpha': 0, 'ease': 'Power2.easeIn',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {
      'values': {
        'x': 0, 'y': 0, 'rotationZ': '0',
      },
    },
  },
  'exit.gravityRight': {
    'name': 'gravityRight',
    'before': {
      'values': {
        'transformOrigin': '100% 0% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '-120', 'ease': 'Power2.easeInOut',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'y': 1000, 'x': -200, 'rotationZ': '-50', 'autoAlpha': 0, 'ease': 'Power2.easeIn',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {
      'values': {
        'x': 0, 'y': 0, 'rotationZ': '0',
      },
    },
  },
  'exit.skewOut': {
    'name': 'skewOut',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'start': 0,
      'end': 1,
      'values': {
        'autoAlpha': 0, 'x': 0, 'y': 0, 'rotationX': 0, 'rotationY': 0, 'rotationZ': 0, 'scaleX': 0.42, 'scaleY': 0.42, 'skewX': -75.3, 'skewY': -1.41, 'ease': 'Back.easeIn',
      },
      'time': 1,
    },
    ],
    'after': {},
  },
  'exit.scaleSlideLeft': {
    'name': 'scaleSlideLeft',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.63,
      'values': {
        'scaleX': 0.5, 'scaleY': 0.5, 'ease': 'Back.easeInOut',
      },
      'time': 0.63,
    },
    {
      'start': 0.5,
      'end': 1,
      'values': {
        'autoAlpha': '0', 'x': -500, 'ease': 'Back.easeIn',
      },
      'time': 0.5,
    },
    ],
    'after': {
      'values': {
        'x': 0, 'scaleX': 1, 'scaleY': 1,
      },
    },
  },
  'exit.scaleSlideRight': {
    'name': 'scaleSlideRight',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.63,
      'values': {
        'scaleX': 0.5, 'scaleY': 0.5, 'ease': 'Back.easeInOut',
      },
      'time': 0.63,
    },
    {
      'start': 0.5,
      'end': 1,
      'values': {
        'autoAlpha': '0', 'x': 500, 'ease': 'Back.easeIn',
      },
      'time': 0.5,
    },
    ],
    'after': {
      'values': {
        'x': 0, 'scaleX': 1, 'scaleY': 1,
      },
    },
  },
  'exit.scaleH': {
    'name': 'scaleH',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power3.easeOut', 'scaleX': 3, 'scaleY': 0,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {},
    },
    '_steps_idx': 1,
  },
  'exit.scaleV': {
    'name': 'scaleV',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power3.easeOut', 'scaleX': 0, 'scaleY': 3,
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {},
    },
    '_steps_idx': 1,
  },
  'exit.windScattered': {
    'name': 'windScattered',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'start': 0,
      'end': 1,
      'values': {
        'autoAlpha': 0, 'x': 133, 'y': -191, 'rotationX': -180, 'rotationY': -180, 'rotationZ': -540, 'scaleX': 0, 'scaleY': 0, 'ease': 'Expo.easeInOut',
      },
      'time': 1,
    },
    ],
    'after': {},
  },
  'exit.windScatteredAlternative': {
    'name': 'windScatteredAlternative',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'start': 0,
      'end': 1,
      'values': {
        'autoAlpha': 0, 'x': 43, 'y': -253, 'rotationX': -180, 'rotationY': -180, 'rotationZ': -180, 'scaleX': 0, 'scaleY': 1, 'ease': 'Back.easeInOut',
      },
      'time': 1,
    },
    ],
    'after': {},
  },
  'exit.windScatteredDelay': {
    'name': 'windScatteredDelay',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.65,
      'values': {
        'x': -142, 'y': -18, 'rotationX': -180, 'rotationY': -540, 'rotationZ': -540, 'scaleX': 0.62, 'scaleY': 0.62, 'ease': 'Expo.easeIn',
      },
      'time': 0.65,
    },
    {
      'start': 0.13,
      'end': 1,
      'values': {
        'autoAlpha': 0, 'x': 98, 'y': -284, 'rotationX': 180, 'rotationY': -540, 'rotationZ': -540, 'scaleX': 0, 'scaleY': 1, 'ease': 'Quad.easeInOut',
      },
      'time': 0.87,
    },
    ],
    'after': {},
  },
  'exit.rotateTwister': {
    'name': 'rotateTwister',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.54,
      'values': {
        'x': -130, 'y': 11, 'rotationX': -180, 'rotationY': -180, 'rotationZ': -180, 'scaleX': 0.98, 'scaleY': 0.98, 'ease': 'Back.easeIn',
      },
      'time': 0.54,
    },
    {
      'start': 0.21,
      'end': 1,
      'values': {
        'autoAlpha': 0, 'x': -132, 'y': 178, 'rotationX': -180, 'rotationY': -180, 'rotationZ': -180, 'scaleX': 1, 'scaleY': 0, 'ease': 'Quad.easeInOut',
      },
      'time': 0.79,
    },
    ],
    'after': {},
  },
  'exit.rotateTwisterAlternative': {
    'name': 'rotateTwisterAlternative',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'start': 0,
      'end': 0.77,
      'values': {
        'x': -240, 'y': 117, 'rotationX': -180, 'rotationY': -180, 'rotationZ': -180, 'scaleX': 0.75, 'scaleY': 0.75, 'ease': 'Quint.easeIn',
      },
      'time': 0.77,
    },
    {
      'start': 0.06,
      'end': 1,
      'values': {
        'autoAlpha': 0, 'x': -145, 'y': 9, 'rotationX': 180, 'rotationY': 180, 'rotationZ': -540, 'scaleX': 1, 'scaleY': 1, 'ease': 'Back.easeInOut',
      },
      'time': 0.94,
    },
    ],
    'after': {},
  },
  'loop.shake': {
    'name': 'shake',
    'before': {
      'values': {
        'x': 15, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'x': -15, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'x': 15, 'ease': 'Power1.easeInOut',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'loop.shakeRotate': {
    'name': 'shakeRotate',
    'before': {
      'values': {
        'x': 15, 'rotationZ': '2', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'x': -15, 'rotationZ': -2, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'x': 15, 'rotationZ': 2, 'ease': 'Power1.easeInOut',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'loop.shakeUpDown': {
    'name': 'shakeUpDown',
    'before': {
      'values': {
        'y': -10, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power1.easeInOut', 'y': 10,
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'ease': 'Power1.easeInOut', 'y': -10,
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
    '_steps_idx': 2,
  },
  'loop.pulse': {
    'name': 'pulse',
    'before': {
      'values': {
        'scaleX': 0.95, 'scaleY': 0.95, 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'scaleX': 1.05, 'scaleY': 1.05, 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'scaleX': 0.95, 'scaleY': 0.95, 'ease': 'Power1.easeInOut',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'loop.pulseFade': {
    'name': 'pulseFade',
    'before': {
      'values': {
        'scaleX': 0.95, 'scaleY': 0.95, 'autoAlpha': '0.3', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'scaleX': 1.05, 'scaleY': 1.05, 'ease': 'Power1.easeInOut', 'autoAlpha': '1',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'scaleX': 0.95, 'scaleY': 0.95, 'ease': 'Power1.easeInOut', 'autoAlpha': '0.3',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'loop.flash': {
    'name': 'flash',
    'before': {
      'values': {
        'autoAlpha': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'autoAlpha': '1', 'ease': 'Power1.easeIn',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'autoAlpha': '0', 'ease': 'Power1.easeOut',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'loop.wobble': {
    'name': 'wobble',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px', 'rotationZ': '-5',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '5', 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'rotationZ': '-5', 'ease': 'Power1.easeInOut',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'loop.wobbleY': {
    'name': 'wobbleY',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px', 'rotationY': '-20',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power1.easeInOut', 'rotationY': '20',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'ease': 'Power1.easeInOut', 'rotationY': '-20',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'loop.wobbleX': {
    'name': 'wobbleX',
    'before': {
      'values': {
        'transformOrigin': '50% 50% 0px', 'rotationX': '-20',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Power1.easeInOut', 'rotationX': '20',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'ease': 'Power1.easeInOut', 'rotationX': '-20',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'loop.dangleUp': {
    'name': 'dangleUp',
    'before': {
      'values': {
        'transformOrigin': '50% 100% 0px', 'rotationZ': '-5',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '5', 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'rotationZ': '-5', 'ease': 'Power1.easeInOut',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'loop.dangleDown': {
    'name': 'dangleDown',
    'before': {
      'values': {
        'transformOrigin': '50% 0% 0px', 'rotationZ': '-5',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '5', 'ease': 'Power1.easeInOut',
      },
      'start': 0,
      'end': 0.5,
      'time': 0.5,
    },
    {
      'values': {
        'rotationZ': '-5', 'ease': 'Power1.easeInOut',
      },
      'start': 0.5,
      'end': 1,
      'time': 0.5,
    },
    ],
    'after': {},
  },
  'loop.rotate': {
    'name': 'rotate',
    'before': {
      'values': {
        'rotationZ': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '360', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'loop.rotateBack': {
    'name': 'rotateBack',
    'before': {
      'values': {
        'rotationZ': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '-360', 'ease': 'Linear.easeNone',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {},
  },
  'loop.rotateY': {
    'name': 'rotateY',
    'before': {
      'values': {
        'rotationY': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'rotationY': '360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'rotationZ': '0',
      },
    },
  },
  'loop.rotateYBack': {
    'name': 'rotateYBack',
    'before': {
      'values': {
        'rotationY': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'rotationY': '-360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'rotationZ': '0',
      },
    },
  },
  'loop.rotateX': {
    'name': 'rotateX',
    'before': {
      'values': {
        'rotationX': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'rotationX': '-360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'rotationZ': '0',
      },
    },
  },
  'loop.rotateXBack': {
    'name': 'rotateXBack',
    'before': {
      'values': {
        'rotationX': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'ease': 'Linear.easeNone', 'rotationX': '360',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'rotationZ': '0',
      },
    },
  },
  'loop.rotateXYZ': {
    'name': 'rotateXYZ',
    'before': {
      'values': {
        'rotationZ': '0', 'rotationX': '0', 'rotationY': '0', 'transformOrigin': '50% 50% 0px',
      },
    },
    'steps': [{
      'values': {
        'rotationZ': '360', 'ease': 'Linear.easeNone', 'rotationY': '720', 'rotationX': '1080',
      },
      'start': 0,
      'end': 1,
      'time': 1,
    },
    ],
    'after': {
      'values': {
        'rotationZ': '0',
      },
    },
  },
};
