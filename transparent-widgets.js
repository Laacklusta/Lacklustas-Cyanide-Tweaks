// @param: slider | transparency | Widget Transparency | 0.0 | 0.0-10.0

(() => {
    log("Starting transparent widgets...");

    var seenWidgets = {}
    
    var app = r_msg2(
        r_class("UIApplication"),
        "sharedApplication"
    );

    var win = r_msg2(app, "keyWindow");

    var cls = r_class("SBWidgetViewController");

    if (!cls) {
        log("no widgets found")
        return
    }

    log("found a widget!!)
})();
