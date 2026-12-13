=== Reedach ===
Contributors: dimafaller
Tags: russian, proofreading, writing, style, gutenberg
Requires at least: 6.5
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 0.6.4
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Style hints for Russian text in the block editor: bureaucratese, clichés, filler words, heavy syntax, typography.

== Description ==

Reedach checks Russian text while you write in the block editor. It finds bureaucratese, clichés, filler and evaluative words, time parasites, heavy syntax, common mistakes, colloquialisms and typography slips, explains what is wrong and suggests how to say it simpler.

* The Reedach panel in the editor lists the hints; marks appear right in the text.
* Click a hint to jump to the fragment and select it.
* Many hints offer a ready replacement: click the suggested word to put it in the text. Undo takes it back.
* "Skip" a hint you decide to keep: it stays away until its sentence changes, and "Show again" brings the skipped ones back.
* The check runs in the author's browser. The text is not sent anywhere, there is no external service and no account.
* Settings → Reedach: switch off the kinds of hints your authors do not need.

The hints themselves are in Russian: they explain Russian text. The interface is in English; translations, Russian included, come from translate.wordpress.org.

This plugin checks style only. Spelling and morphology need a Reedach server, see the [project site](https://dimafaller.ru/reedach/).

Hints are a guide, not a rule. The check works by a dictionary and simple rules, so it sometimes errs and does not replace an editor.

Reedach is an open project: [source code on GitHub](https://github.com/dimafaller-en/reedach). The plugin is under GPLv2 or later; the bundled Reedach core and rules are under the MIT license.

= По-русски =

Reedach проверяет русский текст прямо в редакторе блоков: канцелярит, штампы, вода, оценочные слова, паразиты времени, тяжёлый синтаксис, частые ошибки, просторечия, типографика. Объясняет, что не так, и подсказывает, как сказать проще. Проверка идёт в браузере автора, текст никуда не отправляется.

== Installation ==

1. Install the plugin from the Plugins screen or upload the `reedach` folder to `/wp-content/plugins/`.
2. Activate it.
3. Open a post in the block editor and click the Reedach icon in the top toolbar.

== Frequently Asked Questions ==

= Is my text sent to a server? =

No. The rules are inside the plugin and run in the browser.

= Does it check spelling? =

No. Spelling needs the hunspell program and dictionaries, which shared hosting usually cannot run. The full Reedach with spelling is a separate server: see the project site.

= Which browsers mark the text? =

Chrome and Edge 105+, Safari 17.2+, Firefox 140+. In older browsers the list of hints works, the marks in the text do not.

= Does it work with the classic editor? =

No, only with the block editor.

== Screenshots ==

1. Hints in the Reedach panel and marks right in the text.
2. Ready fixes, "Skip" for a hint you want to keep, and a way to bring it back.

== Changelog ==

= 0.6.4 =
* Fewer false positives in style checks: context exceptions for literal phrases («в рамках», «на предмет», «типа», engineering «коммуникации»), density threshold for introductory connectives, quieter short-section checks on card grids, lists, and tables, no modality warnings inside checklists and questions, and cleaner word-repeat stemming.

= 0.6.3 =
* Fix text selection when clicking a hint in the block editor, including text inside links.
* Markdown: keep advice without an unsafe replacement that would damage links or emphasis.
* Digit grouping leaves IPv4 addresses, alphanumeric identifiers, and postcodes before an address unchanged.
* Optional ё suggestions leave email addresses and URLs unchanged.

= 0.6.2 =
* Interface text: a new group of hints for buttons, links and messages — "Are you sure?" instead of undo, an "OK" button, an error that does not say what to do, a field label written as a command, "click here", a lone "More" link. It can be switched off in Settings → Reedach.
* Mistakes and advice look different: advice is yellow, clear mistakes are underlined, long sentences are grey.
* Typography: a non-breaking space between a number and its unit, in initials and after «№»; digit groups in long numbers; English quotes become «ёлочки». The button of a non-breaking space fix says "Non-breaking space", since the change itself is invisible.
* Optional «ё» hints («еще» → «ещё»): a checkbox in Settings → Reedach, off by default.
* Clearer hint texts: the words a hint speaks about are in quotes, and hints no longer suggest what they flag themselves.

= 0.5.0 =
* "Skip" on every hint: the hint leaves the list and stays away until its sentence changes. Skips are kept in the browser; "Show again" brings them back.
* A skipped hint leaves a line with "Bring back" in its place until the text changes.

= 0.4.0 =
* A "Remove" button where the hinted words can go without breaking the sentence (an aside between commas, «Не секрет, что», a formula sentence): extra commas and spaces go with them, Undo takes it back.
* Fixes wider than the hint, such as joining «. Который» to the previous sentence: the button shows the text that goes in.
* More ready replacements: pleonasms, the case after «согласно», repeated words, typography (double spaces, a space before punctuation, quotes, dashes).

= 0.3.3 =
* New common-mistake hints with a one-click fix: «что бы» used as the conjunction «чтобы», «а так же» instead of «а также», «по настоящему» and similar adverbs without the hyphen.

= 0.3.2 =
* The Russian translation is no longer bundled with the plugin: translations come from translate.wordpress.org.

= 0.3.1 =
* The bundled Russian translation loads with load_textdomain; a translation from translate.wordpress.org comes first.

= 0.3.0 =
* Many hints offer a ready replacement: click the suggested word to put it in the text, Undo takes it back.
* Own replacement for every word in bureaucratese, clichés, borrowings, slang, common mistakes and colloquialisms.
* New hints: paronyms (only next to a word that makes the mistake certain), about 120 borrowings and slang words, 50 pleonasms, 60 bureaucratic turns.
* Typography: hyphen in ranges, three dots, abbreviations without a space, m2, ordinal numbers, №, (c).

= 0.2.0 =
* First version: style hints in the block editor, marks in the text, settings for kinds of hints.
