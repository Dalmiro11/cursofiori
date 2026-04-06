/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["cursofiori/invoices/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
