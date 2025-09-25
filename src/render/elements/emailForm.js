const imp = ' !important';

const EMAIL_FORM_RENDER = {
  customStyle(email) {
    const style = {};

    const gcf = email.background.gradient_color_first;
    const gcs = email.background.gradient_color_second;
    const gc = `${gcf} 0%, ${gcs} 100%)`;

    let bg = '';
    // background
    switch (email.background.type) {
      case 'color': bg = email.background.color; break;
      case 'image': bg = `url(${email.background.image})`; break;
      case 'gradient':
        if (email.background.gradient_color_direction === 'horizontal') {
          bg = `linear-gradient(to right, ${gc}`;
        }
        if (email.background.gradient_color_direction === 'vertical') {
          bg = `linear-gradient(${gc}`;
        }
        if (email.background.gradient_color_direction === 'radial') {
          bg = `radial-gradient(at center center, ${gc}`;
        }
        break;
      default: break;
    }

    style.background = bg;

    // Border
    style['border-radius'] = `${email['border-radius']}px`;
    style['border-color'] = email['border-color'];
    style['border-style'] = email['border-style'];
    style['border-width'] = `${email['border-width']}px`;

    // Box-shadow
    const bs = email['box-shadow'];
    if (bs.state) {
      style['box-shadow'] = `${bs.color} ${
        bs.horizontal}px ${
        bs.vertical}px ${
        bs.blur}px`;
    }

    if (email.hover || email.selected) {
      const obj = email.hover || email.selected;

      const hgcf = obj.background.gradient_color_first;
      const hgcs = obj.background.gradient_color_second;
      const hgc = `${hgcf} 0%, ${hgcs} 100%)`;

      let hbg = '';
      // hover background
      switch (obj.background.type) {
        case 'color': hbg = obj.background.color; break;
        case 'image': hbg = `url(${obj.background.image})`; break;
        case 'gradient':
          if (email.background.gradient_color_direction === 'horizontal') {
            hbg = `linear-gradient(to right, ${hgc}`;
          }
          if (email.background.gradient_color_direction === 'vertical') {
            hbg = `linear-gradient(${hgc}`;
          }
          if (email.background.gradient_color_direction === 'radial') {
            hbg = `radial-gradient(at center center, ${hgc}`;
          }
          break;
        default: break;
      }

      style['--form-hover-background'] = hbg;

      // Hover Border
      style['--form-hover-border-color'] = obj['border-color'];
      style['--form-hover-border-style'] = obj['border-style'];
      style['--form-hover-border-width'] = `${obj['border-width']}px`;

      // Hover Box-shadow
      const hbs = obj['box-shadow'];
      if (hbs.state) {
        style['--form-hover-box-shadow'] = `${hbs.color} `
        + `${hbs.horizontal}px `
        + `${hbs.vertical}px `
        + `${hbs.blur}px`;
      }
    }

    return style;
  },
  customTextStyle(email) {
    const style = {};

    style['font-family'] = email['font-family'] + imp;
    style['font-weight'] = email['font-weight'];
    style.color = email.color;
    style['--placeholder-color'] = email.color;
    style['font-size'] = `${email['font-size']}px${imp}`;
    style['line-height'] = `${email['line-height']}px${imp}`;
    style['letter-spacing'] = `${email['letter-spacing']}px${imp}`;
    style['text-transform'] = email['text-transform'] + imp;
    style['font-style'] = email['font-style'] + imp;
    style['text-decoration'] = email['text-decoration'] + imp;
    style['text-align'] = email['text-align'] + imp;

    if (email.hover) {
      // hover
      style['--form-hover-font-weight'] = email.hover['font-weight'];
      style['--form-hover-color'] = email.hover.color;
    }

    return style;
  },
};

export default EMAIL_FORM_RENDER;
