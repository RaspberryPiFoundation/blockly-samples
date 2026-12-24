/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import {FieldAngle} from '@blockly/field-angle';
import {FieldColourHsvSliders} from '@blockly/field-colour-hsv-sliders';
import * as Blockly from 'blockly/core';
import {getThemeStyleColour, getThemeStyleNames} from '../theme_selection';

/**
 * A hue-picker to set the colour of a block.
 */
export const colourHue = {
  init: function () {
    this.appendDummyInput()
      .appendField('hue:')
      .appendField(new FieldAngle('0', this.updateBlockColour), 'HUE');
    this.setOutput(true, 'Colour');
    this.setTooltip('Paint the block with this colour.');
    this.setHelpUrl('https://www.youtube.com/watch?v=s2_xaEvcVI0#t=55');
  },
  updateBlockColour: function (hue: number) {
    this.getSourceBlock().setColour(hue);
  },
};

export const colourHsv = {
  init: function () {
    this.appendDummyInput()
      .appendField('hsv:')
      .appendField(new BorderHsvSliders('#ff0000'), 'COLOUR');
    this.setOutput(true, 'Colour');
    this.setTooltip('Paint the block with this colour.');
    this.setColour('#5ba593');
  },
};

class BorderHsvSliders extends FieldColourHsvSliders {
  override initView() {
    super.initView();
    this.getBorderRect().style.stroke = '#ffffff';
    this.getBorderRect().style.strokeWidth = '1px';
  }
}

/**
 * A block that picks a block style from the selected Blockly theme.
 * The generated definition uses the style name instead of a colour value.
 */
export const colourTheme = {
  init: function () {
    const dropdown = new ThemeStyleDropdown(() => {
      const options: Blockly.MenuOption[] = getThemeStyleNames().map((name) => [
        name,
        name,
      ]);
      return options.length ? options : [['', '']];
    });
    this.appendDummyInput()
      .appendField('theme:')
      .appendField(dropdown, 'STYLE');
    this.setOutput(true, 'Colour');
    this.setTooltip('Use a block style from the selected theme.');
    this.updateBlockColour();
    // Blocks get their field values after init, and flyouts don't fire
    // change events, so recolour once the field value has been set.
    setTimeout(() => {
      if (!this.isDeadOrDying()) this.updateBlockColour();
    }, 0);
  },
  onchange: function (e: Blockly.Events.Abstract) {
    if (
      e.type === Blockly.Events.BLOCK_CHANGE &&
      (e as Blockly.Events.BlockChange).blockId === this.id
    ) {
      this.updateBlockColour();
    }
  },
  /** Colours this block with the selected theme style's primary colour. */
  updateBlockColour: function () {
    const colour = getThemeStyleColour(this.getFieldValue('STYLE'));
    // Use a neutral grey if the style isn't in the selected theme.
    this.setColour(colour ?? '#888888');
  },
};

/**
 * A dropdown of theme style names that also accepts style names that aren't in
 * the current theme, so a style saved with a block isn't lost when switching
 * themes.
 */
/* eslint-disable @typescript-eslint/naming-convention -- Blockly uses trailing underscores for protected methods. */
class ThemeStyleDropdown extends Blockly.FieldDropdown {
  protected override doClassValidation_(newValue?: string): string | null {
    if (typeof newValue !== 'string') return null;
    return newValue;
  }
}
/* eslint-enable @typescript-eslint/naming-convention */
