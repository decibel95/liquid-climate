import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import { h } from 'vue';
import LiveCard from './LiveCard.vue';
import './custom.css';

const MOVING_URL = 'https://decibel95.github.io/liquid-home/getting-started#moving-from-climate';

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'layout-top': () =>
        h('div', { class: 'lc-moved', role: 'note' }, [
          'Liquid Climate has moved to Liquid Home. ',
          h('a', { href: MOVING_URL, target: '_blank', rel: 'noopener noreferrer' }, 'How to move'),
        ]),
    }),
  enhanceApp({ app }) {
    app.component('LiveCard', LiveCard);
  },
} satisfies Theme;
