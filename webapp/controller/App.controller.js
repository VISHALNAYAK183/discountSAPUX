sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";
    return Controller.extend(
        "demo.discount.discount.controller.App",
    {
        onDiscount: function () {
            var sAmount =
                parseInt(this.byId("amount").getValue());
            var sDiscount =
                parseInt(this.byId("discount").getValue());     
            if (!sAmount || !sDiscount) {
                MessageToast.show(
                    "Please enter all details"
                );
                return;
            }    
            var sOutput = (sAmount*sDiscount)/100;
               
            this.byId("resultText")
                .setText(sOutput);
            MessageToast.show(
                "Data Displayed Successfully"
            );
        }
    });
});