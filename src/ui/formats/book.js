/**
 * type: format template
 * description: "Template view layout for 'book' format entity and content types."
 */
import { Format } from "../stage/api.js";
import { tree } from "../../tree.js";

new Format({
    label: 'book',
    body: layout,
    rule: 'format=book'
});

function layout() {
    tree.stage.header.cch();

}