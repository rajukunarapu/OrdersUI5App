/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["ui5demoapp/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
