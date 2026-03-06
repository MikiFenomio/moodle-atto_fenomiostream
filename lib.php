<?php
// This file is part of Moodle - http://moodle.org/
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
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Atto text editor integration version file.
 *
 * @package     atto_fenomiostream
 * @copyright   2025 © Fenomen multimedia
 * @license     https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

/**
 * Return the name of the toolbar button for this plugin.
 *
 * @return string
 */
function atto_fenomiostream_toolbar_button() {
    return 'fenomiostream';
}

/**
 * Set up strings for JavaScript.
 *
 * @return void
 */
function atto_fenomiostream_strings_for_js() {
    global $PAGE;
    $PAGE->requires->strings_for_js([
        'button_label',
        'dialogtitle',
        'inputlabel',
        'insert',
        'emptyerror',
    ], 'atto_fenomiostream');
}

/**
 * Load CSS before HTTP headers are sent.
 *
 * @return void
 */
function atto_fenomiostream_before_http_headers() {
    global $PAGE;
    $PAGE->requires->css('/lib/editor/atto/plugins/fenomiostream/styles.css');
}
