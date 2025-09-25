import lang from 'element-ui/lib/locale/lang/en';
import locale from 'element-ui/lib/locale';

import {
  Upload,
  Loading,
  Input,
  Select,
  Option,
  OptionGroup,
  Button,
  DatePicker,
  Popover,
  Slider,
  Icon,
  Collapse,
  CollapseItem,
  ColorPicker,
  Tooltip,
} from 'element-ui';

export default function initElementUI(vue) {
  locale.use(lang);

  vue.use(Input);
  vue.use(Upload);
  vue.use(Loading);
  vue.use(Select);
  vue.use(Option);
  vue.use(OptionGroup);
  vue.use(Button);
  vue.use(DatePicker);
  vue.use(Popover);
  vue.use(Slider);
  vue.use(Icon);
  vue.use(Collapse);
  vue.use(CollapseItem);
  vue.use(ColorPicker);
  vue.use(Tooltip);
}
