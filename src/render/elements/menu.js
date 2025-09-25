import {
  getInlineStyles,
  styleObjectToString,
  getBackground,
  getWidth,
} from 'utils/utils';
import _values from 'lodash.values';

const MENU_RENDER = {
  getMenuStyles(settings, id) {
    let styles = '<style type="text/css">';
    const ddId = `ig_dd_${id}`;

    styles += '.box-menu { '
      + `box-shadow: ${_values(getInlineStyles({ 'box-shadow': settings.container['box-shadow'] }))};`
      + `opacity:${settings.opacity};`
      // 'height:' +settings.container['height'] + 'px;' +
      + `${styleObjectToString(getBackground(settings.container.background))}`
      + `${styleObjectToString(getWidth(settings.container.width))}`
      + ' } ';


    styles += `#${ddId} > li > span { `
      + `font-size:${settings.item.default['font-size']}px;`
      + `line-height:${settings.item.default['line-height']}px;`
      + `margin-left:${settings.item.default['margin-left']}px;`
      + `padding-left:${settings.item.default['padding-left']}px;`
      + `padding-right:${settings.item.default['padding-right']}px;`
      + `padding-top:${settings.item.default['padding-top']}px;`
      + `padding-bottom:${settings.item.default['padding-bottom']}px;`
      + `letter-spacing:${settings.item.default['letter-spacing']}px;`
      + `font-family:"${settings.item.default['font-family']}";`
      + `color:${settings.item.default.color} !important;`
      + `font-weight:${settings.item.default['font-weight']};`
      + `font-style:${settings.item.default['font-style']};`
      + `text-decoration:${settings.item.default['text-decoration']};`
      + `text-transform:${settings.item.default['text-transform']};`
      + `border-style:${settings.item.default['border-style']};`
      + `border-color:${settings.item.default['border-color']};`
      + `text-shadow:${_values(getInlineStyles({ 'text-shadow': settings.item.default['text-shadow'] }))};`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.item.default['box-shadow'] }))};`
      + `border-width:${_values(getInlineStyles({ 'border-width': settings.item.default['border-width'] }))};`
      + `border-radius:${_values(getInlineStyles({ 'border-radius': settings.item.default['border-radius'] }))};`
      + `${styleObjectToString(getBackground(settings.item.default.background))};`
      + ' } ';

    styles += `#${ddId} li a { `
      + `color:${settings.item.default.color} !important;`
      + ' } ';

    styles += `#${ddId} li span:hover { `
      + `color:${settings.item.hover.color} !important;`
      + `font-weight:${settings.item.hover['font-weight']};`
      + `font-style:${settings.item.hover['font-style']};`
      + `text-decoration:${settings.item.hover['text-decoration']};`
      // 'text-transform:' + settings.item.hover['text-transform'] + ';' +
      + `border-style:${settings.item.hover['border-style']};`
      + `border-color:${settings.item.hover['border-color']};`
      + `text-shadow:${_values(getInlineStyles({ 'text-shadow': settings.item.hover['text-shadow'] }))};`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.item.hover['box-shadow'] }))};`
      + `border-width:${_values(getInlineStyles({ 'border-width': settings.item.hover['border-width'] }))};`
      + `border-radius:${_values(getInlineStyles({ 'border-radius': settings.item.hover['border-radius'] }))};`
      + `${styleObjectToString(getBackground(settings.item.hover.background))};`
      + ' } ';

    styles += `#${ddId} li a:hover { `
      + `color:${settings.item.hover.color} !important;`
      + ' } ';

    styles += `#${ddId} .dd-sub-ul { `
      + `padding-top:${settings.subitem['padding-top']}px;`
      + ' } ';

    styles += `#${ddId} .dd-sub > span { `
      + `white-space:${settings.subitem.default['white-space']};`
      + `font-size:${settings.subitem.default['font-size']}px;`
      + `line-height:${settings.subitem.default['line-height']}px;`
      + `font-style:${settings.subitem.default['font-style']};`
      + `text-decoration:${settings.subitem.default['text-decoration']};`
      + `margin-bottom:${settings.subitem.default['margin-bottom']}px;`
      + `margin-right:${settings.subitem.default['margin-right']}px;`
      + `margin-top:${settings.subitem.default['margin-top']}px;`
      + `padding-left:${settings.subitem.default['padding-left']}px;`
      + `padding-right:${settings.subitem.default['padding-right']}px;`
      + `padding-top:${settings.subitem.default['padding-top']}px;`
      + `padding-bottom:${settings.subitem.default['padding-bottom']}px;`
      + `letter-spacing:${settings.subitem.default['letter-spacing']}px;`
      + `font-family:"${settings.subitem.default['font-family']}";`
      + `color:${settings.subitem.default.color} !important;`
      + `font-weight:${settings.subitem.default['font-weight']};`
      + `text-transform:${settings.subitem.default['text-transform']};`
      + `text-align:${settings.subitem['text-align']};`
      + `border-style:${settings.subitem.default['border-style']};`
      + `border-color:${settings.subitem.default['border-color']};`
      + `cursor:${settings.subitem.default.cursor};`
      + `text-shadow:${_values(getInlineStyles({ 'text-shadow': settings.subitem.default['text-shadow'] }))};`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.subitem.default['box-shadow'] }))};`
      + `border-width:${_values(getInlineStyles({ 'border-width': settings.subitem.default['border-width'] }))};`
      + `border-radius:${_values(getInlineStyles({ 'border-radius': settings.subitem.default['border-radius'] }))};`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.subitem.container['box-shadow'] }))};`
      + `opacity:${settings.subitem.container.opacity};`
      + `${styleObjectToString(getWidth(settings.subitem.container.width))};`
      + `${styleObjectToString(getBackground(settings.subitem.container.background))};`
      + 'min-width: 100px;'
      + ' } ';

    styles += `#${ddId} .dd-sub span a{ `
      + `color:${settings.subitem.default.color} !important;`
      + ' } ';

    styles += `#${ddId} .dd-sub span:hover { `
      + `color:${settings.subitem.hover.color} !important;`
      + `font-weight:${settings.subitem.hover['font-weight']};`
      + `text-transform:${settings.subitem.hover['text-transform']};`
      + `border-style:${settings.subitem.hover['border-style']};`
      + `border-color:${settings.subitem.hover['border-color']};`
      + `text-shadow:${_values(getInlineStyles({ 'text-shadow': settings.subitem.hover['text-shadow'] }))};`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.subitem.hover['box-shadow'] }))};`
      + `border-width:${_values(getInlineStyles({ 'border-width': settings.subitem.hover['border-width'] }))};`
      + `border-radius:${_values(getInlineStyles({ 'border-radius': settings.subitem.hover['border-radius'] }))};`
      + `${styleObjectToString(getBackground(settings.subitem.hover.background))};`
      + ' } ';

    styles += `#${ddId} .dd-sub span:hover a{ `
      + `color:${settings.subitem.hover.color} !important;`
      + `text-decoration:${settings.subitem.hover['text-decoration']};`
      + `font-style:${settings.subitem.hover['font-style']};`
      + ' } ';

    return `${styles}</style>`;
  },
};

export default MENU_RENDER;
