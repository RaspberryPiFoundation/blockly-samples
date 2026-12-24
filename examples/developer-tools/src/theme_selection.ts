/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';
import {builtinThemes} from './builtin_themes';

/** Id used for a theme imported by the user. */
export const CUSTOM_THEME_ID = 'custom';

/** The JSON definition of a custom theme, as imported by the user. */
export type CustomThemeDefinition = Blockly.Theme & {
  base?: string | Blockly.Theme;
};

let selectedThemeId = 'classic';
let customTheme: Blockly.Theme | null = null;
let customThemeDefinition: CustomThemeDefinition | null = null;
const listeners: Array<() => void> = [];

/**
 * Registers a callback that runs whenever the selected theme changes.
 *
 * @param listener The callback to run.
 */
export function onThemeChange(listener: () => void) {
  listeners.push(listener);
}

/** Returns the id of the currently selected theme. */
export function getSelectedThemeId(): string {
  return selectedThemeId;
}

/** Returns the currently selected theme. */
export function getSelectedTheme(): Blockly.Theme {
  if (selectedThemeId === CUSTOM_THEME_ID && customTheme) {
    return customTheme;
  }
  return builtinThemes[selectedThemeId] ?? Blockly.Themes.Classic;
}

/** Returns the imported custom theme definition, or null if none was imported. */
export function getCustomThemeDefinition(): CustomThemeDefinition | null {
  return customThemeDefinition;
}

/** Returns whether a custom theme has been imported. */
export function hasCustomTheme(): boolean {
  return customTheme !== null;
}

/**
 * Selects a built-in theme, or the imported custom theme.
 *
 * @param id The id of the theme to select.
 * @returns True if the theme was selected, false if it doesn't exist.
 */
export function selectTheme(id: string): boolean {
  if (id === CUSTOM_THEME_ID) {
    if (!customTheme) return false;
  } else if (!builtinThemes[id]) {
    return false;
  }
  if (id === selectedThemeId) return true;
  selectedThemeId = id;
  listeners.forEach((listener) => listener());
  return true;
}

/**
 * Parses a custom theme from JSON text and selects it.
 *
 * The JSON should be a Blockly theme definition, for example:
 * {"name": "myTheme", "base": "classic", "blockStyles": {...}}
 *
 * @param text The contents of the imported theme file.
 * @returns The imported theme.
 * @throws {Error} If the text isn't valid JSON or doesn't define any block styles.
 */
export function importCustomTheme(text: string): Blockly.Theme {
  const definition = JSON.parse(text);
  if (
    !definition ||
    typeof definition !== 'object' ||
    Array.isArray(definition)
  ) {
    throw new Error('The theme must be a JSON object.');
  }
  const theme = Blockly.Theme.defineTheme(
    typeof definition.name === 'string' ? definition.name : 'customTheme',
    definition,
  );
  if (!theme.blockStyles || Object.keys(theme.blockStyles).length === 0) {
    throw new Error('The theme does not define any block styles.');
  }
  customTheme = theme;
  customThemeDefinition = definition;
  selectedThemeId = CUSTOM_THEME_ID;
  listeners.forEach((listener) => listener());
  return theme;
}

/**
 * Returns the names of the block styles in the selected theme that have a
 * primary colour.
 */
export function getThemeStyleNames(): string[] {
  const blockStyles = getSelectedTheme().blockStyles ?? {};
  return Object.keys(blockStyles).filter(
    (name) => !!blockStyles[name]?.colourPrimary,
  );
}

/**
 * Returns the primary colour of a block style in the selected theme.
 *
 * @param styleName The name of the block style.
 * @returns The colour, or null if the style isn't in the selected theme.
 */
export function getThemeStyleColour(styleName: string): string | null {
  const style = getSelectedTheme().blockStyles?.[styleName];
  return style?.colourPrimary ?? null;
}
