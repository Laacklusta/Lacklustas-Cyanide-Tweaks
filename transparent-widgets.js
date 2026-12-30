// @param: switch | enabled | Run Widget Class Probe | true
//
// Transparent Widgets — Test 2
// READ-ONLY: class lookups only. No view traversal or UI changes.
// This replaces the unsafe alpha/traversal test.

(() => {
    log("=== TRANSPARENT WIDGETS TEST 2 ===");
    log("Mode: read-only class lookup");

    var names = [
        "SBHWidgetWrapperBackgroundView",
        "SBHWidgetWrapperView",
        "SBHWidgetContainerView",
        "SBHWidgetContainerViewController",
        "SBHWidgetViewController",
        "SBHShadowedWidgetView",
        "SBHPortaledShadowedWidgetView"
    ];

    for (var i = 0; i < names.length; i++) {
        var cls = r_class(names[i]);
        log(names[i] + ": " + (cls ? cls : "NOT FOUND"));
    }

    log("=== TEST 2 COMPLETE — NO UI CHANGES ===");
})();
