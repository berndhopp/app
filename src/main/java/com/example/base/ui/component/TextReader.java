package com.example.base.ui.component;

import com.vaadin.flow.component.Tag;
import com.vaadin.flow.component.dependency.JsModule;
import com.vaadin.flow.component.dependency.NpmPackage;
import com.vaadin.flow.component.littemplate.LitTemplate;

@NpmPackage(value = "@gutenye/ocr-browser", version = "^1.4.8")
@JsModule("./text-reader.ts")
@Tag("text-reader")
public class TextReader extends LitTemplate {
}
