YUI.add('moodle-atto_fenomiostream-button', function (Y, NAME) {

// This file is part of Moodle - https://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

/**
 * Atto editor button for inserting FenomioStream media tags.
 *
 * @module moodle-atto_fenomiostream-button
 * @package     atto_fenomiostream
 * @copyright   2025-6 © Fenomen multimedia
 * @license     https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

var COMPONENTNAME = 'atto_fenomiostream';

Y.namespace('M.atto_fenomiostream').Button = Y.Base.create('button', Y.M.editor_atto.EditorPlugin, [], {
    initializer: function() {
        this.addButton({
            icon: 'icon',
            iconComponent: COMPONENTNAME,
            title: 'button_label',
            callback: this._showDialog
        });
    },

    _showDialog: function() {
        var host = this.get('host');
        var dialogue = this.getDialogue({
            headerContent: M.util.get_string('dialogtitle', COMPONENTNAME),
            width: '80%',
            focusAfterHide: true
        });

        host.saveSelection();

        var form = Y.Node.create(
            '<form class="atto_fenomiostream_form">' +
                '<label for="fenomiostream_gim">' + M.util.get_string('inputlabel', COMPONENTNAME) + '</label><br>' +
                '<input type="text" id="fenomiostream_gim" name="fenomiostream_gim" placeholder="..." />' +
                '<span id="fenomiostream_error" style="color:red;display:none;"></span><br><br>' +
                '<button type="submit" class="submit btn btn-primary">' + M.util.get_string('insert', COMPONENTNAME) + '</button>' +
            '</form>'
        );

        form.on('submit', Y.bind(function(e) {
            e.preventDefault();

            var gim = form.one('#fenomiostream_gim').get('value').trim();
            var errorEl = form.one('#fenomiostream_error');

            if (!gim) {
                errorEl.set('text', M.util.get_string('emptyerror', COMPONENTNAME));
                errorEl.setStyle('display', 'inline');
                return;
            }

            var tag = '[fenomiostream|' + gim + ']';

            host.restoreSelection();
            host.insertContentAtFocusPoint(tag);
            this.markUpdated();
            dialogue.hide();
        }, this));

        dialogue.set('bodyContent', form);
        dialogue.show();
    }
});


}, '@VERSION@', {"requires": ["moodle-editor_atto-plugin"]});
