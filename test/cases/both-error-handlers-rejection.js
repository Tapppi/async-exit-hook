'use strict';
const exitHook = require('./../../index');
const stub = require('./stub');

exitHook(cb => {
	setTimeout(() => {
		stub.called();
		cb();
	}, 50);
	stub.called();
});

exitHook.uncaughtExceptionHandler(() => {
	stub.reject('uncaughtExceptionHandler should not be called on unhandledRejection');
});

exitHook.unhandledRejectionHandler((err, cb) => {
	setTimeout(() => {
		stub.called();
		cb();
	}, 50);
	if (!err || err.message !== 'test-both-rejection') {
		stub.reject(`Unexpected error in unhandledRejectionHandler: ${err && err.message}`);
	}
	stub.called();
});

stub.addCheck(4);

(() => {
	return Promise.reject(new Error('test-both-rejection'));
})();
