import { Element } from "../../../lib/com.webtools3/main.js";
import { tree } from "../../tree.js";

export function main() {
    /**
     * todo: moving all of this to article/stage apis
     */
    if (tree.stage.src.querySelector('div.buffer')) {
        return;
    } else {
        const buffcomponent = new Element('div').css_list('buffer', 'component')
        tree.stage.insert(buffcomponent);
        buffcomponent.chain([
            new Element('div').css_list('buffer', 'indicator')
        ])
        buffcomponent.src.addEventListener('animationend', function (e) { buffcomponent.src.remove() }, { once: true })

    };

}