import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: false,
  splitting: false,
  sourcemap: false,
  clean: true,
  external: ['svelte'],
  esbuildPlugins: [
    {
      name: 'externalize-packaged-assets',
      setup(build) {
        build.onResolve({ filter: /^\.\.\/\.\.\/assets\// }, (args) => ({
          path: args.path.replace(/^\.\.\/\.\.\/assets\//, '../assets/'),
          external: true,
        }));
      },
    },
  ],
});
