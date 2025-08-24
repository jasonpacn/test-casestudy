sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter"
], function (Controller, Filter, FilterOperator, Sorter) {
    "use strict";

    return Controller.extend("sapips.training.odata.controller.Main", {
        onInit: function () {
            // get the table by ID
            let oTable = this.byId("productTable");

            // get the item binding
            let oBinding = oTable.getBinding("items");

            if (oBinding) {
                // sort by product name
                let oSorter = new Sorter("ProductName", false);

                // exclude discontinued
                let oFilter = new Filter("Discontinued", FilterOperator.EQ, false);

                // sorting and filtering
                oBinding.sort(oSorter);
                oBinding.filter([oFilter]);
            }
        },  
        

        onItemPress: function (oEvent) {
            let oSelectedItem = oEvent.getSource();
            let oContext = oSelectedItem.getBindingContext();
            let sPath = oContext.getPath();

            console.log("Pressed item with ProductID:", sProductID);

            let oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteDetail", {
                productPath: encodeURIComponent(sPath)
            });
        },
        
        
        onViewPress: function () {
            var oTable = this.byId("productTable");
            var oSelectedItem = oTable.getSelectedItem();

            if (!oSelectedItem) {
                sap.m.MessageToast.show("Please select a product first.");
                return;
            }

            var oContext = oSelectedItem.getBindingContext();
            var sPath = oContext.getPath().substr(1); 

            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteDetail", {
                productPath: sPath
            });
        }




    });
});
