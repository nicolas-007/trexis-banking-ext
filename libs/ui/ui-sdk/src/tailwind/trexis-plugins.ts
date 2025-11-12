// ESM default export of an ARRAY of Tailwind plugins
import type { PluginCreator } from 'tailwindcss/types/config';

import base        from './plugins/base';
import shellHeader from './plugins/shell-header';
import sideNav     from './plugins/side-nav';
import shellLayout from './plugins/shell-layout';
import card        from './plugins/card';
import cardList    from './plugins/card-list';
import pills       from './plugins/pills';
import iconBtn     from './plugins/icon-button';
import topbar      from './plugins/topbar';

const trexisPlugins: PluginCreator[] = [
	base,
	shellHeader,
	sideNav,
	shellLayout,
	card,
	cardList,
	pills,
	iconBtn,
	topbar,
];

export default trexisPlugins;
