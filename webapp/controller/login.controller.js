sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("ui5demoapp.controller.login", {
        onInit() {
        },

        onLoginPress(){
            const sUserName = this.getView().byId("username").getValue();
            const sPassword = this.getView().byId("password").getValue();

            if(sUserName === "admin" && sPassword === "admin"){
                this.getOwnerComponent().getRouter().navTo("RouteMain");
            } else {
                MessageToast.show("Invalid username or password!");
            }
        }
    });
});