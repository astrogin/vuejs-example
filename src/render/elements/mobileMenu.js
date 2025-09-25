import {
  textAlignToJustifyContent,
  styleObjectToString,
  getInlineStyles,
  getBackground,
  getHeight,
  getWidth,
} from 'utils/utils';
import _values from 'lodash.values';

const boxAlign = (settings) => {
  const contStyles = settings.style.container;
  if (contStyles.width.type === 'custom'
    && contStyles.align === 'right') {
    return 'right: 0;';
  }
  return 'left: 0;';
};

const openIconAlign = (settings, column) => {
  if (settings['text-align'] === 'inherit') {
    return textAlignToJustifyContent(column.settings.align);
  }
  return textAlignToJustifyContent(
    settings['text-align'],
  );
};

const closeIconStyles = (settings) => {
  switch (settings.style.navClose.position) {
    case 'top-left':
      return 'top: 30px; justify-content: flex-start';
    case 'top-right':
      return 'top: 30px; justify-content: flex-end';
    case 'bottom-center':
      return 'bottom: 30px; justify-content: center';
    default:
      return 'bottom: 30px; justify-content: center';
  }
};

const MOBILE_MENU_RENDER = {
  styles(settings, objId, column) {
    let styles = '<style type="text/css">';
    const id = `#component_id-${objId}`;

    styles += `${id} .mobnav-open-wrap { `
      + 'display: flex;'
      + `justify-content: ${openIconAlign(settings, column)};`
      + '}';

    styles += `${id} .mobnav-open { `
      + `${styleObjectToString(getBackground(settings.style.btn.background))};`
      + `color:${settings.style.btn.color};`
      + `padding:${settings.style.btn.padding}px;`
      + `width:${settings.style.btn.width}px;`
      + `height:${settings.style.btn.height}px;`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.style.btn['box-shadow'] }))};`
      + `border-style:${settings.style.btn['border-style']};`
      + `border-color:${settings.style.btn['border-color']};`
      + `border-width:${settings.style.btn['border-width'].all}px;`
      + `border-radius:${settings.style.btn['border-radius'].all}px; }`;

    styles += `${id} .mobnav-open div { `
      + `background-color:${settings.style.btn.color};`
      + `height:${settings.style.btn.thickness}px;`
      // 'margin:' + settings.style.btn['distance'] + 'px 0px' + ';' +
      + ' } ';

    styles += `${id} .mobnav-open:hover { `
      + `${styleObjectToString(getBackground(settings.style.btn.hover.background))};`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.style.btn.hover['box-shadow'] }))};`
      + `border-color:${settings.style.btn.hover['border-color']};`
      + `border-width:${settings.style.btn.hover['border-width'].all}px;`
      + ' } ';

    styles += `${id} .mobnav-open:hover div { `
      + `background-color:${settings.style.btn.hover.color};`
      // 'margin:' + settings.style.btn.hover['distance'] + 'px 0px' + ';' +
      + ' } ';

    styles += `${id} .mobnav { `
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.style.container['box-shadow'] }))};`
      + `${styleObjectToString(getHeight(settings.style.container.height))};`
      + `${styleObjectToString(getBackground(settings.style.container.background))};`
      + `width: ${getWidth(settings.style.container.width, true)};`
      + `text-align:${settings.style.container['text-align']};`
      + `background-size: cover;${boxAlign(settings)} } `;

    styles += `${id} .mobnav_inside { `
      + `padding-top:${settings.style.navInside['padding-top']}px;`
      + ' } ';

    styles += `${id} .mobnav-close > i { `
      + `color:${settings.style.navClose['arrow-color']};`
      + ' } ';

    styles += `${id} .mobnav_li_first a { `
      + `font-size:${settings.style.item['font-size']}px;`
      + `line-height:${settings.style.item['font-size']}px;`
      + `margin-top:${settings.style.item['margin-top']}px;`
      + `padding-left:${settings.style.item['padding-left']}px;`
      + `font-style:${settings.style.item['font-style']};`
      + `text-decoration:${settings.style.item['text-decoration']};`
      + `padding-right:${settings.style.item['padding-right']}px;`
      + `letter-spacing:${settings.style.item['letter-spacing']}px;`
      + `font-family:"${settings.style.item['font-family']}";`
      + `color:${settings.style.item.color} !important;`
      + `font-weight:${settings.style.item['font-weight']};`
      + `text-transform:${settings.style.item['text-transform']};`
      + `text-shadow:${_values(getInlineStyles({ 'text-shadow': settings.style.item['text-shadow'] }))};`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.style.item['box-shadow'] }))};`
      + `border-style:${settings.style.item['border-style']};`
      + `border-color:${settings.style.item['border-color']};`
      + `border-radius:${_values(getInlineStyles({ 'border-radius': settings.style.item['border-radius'] }))};`
      + `border-width:${_values(getInlineStyles({ 'border-width': settings.style.item['border-width'] }))};`
      + `${styleObjectToString(getBackground(settings.style.item.background))};`
      + ' } ';

    styles += `${id} .mobnav_li_first a:hover { `
      + `color:${settings.style.item.hover.color} !important;`
      + `font-weight:${settings.style.item.hover['font-weight']};`
      + `text-transform:${settings.style.item.hover['text-transform']};`
      + `font-style:${settings.style.item.hover['font-style']};`
      + `text-decoration:${settings.style.item.hover['text-decoration']};`
      + `text-shadow:${_values(getInlineStyles({ 'text-shadow': settings.style.item.hover['text-shadow'] }))};`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.style.item.hover['box-shadow'] }))};`
      + `border-style:${settings.style.item.hover['border-style']};`
      + `border-color:${settings.style.item.hover['border-color']};`
      + `border-radius:${_values(getInlineStyles({ 'border-radius': settings.style.item.hover['border-radius'] }))};`
      + `border-width:${_values(getInlineStyles({ 'border-width': settings.style.item.hover['border-width'] }))};`
      + `${styleObjectToString(getBackground(settings.style.item.hover.background))};`
      + ' } ';

    styles += `${id} .mobnav_ul_sub { `
      + `padding-top:${settings.style.itemSub['padding-top']}px;`
      + ' } ';


    styles += `${id} .mobnav_li_sub a { `
      + `font-size:${settings.style.itemSub.link['font-size']}px;`
      + `line-height:${settings.style.itemSub.link['font-size']}px;`
      + `margin-bottom:${settings.style.itemSub.link['margin-bottom']}px;`
      + `padding-left:${settings.style.itemSub.link['padding-left']}px;`
      + `font-style:${settings.style.itemSub.link['font-style']};`
      + `text-decoration:${settings.style.itemSub.link['text-decoration']};`
      + `padding-right:${settings.style.itemSub.link['padding-right']}px;`
      + `letter-spacing:${settings.style.itemSub.link['letter-spacing']}px;`
      + `font-family:"${settings.style.itemSub.link['font-family']}";`
      + `color:${settings.style.itemSub.link.color} !important;`
      + `font-weight:${settings.style.itemSub.link['font-weight']};`
      + `text-transform:${settings.style.itemSub.link['text-transform']};`
      + `text-shadow:${_values(getInlineStyles({ 'text-shadow': settings.style.itemSub.link['text-shadow'] }))};`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.style.itemSub.link['box-shadow'] }))};`
      + `border-style:${settings.style.itemSub.link['border-style']};`
      + `border-color:${settings.style.itemSub.link['border-color']};`
      + `border-radius:${_values(getInlineStyles({ 'border-radius': settings.style.itemSub.link['border-radius'] }))}`
      + `border-width:${_values(getInlineStyles({ 'border-width': settings.style.itemSub.link['border-width'] }))};`
      + `${styleObjectToString(getBackground(settings.style.itemSub.link.background))};`
      + ' } ';

    styles += `${id} .mobnav_li_sub a:hover { `
      + `color:${settings.style.itemSub.link.hover.color} !important;`
      + `font-weight:${settings.style.itemSub.link.hover['font-weight']};`
      + `font-style:${settings.style.itemSub.link.hover['font-style']};`
      + `text-decoration:${settings.style.itemSub.link.hover['text-decoration']};`
      + `box-shadow:${_values(getInlineStyles({ 'box-shadow': settings.style.itemSub.link.hover['box-shadow'] }))};`
      + `border-style:${settings.style.itemSub.link.hover['border-style']};`
      + `border-color:${settings.style.itemSub.link.hover['border-color']};`
      + `border-radius:${_values(getInlineStyles({ 'border-radius': settings.style.itemSub.link.hover['border-radius'] }))};`
      + `border-width:${_values(getInlineStyles({ 'border-width': settings.style.itemSub.link.hover['border-width'] }))};`
      + `${styleObjectToString(getBackground(settings.style.itemSub.link.hover.background))};`
      + ' } ';

    styles += `${id} .mobnav-close {${closeIconStyles(settings)}}`;

    return `${styles}</style>`;
  },
};

export default MOBILE_MENU_RENDER;
