/**
 * Babel Configuration for Animal Genetics Learning App
 *
 * This configuration enables:
 * - React Native preset for mobile development
 * - Module aliasing for cleaner imports
 * - Reanimated plugin for smooth animations
 *
 * @see https://babeljs.io/docs/config-files
 */
module.exports = function(api) {
  api.cache(true);

  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Enable module aliasing for cleaner import paths
      [
        'module-resolver',
        {
          root: ['./'],
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
          alias: {
            '@': './src',
            '@components': './src/components',
            '@screens': './src/screens',
            '@services': './src/services',
            '@hooks': './src/hooks',
            '@utils': './src/utils',
            '@types': './src/types',
            '@store': './src/store',
            '@constants': './src/constants',
            '@assets': './assets',
          },
        },
      ],
      // Enable Reanimated for performant animations
      'react-native-reanimated/plugin',
    ],
  };
};
