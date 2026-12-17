/**
 * @license
 * Copyright 2026 Raspberry Pi Foundation
 * SPDX-License-Identifier: Apache-2.0
 */

/* global javascript */

const toolboxDef = {
  kind: 'flyoutToolbox',
  contents: [
    {
      kind: 'block',
      type: 'controls_if',
    },
    {
      kind: 'block',
      type: 'controls_whileUntil',
    },
    {
      kind: 'block',
      type: 'logic_compare',
    },
    {
      kind: 'block',
      type: 'logic_boolean',
    },
  ],
};

/** Generates JavaScript with disabled blocks commented out. */
class CommentCodeGenerator extends javascript.JavascriptGenerator {
  /**
   * Override super's blockToCode to comment out disabled blocks instead of
   * skipping them.
   * @param {?Blockly.Block} block The block to generate code for.
   * @param {boolean=} thisOnly True to generate code for only this statement.
   * @returns {string|!Array} The generated code.
   */
  blockToCode(block, thisOnly) {
    if (block && !block.isEnabled()) {
      // Value blocks that are connected to a parent should not be commented out
      // so as to not generate invalid code
      if (block.outputConnection && block.getParent()) {
        console.log('here');
        return super.blockToCode(block, thisOnly);
      }

      // super's blockToCode will return early if the block is disabled,
      // so we temporarily enable the block to get the code
      const disabledReasons = [...block.getDisabledReasons()];
      for (const reason of disabledReasons) {
        block.setDisabledReason(false, reason);
      }

      let code = super.blockToCode(block, true);

      // Restore the disabled reasons
      for (const reason of disabledReasons) {
        block.setDisabledReason(true, reason);
      }

      // blockToCode returns a string for statements, array for values
      if (typeof code === 'string') {
        code = super.prefixLines(code, '// ');
        if (!thisOnly) code += this.blockToCode(block.getNextBlock(), false);
      } else {
        code[0] = super.prefixLines(code[0], '// ');
      }
      return code;
    } else {
      return super.blockToCode(block, thisOnly);
    }
  }
}

/** Initialize the code generator and workspace. Called once DOM is created. */
function init() {
  // Set up custom code generator
  const commentCodeGenerator = new CommentCodeGenerator();
  Object.assign(
    commentCodeGenerator.forBlock,
    javascript.javascriptGenerator.forBlock,
  );

  // Set up output div and registers context menu items
  const outputDiv = document.getElementById('output');
  registerDisableItem();
  registerEnableItem();

  const ws = Blockly.inject('blocklyDiv', {
    toolbox: toolboxDef,
    media: '../lib/blockly/media/',
  });

  // Add generated code to the output div on change
  ws.addChangeListener((event) => {
    if (event.type !== Blockly.Events.UI) {
      const code = commentCodeGenerator.workspaceToCode(ws);
      outputDiv.innerText = code;
    }
  });

  ws.addChangeListener((event) => {
    if (event.type === Blockly.Events.BLOCK_CHANGE) {
      const block = ws.getBlockById(event.blockId);
      if (block) setDisabledWarningText(block);
    }
  });
}

/**
 * Adds a warning to disabled blocks that fall back to default Blockly behavior
 * rather than generating commented code. For these blocks, the generating the
 * commented code would result in invalid syntax.
 * @param {!Blockly.Block} block The block to set the warning text on.
 */
function setDisabledWarningText(block) {
  if (block.outputConnection && block.getParent()) {
    block.setWarningText(
      'To prevent invalid code, this block will not generate a comment.',
    );
  } else block.setWarningText(null);
}

/** Create and register a context menu item for disabling blocks. */
function registerDisableItem() {
  const disableItem = {
    displayText: 'Disable Block',
    preconditionFn: function (scope) {
      if (
        scope.focusedNode instanceof Blockly.BlockSvg &&
        scope.focusedNode.isEnabled()
      ) {
        return 'enabled';
      } else return 'hidden';
    },
    callback: function (scope) {
      scope.focusedNode.setDisabledReason(true, 'DISABLED_BY_USER');
    },
    id: 'disable_block',
    weight: 100,
  };
  Blockly.ContextMenuRegistry.registry.register(disableItem);
}

/** Create and register a context menu item for enabling blocks. */
function registerEnableItem() {
  const enableItem = {
    displayText: 'Enable Block',
    preconditionFn: function (scope) {
      if (
        scope.focusedNode instanceof Blockly.BlockSvg &&
        !scope.focusedNode.isEnabled()
      ) {
        return 'enabled';
      } else return 'hidden';
    },
    callback: function (scope) {
      scope.focusedNode.setDisabledReason(false, 'DISABLED_BY_USER');
    },
    id: 'enable_block',
    weight: 100,
  };
  Blockly.ContextMenuRegistry.registry.register(enableItem);
}

document.addEventListener('DOMContentLoaded', init);
