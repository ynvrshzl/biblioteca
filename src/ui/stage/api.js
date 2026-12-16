/**
 * import format templates so they can initalize internal functions
 */
import "../formats/book.js"
import "../formats/default.js"
import "../formats/file.js"

/**
 * every format calls this class to define a structured template.
 * each template contains 3 parts: ...
 */
export class Format {
    constructor(){
        this.body = function(){};
    }
    /**
     * configure the layout in this
     */
    setly(){
        this.body = null;
    }
    init(){
        formats.push(this);
    }
}

/**
 * templates, views, formats
 * doc: The basic idea behind 'formats' is auto-building UI layouts, based on conditional setup. This is in essence, building format template layouts for serving kinds of application content.
 */
export const formats = [];

export function view(a){
    /**
     * based on the string name provided, attempt to load the respective format
     */

}