(() => {
    log("Starting transparent widgets...");

    var app = r_msg2(
        r_class("UIApplication"),
        "sharedApplication"
    );

    var win = r_msg2(app, "keyWindow");

    // Your tweak code
})();
