/** 
 * title: mini-reader.js
 */

import { Element, Image } from "../../../wiki/lib.js";
import { tree } from "../../tree.js";
import { database } from "../../../lib/com.editor/database.js";

/**
 * description: 
 */
function build() {
    return new Element('div').css_list('widget', 'mini-reader', 'container')
}

/**
 * type: main event handler
 */
window.addEventListener('pointerover', function (e) {

    if (e.target.tagName === "A") {

        /**
         * stage: link
         */
        const a = e.target;
        const href = a.href;
        const id = String(href.split("#/").slice(1));
        console.log(id);

        /**
         * querying database to find matching entry reference so we can work with it's data programmatically
         */
        let match = database.find((i) => i.title === id);

        if (match == undefined) {
            match = {
                title: "No entry found",
                content: ""
            }
        }

        if (document.querySelector('.mini-reader') == null) {


            /**
             * step: create the container
             */
            const container = build();
            /**
             * step: position container to cursor
             */
            container.attr({ style: `top: ${e.pageY + 15}px; left: ${e.pageX + 15}px;` })
            /**
             * step: build ui based on dynamic event data (title, image, etc.)
             */
            container.chain([
                new Element('div').css_list('header', 'mini-reader').chain([
                    new Image({ src: match.image ?? "https://placehold.co/1x1/gray/gray" })
                ]),
                new Element('div').css_list('content', 'mini-reader').chain([
                    new Element('div').css_list('label').c(match.type ?? "Entry"),
                    new Element('b').c(match.title ?? "Not file").insert(new Element('i').css_list('material-symbols-outlined', 'f-r', 'faint').c('info')),
                    new Element('div').cch(match.content),

                ]),

            ])
            /**
             * stage: render to clientside
             */
            container.attach(tree.shell)

        } else {
        }
    }
});
window.addEventListener('pointerout', function (e) {
    if ((document.querySelector('.mini-reader'))) {
  
            document.querySelector('.mini-reader').remove();

    }
})