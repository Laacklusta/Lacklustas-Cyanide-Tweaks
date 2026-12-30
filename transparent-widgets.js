	// @param: slider | transparency | Transparency | 0.0 | 0.0-10.0

(() => {
    log("Widget Transparency loaded");

    var cls = r_class("SBWidgetViewController");

    if (cls) {
        log("Widget controller found");
    } else {
        log("Widget controller not found");
    }
})();
