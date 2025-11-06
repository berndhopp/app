import {css, html, LitElement, PropertyValues} from 'lit';
import {customElement} from 'lit/decorators.js';
import Ocr from "@gutenye/ocr-browser";

@customElement('text-reader')
export class TextReader extends LitElement {
    private ocr!: Ocr;

    protected async firstUpdated(_changedProperties: PropertyValues) {
        super.firstUpdated(_changedProperties);

        this.ocr = await Ocr.create({
            models: {
                detectionPath: '/assets/ch_PP-OCRv4_det_infer.onnx',
                recognitionPath: '/assets/ch_PP-OCRv4_rec_infer.onnx',
                dictionaryPath: '/assets/ppocr_keys_v1.txt'
            }
        })
    }

    render() {
        return html `Hi!`
    }
}