sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function(Controller) {
    "use strict";

    return Controller.extend("ui5demoapp.controller.Main",{
        onInit(){
            const oModel = this.getOwnerComponent().getModel();
            console.log({oModel});
            oModel.read("/Products", {
                success: (oData) => {
                    console.log({oData});
                },
                error: (oError) => {
                    console.error({oError});
                }
            });
        },

        onItemPress(oEvent){
            console.log("Item pressed");
            const oItem = oEvent.getSource();
            const oContext = oItem.getBindingContext();
            const sPath = oContext.getPath();
            const oModel = this.getOwnerComponent().getModel();
            const oProduct = oModel.getObject(sPath);
            console.log({oProduct});
            this.getOwnerComponent().getRouter().navTo("RouteOverviewPage", {
                productId: oProduct.ProductID
            });
        }
        
    })
})