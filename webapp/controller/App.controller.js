sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/UIComponent"
], function(Controller, UIComponent) {
	"use strict";

	return Controller.extend("converted.customizingrequestview.controller.App", {
		onInit: function() {
			// Get the router instance.  Add error handling to prevent crashes if router isn't available.
			const oRouter = UIComponent.getRouterFor(this);
			if (!oRouter) {
				console.error("Router not found in App controller.  Navigation will not work.");
				return;
			}

			oRouter.attachBypassed(function(oEvent) {
				const sHash = oEvent.getParameter("hash");
				console.warn(`Route bypassed: ${sHash}.  Check routing configuration.`);
			});

			// Navigate to the main view if no hash is present.  Add timeout to ensure the router is ready
			if (!window.location.hash || window.location.hash === "#") {
				setTimeout(() => {
					oRouter.navTo("RouteMain");
				}, 100);
			}
		}
	});
});
