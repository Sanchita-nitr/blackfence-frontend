/* eslint-disable @typescript-eslint/no-explicit-any */
import { request } from '../../repositories/request';
import { config } from '../../lib/config';
import { ReportsHistoryResponseSchema } from '../../lib/types/report';

export const getReportHistory = (params, ctx) =>
  request(
    {
      method: 'get',
      serviceBase: config.API_BASE_URL,
      path: '/vendor-svc/report/report-history',
      params,
    },
    ctx,
    ReportsHistoryResponseSchema
  );

export const downloadReport = (ctx) =>
  request(
    {
      method: 'get',
      serviceBase: config.API_BASE_URL,
      path: '/vendor-svc/report/download-report',
    },
    ctx
  );

export const generateReport = (data, ctx) =>
  request(
    {
      method: 'post',
      serviceBase: config.API_BASE_URL,
      path: '/vendor-svc/report/generate-report',
      data,
    },
    ctx
  );

export const downloadReportFile = async (reportId) => {
  const response = await fetch(
    `${config.API_BASE_URL}${config.DOWNLOAD_REPORT}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ reportId }),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Download failed');
  }

  const contentDisposition = response.headers.get('Content-Disposition');
  const filenameMatch = contentDisposition?.match(/filename="(.+)"/);
  const filename = filenameMatch ? filenameMatch[1] : 'report.zip';

  const blob = await response.blob();

  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
};
