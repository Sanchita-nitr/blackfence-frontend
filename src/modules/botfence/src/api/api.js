import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8000';

// Fetch Top Blocked IPs
export const getTopBlockedIps = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/SessionAndBehaviorAnalysis/get-top-blocked-ips`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Top Blocked IPs:', error);
    throw error;
  }
};

// Fetch Critical Application Paths
export const getCriticalApplicationPaths = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/SessionAndBehaviorAnalysis/get-critical-application-paths`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Critical Application Paths:', error);
    throw error;
  }
};

// Fetch Top Countries Bot Traffic
export const getTopCountriesBotTraffic = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/SessionAndBehaviorAnalysis/get-top-countries-bot-traffic`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Top Countries Bot Traffic:', error);
    throw error;
  }
};

// Fetch Overview Stats
export const getOverviewStats = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/dashboard/get-overview-stats`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Overview Stats:', error);
    throw error;
  }
};

// Fetch Geo Distribution
export const getGeoDistribution = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/dashboard/get-geo-distribution`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Geo Distribution:', error);
    throw error;
  }
};

//Fetch Most Affected Routes
export const getMostAffectedRoutes = async () =>{
  try{
    const response = await axios.get(`${BASE_URL}/api/v1/dashboard/get_most_affected_routes`);
    return response.data;
  }catch(error){
    console.error('Error fetching Most Affected Routes:', error);
    throw error;
  }
}
// Fetch Bot Activity Trend
export const getBotActivityTrend = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/v1/dashboard/get_Bot_Activity_trend`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Bot Activity Trend:', error);
    throw error;
  }
};
