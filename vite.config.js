import {defineConfig} from 'vite';
export default defineConfig({base:'./',build:{target:'es2022',modulePreload:false,rollupOptions:{output:{inlineDynamicImports:true}}}});
