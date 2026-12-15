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

exitHook.unhandledRejectionHandler(() => {
	stub.reject('unhandledRejectionHandler should not be called on uncaughtException');
});

exitHook.uncaughtExceptionHandler((err, cb) => {
	setTimeout(() => {
		stub.called();
		cb();
	}, 50);
	if (!err || err.message !== 'test-both-exception') {
		stub.reject(`Unexpected error in uncaughtExceptionHandler: ${err && err.message}`);
	}
	stub.called();
});

stub.addCheck(4);

throw new Error('test-both-exception');
