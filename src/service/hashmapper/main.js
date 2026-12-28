/**
 * description: url network router logic system module
 * type: service
 * license: (internal)
 * author: hazl
 */
import { database } from "../../../lib/com.editor/database.js";
import { Element } from "../../../lib/com.webtools3/main.js";
import { tree } from "../../tree.js";
import { main as buff } from "../../ui/buffer/main.js";

/**
 * todo: moving to external stage api
 * todo: how do we access the content here?
 */
const content_body = tree.stage.content;


/**
 * init: the program begins with two entry points: onload and hashchange
 * hook: the module uses the 'window hashchange' event and 'onload'
 */
function init() {
    window.addEventListener('hashchange', main);
    window.addEventListener('load', main);
}

/**
 * description: loads hashmapper main service init 
 * version: 0.1.1
 */
function main(e) {

    /**
     * feature: default page
     * logic: if the window has no hash, load default
     * type: statemap
     */
    if (window.location.hash == "") {
        window.location.hash = '#/?env=file&path=README.md';
    }

    /**
     * hash from window
     */
    const hash = window.location.hash.split('path=').slice(1).toString();

    /**
     * querying database to find matching entry reference so we can work with it's data programmatically
     */
    const match = database.find((i) => i.title === hash);

    /**
     * todo: moving...
     */
    buff()

    /**
     * type: condition
     * on: empty or null
     * description: if no match is found, ahndle a custom 404 type page
     */
    if (!match) {
        /**
         * prototype: pseudo 404 layout
         */
        content_body.empt()
        content_body.chain([
            new Element('div').css_list('flex', 'column', 'center').chain([
                new Element('span').c(`No entry in system found for `).insert(new Element('b').c(`"${window.location.hash.slice(2)}"`)),
                new Element('span').c('Return to previous location, or try searching for this term.')
            ])
        ]);
        tree.stage.header.title.cch(`404`)
        tree.header.title.img.attr({ src: "https://placehold.co/1x1/lightgray/lightgray" })
        tree.stage.header.thumbnail.attr({ src: "https://placehold.co/1x1/lightgray/lightgray?text=v" })
        tree.stage.header.background.attr({ src: "https://placehold.co/1x1/lightgray/lightgray" })

        /**
         * otherwise: load the actual file/entity in the object database, with the corresponding 'match' data-wise reference 
         */
    } else {

        /**
         * but first, process the url schema to determine the proper route/env handler.
         * type: the url hash is two-way: the url has to be schematized and the url also loads 
         * source: the hash-url api handles the url schematizing (see C5210)
         */
        if (window.location.hash.includes('?env=file')) {
            stage_load_new_content_from_object(match);
            stage_refresh_properties_table(match);
        } else {
            console.error('E055: URL appears to be malformed: Missing basic schema (see console for additional info.)')
        }
    }

    /**
     * targets: ui/stage properties
     * stage: looping through each datakey (excluding 'content')
     */
    function stage_refresh_properties_table(match) {
        Object.entries(match).filter(([k]) => k !== 'content')
            .forEach(([a, b]) => {
                tree.stage.header.properties.chain([
                    new Element('div').css_list('property', 'row').chain([
                        new Element('span').css_list('property', 'key').c(a),
                        new Element('span').css_list('property', 'value').c(b)
                    ])
                ]);
            });
    }
}
init();

/**
 * this is a rudimentary example of auto-generating layouts, e.g., Templates.
 * eventually, more templates will be generated via these URL param conditions
 */
function stage_load_new_content_from_object(match) {
    content_body.empt();
    content_body.cch(match.content);
    tree.stage.header.title.cch(match.title ?? "No title");
    tree.header.title.label.cch(match.title ?? "No title");
    tree.header.title.img.attr({ src: match.image ?? "https://placehold.co/1x1/lightgray/lightgray" });
    tree.stage.header.thumbnail.attr({ src: match.image ?? "https://placehold.co/1x1/lightgray/lightgray+text=v" });
    tree.stage.header.background.attr({ src: match.image ?? "https://placehold.co/1x1/lightgray/lightgray" });
    tree.stage.header.properties.empt();
}
