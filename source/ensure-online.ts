import {setTimeout as delay} from 'node:timers/promises';
import {app, dialog, net} from 'electron';

function showWaitDialog(): void {
	const buttonIndex = dialog.showMessageBoxSync({
		message: 'You appear to be offline. Caprine requires a working internet connection.',
		detail: 'Do you want to wait?',
		buttons: [
			'Wait',
			'Quit',
		],
		defaultId: 0,
		cancelId: 1,
	});

	if (buttonIndex === 1) {
		app.quit();
	}
}

export default async (): Promise<void> => {
	await app.whenReady();

	if (!net.isOnline()) {
		const connectivityTimeout = setTimeout(showWaitDialog, 15_000);

		while (!net.isOnline()) {
			// eslint-disable-next-line no-await-in-loop
			await delay(1000);
		}

		clearTimeout(connectivityTimeout);
	}
};
