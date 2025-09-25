import {TweenMax, TimelineMax} from 'gsap';
import {ANIMATION_EFFECTS} from '../config/animation-effects.js';
import ScrollMagic from 'scrollmagic';

export const animations = {
  data() {
    return {
      anim: [],
    };
  },
  computed: {
    animSetMarkForReactive: function() {
      if (this.settings === undefined ||
        this.settings.animation === undefined) return;

      return JSON.stringify(this.settings.animation)[2];
    },
    mouseHoverClass: function() {
      if (this.settings === undefined ||
        this.settings.animation === undefined) return;

      return 'hvr-' + this.settings.animation.mouseHover.effect
        .replace(/ /g, '-').toLowerCase();
    },
  },
  beforeDestroy() {
    this.animRemove('enter');
    this.animRemove('spark');
    this.animRemove('loop');
  },
  beforeUpdate() {
    this.animation('enter');
    this.animation('spark');
    this.animation('loop');
  },
  mounted() {
    this.animation('enter');
    this.animation('spark');
    this.animation('loop');
  },
  methods: {
    animation: function(type) {
      // do animation if set
      if (this.settings === undefined ||
        this.settings.animation === undefined) return;
      let animSet = this.settings.animation[type];

      this.animRemove(type);
      if (animSet.effect === '- none -') return;

      animSet.repeat = (animSet.repeat === undefined) ? 0 : animSet.repeat;
      animSet.repeatDelay = (animSet.repeatDelay === undefined) ? 0 :
        animSet.repeatDelay;
      animSet.duration =
      (animSet.duration === undefined) ? 1 : animSet.duration;
      let effect = ANIMATION_EFFECTS[type + '.' + animSet.effect];
      let beforeValues = (effect.before.values === undefined) ? {} : effect
        .before.values;
      let afterValues = (effect.after.values === undefined) ? {} : effect.after
        .values;
      let element = this.$el;

      run(this);

      // further functions in closure animation()
      function run(componentThis) {
        if (type === 'enter') {
          if (animSet.start === 'when visible') {
            animOnVisible(componentThis);
          } else if (animSet.start === 'on page load') {
            anim(componentThis);
          }
        } else if (type === 'spark') {
          animOnVisible(componentThis);
        } else if (type === 'mouseHover') {

        } else if (type === 'loop') {
          animSet.repeat = -1;
          anim(componentThis);
        }
      }

      function animOnVisible(componentThis) {
        // init
        let scrollMagicController = new ScrollMagic.Controller();
        // create scene
        let scrollMagicScene = new ScrollMagic.Scene({
          triggerElement: element,
        }).on('start', function() {
          anim(componentThis);
        })
          .addTo(scrollMagicController)
          .reverse(false);

        if (componentThis.anim[type] === undefined) componentThis.anim[type] = {};

        componentThis.anim[type].scrollMagicController =
          scrollMagicController;
        componentThis.anim[type].scrollMagicScene = scrollMagicScene;
      }

      function anim(componentThis) {
        let timeline = new TimelineMax({
          delay: animSet.startingDelay,
          repeat: animSet.repeat,
          repeatDelay: animSet.repeatDelay,
        });

        let sumTime = 0;
        let sumStart = 0;
        for (let step of effect.steps) {
          sumTime += step.time;
        }

        // console.log(beforeValues);
        timeline.to(element, null, beforeValues);

        for (let step of effect.steps) {
          // culc proportional time of step
          let time = step.time / sumTime * animSet.duration;
          // culc proportional start time  of step
          let start = step.start / sumTime * animSet.duration;
          timeline.add(
            new TweenMax(element, time, step.values),
            start
          );
        }

        timeline.to(element, effect.after.time, afterValues);
        // console.log(afterValues);

        if (componentThis.anim[type] === undefined) componentThis.anim[type] = {};

        componentThis.anim[type].timeline = timeline;
      }
    },
    animRemove: function(type) {
      if (this.anim[type] === undefined) return null;

      if (this.anim[type].timeline !== undefined) {
        this.anim[type].timeline.progress(1, false);
        this.anim[type].timeline.set(this.$el, {
          clearProps: 'all',
        });

        if (this.anim[type].scrollMagicController !== undefined) {
          this.anim[type].scrollMagicController.destroy();
          this.anim[type].scrollMagicController = undefined;
          this.anim[type].scrollMagicScene.destroy();
          this.anim[type].scrollMagicScene = undefined;
        }
        return this.anim[type].timeline.kill(null, this.$el);
      }
    },
  },
};
