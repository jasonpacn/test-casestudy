
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("sapips.training.odata.controller.Edit", {
        onInit: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute("RouteEdit").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            var sProductPath = oEvent.getParameter("arguments").productPath;
            this.getView().bindElement("/" + sProductPath);
        },

        onSavePress: function () {
            var oModel = this.getView().getModel();
            var oContext = this.getView().getBindingContext();

            oModel.submitChanges({
                success: function () {
                    MessageToast.show("Product updated successfully.");

                    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                    oRouter.navTo("RouteDetail", {
                        productPath: this._sProductPath
                    });

                },
                error: function () {
                    MessageToast.show("Failed to update product.");
                }
            });
        }
    });
});
