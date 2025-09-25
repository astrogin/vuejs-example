import _values from 'lodash.values';
import { getInlineStyles, getBackground } from '../../utils/utils';

const BUTTON_RENDER = {
  elementButtonPresetContainerStyle(button) {
    const style = Object.assign({
      display: 'inline-block',
      opacity: button.container.opacity,
      overflow: 'hidden',
      'padding-top': '16px',
      'padding-right': '30px',
      'padding-bottom': '16px',
      'padding-left': '30px',
      'margin-top': `${button.container['margin-top']}px`,
      'margin-bottom': `${button.container['margin-bottom']}px`,
      'border-style': button.container['border-style'],
      'border-color': button.container['border-color'],
      'border-width':
        _values(getInlineStyles({ 'border-width': button.container['border-width'] })),
      'border-radius':
        _values(getInlineStyles({ 'border-radius': button.container['border-radius'] })),
      'box-shadow':
        _values(getInlineStyles({ 'box-shadow': button.container['box-shadow'] })),
    }, getBackground(button.container.background));

    if (button.preview !== undefined && button.preview.padding !== undefined) {
      style.padding = button.preview.padding;
    }

    return style;
  },
  elementButtonTextStyle(button) {
    return {
      display: 'inline-block',
      'vertical-align': 'middle',
      color: button.text.color,
      'font-family': `'${button.text['font-family']}'`,
      'font-weight': button.text['font-weight'],
      'font-style': button.text['font-style'],
      opacity: button.text.opacity,
      'font-size': `${button.text['font-size']}px`,
      'line-height': `${button.text['line-height']}%`,
      'letter-spacing': `${button.text['letter-spacing']}px`,
      'text-transform': button.text['text-transform'],
      'text-decoration': button.text['text-decoration'],
      'text-align': button.text['text-align'],
    };
  },
  elementButtonIconStyle(button) {
    const styles = {
      'vertical-align': 'middle',
      color: button.icon.color,
      'line-height': `${button.text['line-height']}%`,
    };

    if (button.icon.align === 'left') {
      styles['margin-right'] = `${button.icon.margin}px`;
    } else {
      styles['margin-left'] = `${button.icon.margin}px`;
    }

    if (button.icon['font-size-type'] === 'same') {
      styles['font-size'] = `${button.text['font-size']}px`;
    } else {
      styles['font-size'] = `${button.icon['font-size']}px`;
    }

    return styles;
  },
};

export default BUTTON_RENDER;
