/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';

/**
 * The Blockly themes that ship as separate packages, copied here so the
 * developer tools don't need extra dependencies. The dark theme only changes
 * component colours, so its block styles come from the classic theme.
 */
const dark = Blockly.Theme.defineTheme('dark', {
  name: 'dark',
  base: Blockly.Themes.Classic,
  componentStyles: {
    workspaceBackgroundColour: '#1e1e1e',
    toolboxBackgroundColour: '#333',
    toolboxForegroundColour: '#fff',
    flyoutBackgroundColour: '#252526',
    flyoutForegroundColour: '#ccc',
    flyoutOpacity: 1,
    scrollbarColour: '#797979',
    insertionMarkerColour: '#fff',
    insertionMarkerOpacity: 0.3,
    scrollbarOpacity: 0.4,
    cursorColour: '#d0d0d0',
  },
});

/* eslint-disable @typescript-eslint/naming-convention -- Blockly theme style names. */
const modern = Blockly.Theme.defineTheme('modern', {
  name: 'modern',
  base: Blockly.Themes.Classic,
  blockStyles: {
    colour_blocks: {
      colourPrimary: '#a5745b',
      colourSecondary: '#dbc7bd',
      colourTertiary: '#845d49',
    },
    list_blocks: {
      colourPrimary: '#745ba5',
      colourSecondary: '#c7bddb',
      colourTertiary: '#5d4984',
    },
    logic_blocks: {
      colourPrimary: '#5b80a5',
      colourSecondary: '#bdccdb',
      colourTertiary: '#496684',
    },
    loop_blocks: {
      colourPrimary: '#5ba55b',
      colourSecondary: '#bddbbd',
      colourTertiary: '#498449',
    },
    math_blocks: {
      colourPrimary: '#5b67a5',
      colourSecondary: '#bdc2db',
      colourTertiary: '#495284',
    },
    procedure_blocks: {
      colourPrimary: '#995ba5',
      colourSecondary: '#d6bddb',
      colourTertiary: '#7a4984',
    },
    text_blocks: {
      colourPrimary: '#5ba58c',
      colourSecondary: '#bddbd1',
      colourTertiary: '#498470',
    },
    variable_blocks: {
      colourPrimary: '#a55b99',
      colourSecondary: '#dbbdd6',
      colourTertiary: '#84497a',
    },
    variableDynamic_blocks: {
      colourPrimary: '#a55b99',
      colourSecondary: '#dbbdd6',
      colourTertiary: '#84497a',
    },
    hat_blocks: {
      colourPrimary: '#a55b99',
      colourSecondary: '#dbbdd6',
      colourTertiary: '#84497a',
      hat: 'cap',
    },
  },
  categoryStyles: {
    colour_category: {colour: '#a5745b'},
    list_category: {colour: '#745ba5'},
    logic_category: {colour: '#5b80a5'},
    loop_category: {colour: '#5ba55b'},
    math_category: {colour: '#5b67a5'},
    procedure_category: {colour: '#995ba5'},
    text_category: {colour: '#5ba58c'},
    variable_category: {colour: '#a55b99'},
    variable_dynamic_category: {colour: '#a55b99'},
  },
});

const highcontrast = Blockly.Theme.defineTheme('highcontrast', {
  name: 'highcontrast',
  blockStyles: {
    colour_blocks: {
      colourPrimary: '#a52714',
      colourSecondary: '#FB9B8C',
      colourTertiary: '#FBE1DD',
    },
    list_blocks: {
      colourPrimary: '#4a148c',
      colourSecondary: '#AD7BE9',
      colourTertiary: '#CDB6E9',
    },
    logic_blocks: {
      colourPrimary: '#01579b',
      colourSecondary: '#64C7FF',
      colourTertiary: '#C5EAFF',
    },
    loop_blocks: {
      colourPrimary: '#33691e',
      colourSecondary: '#9AFF78',
      colourTertiary: '#E1FFD7',
    },
    math_blocks: {
      colourPrimary: '#1a237e',
      colourSecondary: '#8A9EFF',
      colourTertiary: '#DCE2FF',
    },
    procedure_blocks: {
      colourPrimary: '#006064',
      colourSecondary: '#77E6EE',
      colourTertiary: '#CFECEE',
    },
    text_blocks: {
      colourPrimary: '#004d40',
      colourSecondary: '#5ae27c',
      colourTertiary: '#D2FFDD',
    },
    variable_blocks: {
      colourPrimary: '#880e4f',
      colourSecondary: '#FF73BE',
      colourTertiary: '#FFD4EB',
    },
    variableDynamic_blocks: {
      colourPrimary: '#880e4f',
      colourSecondary: '#FF73BE',
      colourTertiary: '#FFD4EB',
    },
    hat_blocks: {
      colourPrimary: '#880e4f',
      colourSecondary: '#FF73BE',
      colourTertiary: '#FFD4EB',
      hat: 'cap',
    },
  },
  categoryStyles: {
    colour_category: {colour: '#a52714'},
    list_category: {colour: '#4a148c'},
    logic_category: {colour: '#01579b'},
    loop_category: {colour: '#33691e'},
    math_category: {colour: '#1a237e'},
    procedure_category: {colour: '#006064'},
    text_category: {colour: '#004d40'},
    variable_category: {colour: '#880e4f'},
    variable_dynamic_category: {colour: '#880e4f'},
  },
  componentStyles: {
    selectedGlowColour: '#000000',
  },
  fontStyle: {
    size: 16,
  },
});

