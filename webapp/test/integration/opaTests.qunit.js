/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["demo/discount/discount/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
