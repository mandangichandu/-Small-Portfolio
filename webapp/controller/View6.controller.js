sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project6.controller.View6", {
        onInit: function() {
            var oData = {
                name: "Chandu",
                Subscribed: true,
                country: "IN",
                gender: 0

            };

            var oModel = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel);
        }
    });
});