/* eslint-disable @typescript-eslint/no-unused-vars */
import { all, spawn, call } from 'redux-saga/effects';
import { latest } from '../sagaBuilders'; // using your builders
import {
	fetchVendorStat,
	fetchVendorStatSuccess,
	fetchVendorStatFailure,
	fetchRiskyVendorStat,
	fetchRiskyVendorStatSuccess,
	fetchRiskyVendorStatFailure,
	fetchThreatDistributionStat,
	fetchThreatDistributionStatSuccess,
	fetchThreatDistributionStatFailure,
	fetchAttackDistributionStat,
	fetchAttackDistributionStatSuccess,
	fetchAttackDistributionStatFailure,
	fetchVendorListStat,
	fetchVendorListStatSuccess,
	fetchVendorListStatFailure,
	fetchVendorDetailsFailure,
	fetchVendorDetailsSuccess,
	fetchVendorDetails,
	fetchAllVendor,
	fetchAllVendorSuccess,
	fetchAllVendorFailure,
	fetchVendorHeatmapFailure,
	fetchVendorHeatmapSuccess,
	fetchVendorHeatmap,
	fetchloginData,
	fetchloginDataSuccess,
	fetchloginDataFailure,
} from './reducer';

import {
	getAllVendors,
	getAttackDistribution,
	getThreatDistribution,
	getTopRiskyVendors,
	getVendorDetails,
	getVendorHeatmap,
	getVendorList,
	getVendorStats,
	postLoginDetails,
} from '../../repositories/dashboard/dashboard';

export const watchVendorStat = latest(
	fetchVendorStat,
	getVendorStats,
	fetchVendorStatSuccess,
	fetchVendorStatFailure,
	{ timeoutMs: 10_000 }
);
export const watchRiskyVendorStat = latest(
	fetchRiskyVendorStat,
	getTopRiskyVendors,
	fetchRiskyVendorStatSuccess,
	fetchRiskyVendorStatFailure,
	{ timeoutMs: 10_000 }
);
export const watchThreatDistributionStat = latest(
	fetchThreatDistributionStat,
	getThreatDistribution,
	fetchThreatDistributionStatSuccess,
	fetchThreatDistributionStatFailure,
	{ timeoutMs: 10_000 }
);
export const watchAttackDistributionStat = latest(
	fetchAttackDistributionStat,
	getAttackDistribution,
	fetchAttackDistributionStatSuccess,
	fetchAttackDistributionStatFailure,
	{ timeoutMs: 10_000 }
);

export const watchVendorList = latest(
	fetchVendorListStat,
	getVendorList,
	fetchVendorListStatSuccess,
	fetchVendorListStatFailure,
	{ timeoutMs: 10_000 }
);
export const watchVendorDetails = latest(
	fetchVendorDetails,
	getVendorDetails,
	fetchVendorDetailsSuccess,
	fetchVendorDetailsFailure,
	{ timeoutMs: 10_000 }
);
export const watchAllVendors = latest(
	fetchAllVendor,
	getAllVendors,
	fetchAllVendorSuccess,
	fetchAllVendorFailure,
	{ timeoutMs: 10_000 }
);
export const watchVendorHeatmap = latest(
	fetchVendorHeatmap,
	getVendorHeatmap,
	fetchVendorHeatmapSuccess,
	fetchVendorHeatmapFailure,
	{ timeoutMs: 10_000 }
);
export const watchLoginData = latest(
	fetchloginData,
	postLoginDetails,
	fetchloginDataSuccess,
	fetchloginDataFailure,
	{ timeoutMs: 10_000 }
);
export function* vendorStatRootSaga() {
	const watchers = [
		watchVendorStat,
		watchRiskyVendorStat,
		watchThreatDistributionStat,
		watchAttackDistributionStat,
		watchVendorList,
		watchVendorDetails,
		watchAllVendors,
		watchVendorHeatmap,
		watchLoginData,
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