const deuteranopia = Blockly.Theme.defineTheme('deuteranopia', {
  name: 'deuteranopia',
  base: Blockly.Themes.Classic,
  blockStyles: {
    colour_blocks: {
      colourPrimary: '#f2a72c',
      colourSecondary: '#f1c172',
      colourTertiary: '#da921c',
    },
    list_blocks: {
      colourPrimary: '#7d65ab',
      colourSecondary: '#a88be0',
      colourTertiary: '#66518e',
    },
    logic_blocks: {
      colourPrimary: '#9fd2f1',
      colourSecondary: '#c0e0f4',
      colourTertiary: '#74bae5',
    },
    loop_blocks: {
      colourPrimary: '#795a07',
      colourSecondary: '#ac8726',
      colourTertiary: '#c4a03f',
    },
    math_blocks: {
      colourPrimary: '#e6da39',
      colourSecondary: '#f3ec8e',
      colourTertiary: '#f2eeb7',
    },
    procedure_blocks: {
      colourPrimary: '#590721',
      colourSecondary: '#8c475d',
      colourTertiary: '#885464',
    },
    text_blocks: {
      colourPrimary: '#058863',
      colourSecondary: '#5ecfaf',
      colourTertiary: '#04684c',
    },
    variable_blocks: {
      colourPrimary: '#47025a',
      colourSecondary: '#820fa1',
      colourTertiary: '#8e579d',
    },
    variable_dynamic_blocks: {
      colourPrimary: '#47025a',
      colourSecondary: '#820fa1',
      colourTertiary: '#8e579d',
    },
  },
  categoryStyles: {
    colour_category: {colour: '#f2a72c'},
    list_category: {colour: '#7d65ab'},
    logic_category: {colour: '#9fd2f1'},
    loop_category: {colour: '#795a07'},
    math_category: {colour: '#e6da39'},
    procedure_category: {colour: '#590721'},
    text_category: {colour: '#058863'},
    variable_category: {colour: '#47025a'},
    variable_dynamic_category: {colour: '#47025a'},
  },
});

const tritanopia = Blockly.Theme.defineTheme('tritanopia', {
  name: 'tritanopia',
  blockStyles: {
    colour_blocks: {
      colourPrimary: '#05427f',
      colourSecondary: '#2974c0',
      colourTertiary: '#2d74bb',
    },
    list_blocks: {
      colourPrimary: '#b69ce8',
      colourSecondary: '#ccbaef',
      colourTertiary: '#9176c5',
    },
    logic_blocks: {
      colourPrimary: '#9fd2f1',
      colourSecondary: '#c0e0f4',
      colourTertiary: '#74bae5',
    },
    loop_blocks: {
      colourPrimary: '#aa1846',
      colourSecondary: '#d36185',
      colourTertiary: '#7c1636',
    },
    math_blocks: {
      colourPrimary: '#e6da39',
      colourSecondary: '#f3ec8e',
      colourTertiary: '#f2eeb7',
    },
    procedure_blocks: {
      colourPrimary: '#590721',
      colourSecondary: '#8c475d',
      colourTertiary: '#885464',
    },
    text_blocks: {
      colourPrimary: '#058863',
      colourSecondary: '#5ecfaf',
      colourTertiary: '#04684c',
    },
    variable_blocks: {
      colourPrimary: '#4b2d84',
      colourSecondary: '#816ea7',
      colourTertiary: '#83759e',
    },
    variableDynamic_blocks: {
      colourPrimary: '#4b2d84',
      colourSecondary: '#816ea7',
      colourTertiary: '#83759e',
    },
  },
  categoryStyles: {
    colour_category: {colour: '#05427f'},
    list_category: {colour: '#b69ce8'},
    logic_category: {colour: '#9fd2f1'},
    loop_category: {colour: '#aa1846'},
    math_category: {colour: '#e6da39'},
    procedure_category: {colour: '#590721'},
    text_category: {colour: '#058863'},
    variable_category: {colour: '#4b2d84'},
    variable_dynamic_category: {colour: '#4b2d84'},
  },
});
/* eslint-enable @typescript-eslint/naming-convention */

/** The built-in Blockly themes, keyed by the id used in the theme selector. */
export const builtinThemes: {[key: string]: Blockly.Theme} = {
  classic: Blockly.Themes.Classic,
  modern,
  dark,
  highcontrast,
  deuteranopia,
  tritanopia,
};
