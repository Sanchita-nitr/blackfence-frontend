/* eslint-disable @typescript-eslint/no-unused-vars */
import { all, spawn, call } from 'redux-saga/effects';
import { latest } from '../sagaBuilders'; // using your builders
import {
	fetchReportHistory,
	fetchReportHistorySuccess,
	fetchReportHistoryFailure,
	fetchReportDownload,
	fetchReportDownloadSuccess,
	fetchReportDownloadFailure,
	fetchReportGenerate,
	fetchReportGenerateSuccess,
	fetchReportGenerateFailure,
} from './reducer';

import {
	getReportHistory,
	downloadReport,
	generateReport,
} from '../../repositories/report/report';

export const watchReportHistory = latest(
	fetchReportHistory,
	getReportHistory,
	fetchReportHistorySuccess,
	fetchReportHistoryFailure,
	{ timeoutMs: 10_000 }
);
export const watchDownloadReport = latest(
	fetchReportDownload,
	downloadReport,
	fetchReportDownloadSuccess,
	fetchReportDownloadFailure,
	{ timeoutMs: 10_000 }
);
export const watchGenerateReport = latest(
	fetchReportGenerate,
	generateReport,
	fetchReportGenerateSuccess,
	fetchReportGenerateFailure,
	{ timeoutMs: 10_000 }
);

export function* vendorReportRootSaga() {
	const watchers = [
		watchReportHistory,
		watchDownloadReport,
		watchGenerateReport,
	];

	yield all(
		watchers.map((w) =>
			spawn(function* resilient() {
				while (true) {
					try {
						yield call(w);
						break;
					} catch (_err) {
						// : log; loop restarts this watcher
					}
				}
			})
		)
	);
}
