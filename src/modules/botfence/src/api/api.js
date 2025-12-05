import axios from 'axios';

const BASE_URL = 'https://rm.prod-rayadgroup.com';

// Fetch Top Blocked IPs
export const getTopBlockedIps = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/botfence-svc/SessionAndBehaviorAnalysis/get-top-blocked-ips`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Top Blocked IPs:', error);
    throw error;
  }
};

// Fetch Critical Application Paths
export const getCriticalApplicationPaths = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/botfence-svc/SessionAndBehaviorAnalysis/get-critical-application-paths`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Critical Application Paths:', error);
    throw error;
  }
};

// Fetch Top Countries Bot Traffic
export const getTopCountriesBotTraffic = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/botfence-svc/SessionAndBehaviorAnalysis/get-top-countries-bot-traffic`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Top Countries Bot Traffic:', error);
    throw error;
  }
};

// Fetch Overview Stats
export const getOverviewStats = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/botfence-svc/dashboard/get-overview-stats`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Overview Stats:', error);
    throw error;
  }
};

// Fetch Geo Distribution
export const getGeoDistribution = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/botfence-svc/dashboard/get-geo-distribution`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Geo Distribution:', error);
    throw error;
  }
};


//Fetch Most Affected Routes
export const getMostAffectedRoutes = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/botfence-svc/dashboard/get_most_affected_routes`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Most Affected Routes:', error);
    throw error;
  }
}
// Fetch Bot Activity Trend
export const getBotActivityTrend = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/botfence-svc/dashboard/get_Bot_Activity_trend`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Bot Activity Trend:', error);
    throw error;
  }
};

export const getTopAffectedUrls = async (period = 'this_year') => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/botfence-svc/dashboard/critical-paths/top?period=${period}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Critical Application Paths:', error);
    throw error;
  }
};

// Export Top Blocked IPs as CSV
export const exportTopBlockedIps = async (filters = {}) => {
  try {
    const params = new URLSearchParams(filters).toString();

    const response = await axios.get(
      `${BASE_URL}/api/v1/botfence-svc/SessionAndBehaviorAnalysis/export-top-blocked-ips?${params}`,
      {
        responseType: 'blob', // Important! tells axios to expect binary data
      }
    );

    // Create a downloadable link for the CSV
    const blob = new Blob([response.data], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'top_blocked_ips_export.csv');
    document.body.appendChild(link);
    link.click();

    // Clean up
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error exporting Top Blocked IPs:', error);
    throw error;
  }
};

// Search Blocked IPs
export const searchBlockedIps = async (params = {}) => {
  try {
    const queryParams = new URLSearchParams(params).toString();
    const response = await axios.get(
      `${BASE_URL}/api/v1/botfence-svc/SessionAndBehaviorAnalysis/search-blocked-ip?${queryParams}`
    );
    return response.data;
  } catch (error) {
    console.error('Error searching blocked IPs:', error);
    throw error;
  }
};

// Botfence Report Generation API
export const getReportsBotfence = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/botfence-svc/SessionAndBehaviorAnalysis/get-report`);
    // console.log(response);
    return response.data;
  } catch (error) {
    console.error('Error fetching Top Blocked IPs:', error);
    throw error;
  }
};
