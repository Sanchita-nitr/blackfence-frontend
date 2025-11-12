/* eslint-disable @typescript-eslint/no-explicit-any */
import { request } from '../../repositories/request';
import { config } from '../../lib/config';
import {
  attackDistributionSchema,
  threatDistributionSchema,
  vendorDetailsDataSchema,
  VendorDetailsRespSchema,
  vendorHeatmapSchema,
  vendorListSchema,
  vendorStatSchema,
  vendorThreatStatsArraySchema,
} from '../../lib/types/vendorStat';

export const getVendorStats = (ctx) =>
  request(
    {
      method: 'get',
      serviceBase: config.API_BASE_URL,
      path: config.VENDOR_STATS,
    },
    ctx,
    vendorStatSchema,
    (res) => res.data
  );

export const getTopRiskyVendors = (ctx) =>
  request(
    {
      method: 'get',
      serviceBase: config.API_BASE_URL,
      path: config.TOP_RISKY_VENDORS,
    },
    ctx,
    vendorThreatStatsArraySchema
  );

export const getThreatDistribution = (ctx) =>
  request(
    {
      method: 'get',
      serviceBase: config.API_BASE_URL,
      path: config.THREAT_DISTRIBUTION,
    },
    ctx,
    threatDistributionSchema
  );

export const getAttackDistribution = (ctx) =>
  request(
    {
      method: 'get',
      serviceBase: config.API_BASE_URL,
      path: config.ATTACK_DISTRIBUTION,
    },
    ctx,
    attackDistributionSchema
  );

export const getVendorList = (params, ctx) =>
  request(
    {
      method: 'get',
      serviceBase: config.API_BASE_URL,
      path: config.VENDOR_LIST,
      params,
    },
    ctx,
    vendorListSchema
  );

export const getVendorDetails = (params, ctx) =>
  request(
    {
      method: 'get',
      serviceBase: config.API_BASE_URL,
      path: config.VENDOR_DETAILS,
      params,
    },
    ctx,
    vendorDetailsDataSchema
  );

export const getAllVendors = (params, ctx) =>
  request(
    {
      method: 'get',
      serviceBase: config.API_BASE_URL,
      path: config.ALL_VENDOR,
      params,
    },
    ctx,
    VendorDetailsRespSchema
  );

export const getVendorHeatmap = (params, ctx) =>
  request(
    {
      method: 'get',
      serviceBase: config.API_BASE_URL,
      path: config.VENDOR_HEATMAP,
      params,
    },
    ctx,
    vendorHeatmapSchema,
    (res) => res.data
  );

export const postLoginDetails = (credentials, ctx) =>
  request(
    {
      method: 'post',
      serviceBase: config.API_BASE_URL,
      path: config.LOGIN,
      data: credentials,
    },
    ctx
  );
