/**
 * Animal Genetics Learning App - Entry Point
 *
 * This file serves as the main entry point for the React Native application.
 * It registers the root component and initializes the app.
 *
 * @module index
 * @description Application bootstrap and registration
 */

import { registerRootComponent } from 'expo';
import App from './App';

/**
 * Register the root component of the application.
 *
 * registerRootComponent calls AppRegistry.registerComponent('main', () => App)
 * and ensures that the environment is set up correctly, whether loading
 * through Expo or as a standalone React Native app.
 */
registerRootComponent(App);
