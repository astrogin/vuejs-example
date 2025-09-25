import {COMMON_DATA} from '../common-data.js';
import {DEFAULT_WRAPPER_CONFIG} from '../grid/wrapper.js';

export const DEFAULT_BUTTON_CONFIG = {
  'wrapper': DEFAULT_WRAPPER_CONFIG,
  'action': COMMON_DATA['action'],
  'animation': COMMON_DATA['animation'],
  'tools': [
    'shape',
    'image',
    'text',
    'action',
    'container',
    'copy',
    'remove',
  ],
  'align': 'center',
  'margin-top': 0,
  'margin-bottom': 0,
  'padding-top': 0,
  'padding-bottom': 0,
  'padding-left': 0,
  'padding-right': 0,
  'color-alpha': 0,
  'display': 'inline-block',
  'width': 100,
  'text-align': 'center',
  'text': {
    'proportionsText': false,
    'opacity': 1,
    'line-height': 100,
    'letter-spacing': 0,
    'text-align': 'center',
    'text-decoration': 'none',
    'font-family': 'UltimaPro-Regular',
    'font-style': 'normal',
    'font-weight': 900,
    'text-transform': 'uppercase',
    'font-size': 14,
    'color': '#ffffff',
    'hover': {
      'font-weight': 900,
      'color': '#ffffff',
    },
  },
  'container': {
    'width': 100,
    'width-type': '%',
    'opacity': 1,
    'align': 'center',
    'margin-top': 0,
    'margin-right': 0,
    'margin-bottom': 0,
    'margin-left': 0,
    'padding-lock': false,
    'padding-top-bottom': 20,
    'padding-top': 20,
    'padding-left-right': 0,
    'padding-right': 0,
    'padding-bottom': 20,
    'padding-left': 0,
    'color-alpha': 0,
    'background': {
      'type': 'color',
      'color': '#000000',
      'gradient_color_first': '#ffffff',
      'gradient_color_second': '#ffffff',
      'gradient_color_direction': 'horizontal',
      'image': '',
    },
    'hover': {
      'color-alpha': 0,
      'background': {
        'type': 'color',
        'color': '#000000',
        'gradient_color_first': '#ffffff',
        'gradient_color_second': '#ffffff',
        'gradient_color_direction': 'horizontal',
        'image': '',
      },
      'border-style': 'solid',
      'border-color': '#59ba37',
      'border-width': {
        'all': 0,
      },
      'box-shadow': {
        ...COMMON_DATA['box-shadow'],
        'color': '#efefef',
      },
    },
    'border-width': {
      'all': 0,
    },
    'box-shadow': {
      ...COMMON_DATA['box-shadow'],
      'color': '#efefef',
    },
    'border-style': 'solid',
    'border-color': '#59ba37',
    'border-radius': {
      'all': 5,
    },
  },
  'icon': {
    'color': '#fff',
    'align': 'left',
    'font-size-type': 'same',
    'font-size': 16,
    'margin': 5,
    'class': '',
    'hover': {
      'color': '#fff',
    },
  },
  'settings': {
    'text': 'Button',
  },
  /* "cards": {
     "show": 'true',
     "position": "outside",
     "size": 65,
     "margin-top": 10,
     "space": 2,
     "items": [{
       "id": "visa",
       "name": "Visa",
       'base64': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABECAMAAABNjhAXAAACalBMVEUAAAAAAAAAAAD5+fk9PT1jY2O3t7f5+fn5+fna2trc3Nzn5+fo6Oju7u7w8PDw8PD5+fnz8/P5+fn5+fn5+fn39/f5+fn5+fn5+fkAV6ABV58CWKEDWaEEWqEFWqIGW6IHW6IJXaMKXaMLXqQMX6QOYKUPYaUQYaYRYqYSYqYTY6cUZKcVZKcVZagWZqgXZqgZaKkbaaocaaodaqoea6skb60mcK4ncK4oca4pcq8qcq8rc68sZ48sb6UudbAvdbExd7Eyd7IzeLI2erM4e7Q5fLQ6fLU8frU+f7Y+gLZCgrhEg7hFhLlGhblHhblIhrpLiLtMibtNibxOirxPirxQi71SjL1Vh6pYkL9ZkcBbksBdk8FglcJhlsNil8NkmMRomsVom8VrncZsnsdtnsdun8dvn8hwoMhxochyocl0o8p2pMp3pct4pct8qMx/iHR/qs2Frc+Hr9CIr9GMstKQtNORkG2RtdSSttSVuNWWudaYutaZu9eau9ebvNecpJedvdievtmglGigv9mhwNqiwNqqxt2sx92vyd6yy+Czy+C0zOC2zeG4zuK60OK70OO/1OTA1OXB1eXC1eXD1ubE1+bF1+fG2OfI2ejK2+jM3OnRpE3S4OvV4ezW4uzX4+3a5e7b5e7c5u/dqEnf6PDi6vHk7PLl7PLm7fLn7vPo7vPp7/Pq7/Tr8PTsy5Hs8fTt8fXu8vXv8/bw8/bz9ff09vf19vj29/j3+Pj4qSX4+Pn50pH505P547355L/56Mv58+n59e/59vD5+fj5+fn6phr6qyb6qyj6sTf6wF/6wWP6xW76yXf6y36AQTN+AAAAGXRSTlMADxogISZLUmR4fqCitL7CxdDR2u/w/P3+dZDx2wAAAs9JREFUWMPt1umfV1McwPFf9j07n34zWsjQDGVUsjRZWg7S5GZrEVJkJCNGZNokYShJatBqaBmRaZBKhc+1+588uLcxPeI8+D3wet3vo3vu+Z77vvest1Q67UIrGeeeWDrVCscFpfMrTVi6pPKEBVEQBVEQBVEQBVEQ/0r8+VsWfxzJyjuTJEmSz5yWJMmUb1R3tTQOrWbATQ+vzTLaH0mSJNn234mfjvz1c5qmafrLj6q2AIx3D8Bw1YWDyaNJ1Y4rAHgtqqN+OPhdmqbpYVVvBVjpOoBG9Ul6YpmqT2SFWZFj8eBHaZoeUv0Q4JpuWwHmalv2wCFDq2CjaldNdueOSGJBvxfT9HfV2QDzdA7AEp0E8ECHdr8zo0v15fyT+nfHEe3wbPqr+nUtUN6uEwHWax3Ahl6pNwPX5pUxxIE6eDU9qq8DJGo9wB4dDBA6ejJXAywCaIlcFw9Bv0++18kAb+tegHr1bgAun9+ZJ04B6vfXAlMjicXALV/4aTUw4oB+ADBRXX9Z1vU1r6i6tQw84yRgRCTRAbDU5wFeUJcAzFFdNSgf38dUnwLY5HyA3ZEbyChgtDcCgzrVuQCtqm6+NzdWaNdVwAR9E6AtkpgF8BbATNVGgHV53XvjABibz9hW3QHQHEm8AXADQLvqcIDPj1XunwEwJJuxjGxoaCjnaz+G2JsPK+NUvwIYpseWVxvASNfQO2pjN/MJ//S4bgS4Sxfe9tJWtf12gOnefxzBlkiiOWtW1626DOBxfRQYeN2VAJQ3bK86nlgZSbyfNZunahPAIg29Htic3X1a1a6q7B2iiG9rAMrZSTMZ4F2t7QHqlrvvaoCPs/Qx2RSLO1ibQghhdnY9LYQQOnVt053Dqhlw/X2tX+qaEEKYnmc/F0K4p/gDKYiCKIiCKIiC+P8TF1WeOLPSwsWlk8+rrHDpGaU+J51+dt+KxTlnnXLC39oIH5jwXTTjAAAAAElFTkSuQmCC',
       "active": true
     }, {
       "id": "mastercard",
       "name": "Mastercard",
       'base64': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGMAAABHCAMAAAAk2AmHAAACTFBMVEUAAAAAAABCZdZCZdYAAAAAAAAAAABCZdYQGTQaKFVCZdYyTaNCZdZCZdYwSp1CZdZCZdZCZdY6WLs6Wbw+X8lCZdZAYtA/Yc49Xsc+Xsg/Yc1AYc5AYc5CZdZAY9FCZdZCZdZCZdZBZNRCZdZCZdZCZdZCZdZDZdVEZNREZtRFZNRFZtRGY9JGZ9NHZ9JJYtBJaNFKYtBLadBMYc5NYc1PYMtRbMtSbMtTXshTbcpUXsdXXcRXbsdYXMNYXMRacMVbcMRgWb1gc8BiWLtkWLlmdb1pVrVqVbVrWLRseLhvU7FwebVyerRzUq1ze7N1fLJ2fLF6fq58TqZ8f619f6yBgamCTKGCgqiES5+Gg6aHSpyHSp2IhKSIhKWLhaONhqGOh6CPR5aQiJ+TiZ2UiZyWRJCZQ46cjZafQIifQYmlkZCoPYGoko6pPYCpk42rPH6tlYqvOnuwOnuxloeyOXm0mIW1OHa1Unu1mIW3N3S5NnO5moG5moK7NnG+NG/AnX3BnXzFMmnHMWjLL2TNo3TPpHLTLF3Tpm/ULFzVLFzWp23Xp2zYqGzaKljaqWrcqmneKFTeqmjeq2ffq2fhrGXiJlHjRlTkJk/lJU7nrmHpJEvpr2DqI0rrI0nsI0nssV3vIUbwIUXwdVHwmVfxIETyIEPztFj0H0L0IEL1H0H1I0H1JEH1JkL1tFf2MEP3O0T3QET4R0X4Tkb4U0b4tlX5VUb5XEf6Z0j6t1T7ekr7qFD7r1L7t1P8kUz9nk79uFL+uFH+uVH/tFD/uVAabNdaAAAAJnRSTlMABAkKDQ8aHyEmJzY6REtSYmR4fYWRmpygorS+wsXR0drv8Pz9/gcYgUoAAAIuSURBVFjD7dfXV9MxFMDxiwucIO4NKqG0jooVXFUciANR3MgSFRco7oEK4laG4lZAq4AYJyrgqjP/mA+IlvYm59xfzRP5Pt6Xz8n5jSQAAH3666tfNwCA0DFMZ9EDAbpHMc2FQ4Rugo2DIdqNiTBUu8FgmDGMYQxjGKPrGVNX5hcVH92bl2LrPJ+bsedU6cnCrKSgjSUnPPxP9wrcf8eTc8tFR9XbnMEY7hLuW0PBtPb5uhrh26Ns68aaOu7X9UWMsSlHhH+l8RaNvCYe0MPlzHlBBFaRYMnYgBCc1y49L7CuOi0Yix9ztCcC7zjdsF/EiTs/JIZYTTYycYLXywhxI5ZoxFbiRLOQl040UiTL+KQwzhCN3RLjs8J45aAZZ3HitVCVTDNu48ZbpbGeZnhw473S2EozmnCjVWlspxkPcOOd0sihGZdx443SSKMZh3HjxS8F8TORZmySfB9fFcY14jfokrxYbQpjJ/WfeAA3Xn6REi2zqIZbspAPUmMffY/agRvPv0mImni6YSvDkWMtKOFdZmU/d13BiGJb2keE+L7R2rlkxrlA4qCdsdSngc97rdXzlX1XY2ehbjNjjLH5l/yIqoVBnEUXnH72T/AUze7YiTNu+Qj3tziCO1PPyS+r5ZzzuyWZLt/9fsX+aq8Qwnvz0Kq4/3E3mD5v5iRkHJeQlOgwdxxjGMMYxuiaxmDtxHjoO0G3MRx6DIrRS4ztDSG9BowYNVpbIyPDev4G3Rzmm8+7rlAAAAAASUVORK5CYII=',
       "active": true
     }, {
       "id": "paypal",
       "name": "Paypal",
       'base64': 'data:image/png;base64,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',
       "active": true
     }, {
       "id": "amex",
       "name": "American Express",
       'base64': 'data:image/png;base64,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',
       "active": true
     }, {
       "id": "discover",
       "name": "Discover",
       'base64': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABECAMAAABJe8AqAAAB+FBMVEUAAAAAAAAAAACQTBOUTxT2xZv2xpy6lXW3k3Poex/oex/47OHv4tXv5Nnv2sbvrnbxw5zwnFP0383xgCLztH7159rzsHb01LryiC3ygSH13MbygSH29PH28+/29fL49/TyizP0u4n138r14M7zgSH0wJT1w5j49/T0pWP39vP49/TzgSHzjDT0oFn238r22L324s/38ez0mUzzhCf0mEv1sXf1tH31tX/20LDzgSHzgiPzhyz2vIr3zKj39PD39fL469/48+70gyP2wZT48+70giH0iS31l0b2x57469/49vP49/T0giH1nlX1oFj1p2T2wZT3y6b328L49PD49/QsGAdDNStXS0NoXlh3b2mGf3qUjomhm5etqKW5tbHEwb7PzMna19Xk4uDu7ev0giH0gyP0hCT0hCX0hSf0hij0iCv0iC30iS70iTT0ii/0ijD0ijf0jDP0jTb0jz31kTz1lkX1mEn1nFX1nVH1nlT1n1X1oVr1o2f1pWD1qHX1q2v1roH2r3L2snf2snj2s3r2tX72toD2t4H2uYX2uob2vYv2v5D2wZP2wZT2xab2xp32zbX3y6b3z6330bH31bf31rj31rn31sH317v33Mz34c735dT35tf359j359n46dv469/47uT48en48uz49PD49fL49vP49/Vr/YdGAAAAVXRSTlMAERM4OEBDTk+ts7/AxMvO19jg5eXm6enq6+zt7e7u8PHx8fHy8vLy8/P09vb29/j4+Pn6+vr6+vr7+/v7+/v7+/v8/Pz9/f39/f39/v7+/v7+/v7+EdadJwAAAuRJREFUWMPtlfdz0zAUx81oGWHvXXbYe5W9wiyroNhKbEexVaDsllVm2VA2lL0pUP2bPEmO4+SSNMvccefvD7ai8T56y1GUmlCY+aRwqEZRauuYj6qrVULMV4WUsL+AeQrzWQEgAASAABAAAkAACAD/HwBzxRNirGMdniSGkKZbMLJ1DUWxacPw461z9PTNlzCKY0NsjsFbF6cxYyZ/xcTObACSwnwNI9ibkBMmY8moGEVh5TmVug63EBMsiVACDggxZsiBZucCxEkiDmspAEYqIWYMfqooahKiw4Xf05Qud4PlJHM4GGkEJACEe27kAvBJg98nBdDliincEDrvAugj4OqCHncOMHnetZUTYCN3P7+H8DQuDnG9S9unx3/oSGXMcm7EPUg6ALsAgGny8vCwIPJRg3mux257APSFiJEhMiFzgAXA0CGkVhEAZmGZrjTgihdwX8RI4x5nAEBqkuUFIG9IOcLg2Xb23PACOiC/GkSIsMwcGFgUSv4km96gcIdgzvH4sRfQySvUkPCMJENsjTwAC9bV1H7edDavEbilBoRkgn07lrZ/4TevIE2WWmYVGbKAczeaCJ/Y70wQt3tg7plrv+mD6AHHlLfRhN9aHgCWhSk9EC1JRCeoyKmop03S/tm3ThfL9GQBYF4v5mNnEXdoE6f5vz64eKql7cnP4P8gAPwjQNcuXwGf7pyg/gG2b2jjDekXYMnKHbLjfQHs3rbT/WRVH9B1aH+T55teZcCfN+3NNEPVBHQ33muh2aoaYO/0Va00h6oD2DRi1IIIpT4BJg8ZOq6e5lOFgCOjhw0fOT9CqS+ApWPHTK2PNNCCKhewccK0ZWsjtGeVA9gzY9bC5Q20OJUKOLxo9px1tASVAtiyeP2+ZlqiigVsXrN6xVZahpS5Pdr+1XjwQCstUzOVwQW/Lp9f3b10lFaggUq/KXmMf3n98OpJWqEm9lV69x80Kdv2986Oa2do5Ro/oE+vvyZCCBtNRtlJAAAAAElFTkSuQmCC',
       "active": true
     }, {
       "id": "maestro",
       "name": "Maestro",
       'base64': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABECAMAAABJe8AqAAABZVBMVEUAAAAzUqozUqozUqozUqozUqozUqozUqozUqoor+kosesosusos+wpp+QpqOQpregqoN8qoeAqouAqo+EqpOIqpeIqpuMqsusrlNcrldcrldgrl9krmNorot8si9EsjNIsjdIsktUsk9Ysod8tidAtitAuesUue8YufMYufccufsguf8gwreUxX7MxY7YxZLYxZbcxZ7gyV60yW7AyXLEyXbEyXbIyXrIzUqozVawzVq02qeE4p985UKc7UKU7UKY8UKVHTZ9ITJ5ITZ9JTJ5KTJ5LTJ1OS5xYSJZZSJVdR5NeR5N4eamAc6KBc6KFPH6HPHyJO3uMO3qfXYmiNW6iW4ajNW2kNG2oM2uqM2q1MGS2MGO3L2K4L2K6L2G9Ll+/LV7LLVnQKVXQLFfRKFTVNlzWJ1LXJ1HZJlDaJk/aJlDdJU7eMFTgJU3nKUzqIkftIUXxIkTyIEPzH0LzIEL0H0H1H0Frz3bJAAAACXRSTlMAJScore/x8vOThETtAAAB20lEQVRYw+2Z11MCMRCHI56gEkQUK1bsvYGcBUVFQLF3bFhBRVEp+fstMwwIG2b2NC9Ovsd9+H2zyeSyd0dIiaJXBaFXSgjRlakCKdMRRRWKQvRiBeVEFYwUSIEUSIEU/AuBo89uNVNzbWfvVG55afs0+speH862l34lGGsy0gxG+2imHLhIsQyp84BmwUxPNv5b0T3zVXYfJFkuySO3NoHDQvOpdqjqyg3L525Fi8BpooXUO5djrJDYMl4wa6EQXdcM4m4RLeihMJuggB1jBeNGOD8J57PkGlLQzGmA8bjECZycBj5peIZb8KIE/ZTPPtzCDkrQiF0hxi5Qgjq84AklqCiyRMOw4A0loMXgtPAnHRRZIlwH9XjBI0rAO2dzn2ygThpHMFBkCw5hwS5K4OKd5Hg8/g6fZB/uWWTDbkIY+bCb4G3C/D2Yn17H3gftHMMW3MAJ/kazgvmtt2B+dAF/J09XAflVTu8LkP+yqmWqcNUW5Ne4VNUXKciP+LTNRZMdeflt33ORJ5T+ub8hj+bJbqIlZ+yyjWfKwausIn0V/NVsOjJkM1XSClPj4HRu2b8XjiVYIhbe88v3AymQAimQgn8hEP5xXPjn/VKxPyhKCdEpBlHxBkVHPgBuGbilmMtIdgAAAABJRU5ErkJggg==',
       "active": false
     }, {
       "id": "stripe",
       "name": "Stripe",
       'base64': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABECAMAAABJe8AqAAABxVBMVEUAAAAAAAA5gMo5gcopWpApW5ErX5c5i8w5jc47k9c8ndw8nt09oN49ouA9o+E9o+I9pOI9ouA+qOU/qOVAqeVBqeVCquZDquZEq+ZFq+ZGrOZHrOZIrOZJredKredLrudMrudPsOdRsehSsehTsuhUsuhVs+hWs+hXs+hYtOhZtOlbtelcteletulft+lgt+piuOpjuepkuepluepluupnuutou+tpu+trvOtsvetvvuxwv+xxv+xzwOx0wex1wex3wu14wu16w+17w+17xO19xO1+xe6Axu6Cx+6FyO+GyO+Hye+My/CPzfCQzfCRzvCSzvCUz/GW0PGX0PGY0fGZ0fGa0fGa0vGd0/Kh1fKk1vOl1vOm1/Oo2POp2POq2fSt2vSv2/Sw2/Sw3PSx3PSy3PWz3fW33/W43/W+4vbA4/fE5PfF5ffI5vjJ5vjK5/jL5/jM6PjN6PjO6fjP6vnR6vnU7PnY7vra7vrb7/rd8Prf8fvh8vvk8/vl8/zo9Pzo9fzp9fzr9vzs9vzt9/3u9/3v+P3w+P3x+f3y+f3z+v30+v32+/73+/73/P74/P75/P76/f77/f78/v/9/v/+///////6bnw5AAAAEXRSTlMAEUVIVFVV4+Xl/v7+/v7+/uaM7SkAAAJFSURBVFjD7dZZUxNBFIbhARSIosQvQwAFRSUSRKOiUVxQEVcUF9wQN8B9N4rGBTcSkM2EQHh/rxcJGCIUY1WmyirmXPSc6uk6z0X3mR7DyHe5ZVO4XfmGUVAqG6O0wHDJ1nAZbnsBtyGbwwEcwAEcwAEc4P8EWqIDLbYCgzCUS6D64Pn7tgJdwJyJwwORo7kEnmcDOdpkb2C335Skr5lAlW/OorJAwJzJNzVuNa0DVd3jQOzp9r1DANAtoLczgQSkxrtnBiF6TJJ0/BMQveSxCHhepcrS3J5OzgmITJMJjAKQ3COpfTq17I5FYD+Q7B+C2t400KR0kgFADOCZtC0Bo4+iMN1oDbgIdEo7ujRTL/Wcev8iE2j1dAIJr+4BbWoGeqwBZ4GR6zVSFhD8M5Eaa5JAg74APnmT8MEasHkCIP7QlwVUZwP6CTSZAKFQaGreFpz3FJ0YB2A4sBjwHWiqZjbGrPZB7e1hgDeLAb+AgAnwMRwOh8N91jt5bUcSEqlK5kLATiBRoW/Arn/p5ODbUxu0bgzi0iRw+sC8QHnlS6BPegy8rpEarvqtAW2QjMSAkNSfcfyzgIk4wEkpmAQYjUGrNeBmessm9klXFgYAeOKR1JHuZK5ZA/y3PidhKhSUZN4Ymd2LLCAOkctlkqQj7yaBHz11lje5sq6+Mp2avvqKv94DeP0ZH9fyLfXrc3npY/maWLLAgwuHNjp/dg7gAA7gAA6wpIBV9tZfbRTbCxQbhSV21i8pNPKWF61YY1OsLFqW9xuzqt0uWEBwnAAAAABJRU5ErkJggg==',
       "active": false
     }]
   }*/
};
