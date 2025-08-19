sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel"
], function(Controller, JSONModel) {
	"use strict";

	return Controller.extend("converted.customizingrequestview.controller.CustomizingRequestView", {
		onInit: function() {
			// Load mock data.  Use relative paths that will work in both development and deployment
			const oModel = new JSONModel();
			oModel.loadData("model/mockData/mockData.json"); //Replace with your mock data file if needed
			this.getView().setModel(oModel);
		},

		onActionOwnRequests: function() {
			// This method would typically handle the action of filtering or displaying
			// only the customizing requests created or owned by the current user.
			console.log("Own Requests button pressed.  Implement filtering logic here.");
		},

		onActionCancel: function() {
			// This method would handle the action of cancelling the dialog.
			// If this view is displayed in a popup window, it would typically close it.
			console.log("Cancel button pressed.  Implement closing dialog logic here.");
		}
	});
});
