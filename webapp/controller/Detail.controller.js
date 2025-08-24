sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

        return Controller.extend("sapips.training.odata.controller.Detail", {
            
        

        onInit: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute("RouteDetail").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            var sProductPath = oEvent.getParameter("arguments").productPath;
            this.getView().bindElement("/" + sProductPath);
        },
        
        onEditPress: function () {
            var oContext = this.getView().getBindingContext();
            var sPath = oContext.getPath().substr(1); 

            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteEdit", {
                productPath: sPath
            });
        }

    });
});
