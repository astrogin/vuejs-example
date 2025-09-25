import { getBackground, textAlignToJustifyContent } from 'utils/utils';

const TIMER_RENDER = {
  textStyle(timer) {
    const style = {
      'font-family': timer['font-family'],
      'font-weight': timer['font-weight'],
      color: timer.color,
      'font-size': `${timer['font-size']}px`,
      'line-height': `${timer['line-height']}px`,
      'letter-spacing': `${timer['letter-spacing']}px`,
      'text-transform': timer['text-transform'],
      'font-style': timer['font-style'],
      'text-decoration': timer['text-decoration'],
      'text-align': timer['text-align'],
    };

    return style;
  },
  itemStyle(timer) {
    const bs = timer.style['box-shadow'];
    let bss = '';
    if (bs.state) {
      bss = `${bs.color} ${
        bs.horizontal}px ${
        bs.vertical}px ${
        bs.blur}px`;
    }

    return {
      padding: `${timer.style.vpadding}px ${timer.style.hpadding}px`,
      ...getBackground(timer.style.background),
      'border-radius': `${timer.style['border-radius']}px`,
      'border-width': `${timer.style['border-width']}px`,
      'border-style': timer.style['border-style'],
      'border-color': timer.style['border-color'],
      'box-shadow': bss,
    };
  },
  separatorStyle(timer) {
    return {
      width: `${timer.style.hdistance}px`,
      padding: `${timer.style.paddings}px 0`,
    };
  },
  timerStyles(settings) {
    let settingsAlign = settings.style['text-align'];
    if (settingsAlign === 'inner') {
      settingsAlign = this.column.settings.align;
    }

    return {
      'justify-content': textAlignToJustifyContent(settingsAlign),
    };
  },
};

export default TIMER_RENDER;
