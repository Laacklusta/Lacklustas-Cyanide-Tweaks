// @param: switch | enabled | Hide Widget Background | true

(() => {
    var enabled = true;
    var cls = r_class("SBHWidgetWrapperBackgroundView");

    if (!cls) {
        log("Widget background class not found");
        return;
    }

    var app = r_msg2(r_class("UIApplication"), "sharedApplication");
    var windows = r_msg2(app, "windows");
    var count = r_msg2(windows, "count");
    var hidden = 0;

    function scan(view, depth) {
        if (!view || depth > 40) return;

        if (r_msg2(view, "isKindOfClass:", cls)) {
            r_msg2_main(view, "setAlpha:", enabled ? 0.0 : 1.0);
            hidden++;
        }

        var children = r_msg2(view, "subviews");
        var n = r_msg2(children, "count");

        for (var i = 0; i < n; i++) {
            scan(r_msg2(children, "objectAtIndex:", i), depth + 1);
        }
    }

    for (var i = 0; i < count; i++) {
        var window = r_msg2(windows, "objectAtIndex:", i);
        scan(window, 0);
    }

    log("Widget background views changed: " + hidden);
})();
