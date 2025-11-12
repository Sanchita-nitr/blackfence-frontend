/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useMemo, useRef } from 'react';
import * as echarts from 'echarts';

const HeatMapChart = ({ data }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  const severityColors = {
    Critical: '#FF676B',
    High: '#FFA500',  
    Medium: '#FADB15', 
    Low: '#5EB056',  
  };

  const severityList = useMemo(() => data?.severityList || [], [data]);

  const xAxisData = useMemo(
    () =>
      data?.top10vendors?.map((v) => {
        return v.vendorName.length > 25
          ? v.vendorName.substring(0, 25) + '...'
          : v.vendorName;
      }) || [],
    [data]
  );

  const series = useMemo(() => {
    if (!data?.top10vendors) return [];
    return severityList.map((severity) => ({
      name: severity,
      type: 'bar',
      stack: 'threats',
      barWidth: 27,
      itemStyle: {
        color: severityColors[severity] || '#6b7280',
        borderRadius: [5, 5, 0, 0],

      },
      data: data.top10vendors.map(
        (v) => v.severities[severity] || 0
      ),
    }));
  }, [data, severityList]);

  useEffect(() => {
    if (!chartRef.current || !data?.top10vendors) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const chart = chartInstance.current;
const breakTextByWords = (text, wordsPerLine) => {
  const words = text.split(' ');
  const lines = [];
  for (let i = 0; i < words.length; i += wordsPerLine) {
    lines.push(words.slice(i, i + wordsPerLine).join(' '));
  }
  return lines.join('<br/>');
};
const option = {
tooltip: {
  trigger: 'axis',
  formatter: (params) => {
    const vendorIndex = params[0].dataIndex;
    const vendor = data.top10vendors[vendorIndex];

    const severities = vendor.severities;
    let maxSeverity = 'Low';
    let maxValue = 0;
    for (const key in severities) {
      if (severities[key] > maxValue) {
        maxValue = severities[key];
        maxSeverity = key;
      }
    }

    const vendorNameWithBreaks = breakTextByWords(vendor.vendorName, 2);

   let tooltip = `
  <div style="
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
  ">
    <strong style="font-size:13px;">${vendorNameWithBreaks}</strong>
    <span style="
      display:inline-block;
      background-color:${severityColors[maxSeverity]};
      color:white;
      font-size:11px;
      padding:2px 6px;
      border-radius:4px;
    ">
      ${maxSeverity}
    </span>
  </div>
`;


    tooltip += `Total: ${vendor.total}<br/><br/>`;

    tooltip += `<div style="display:inline-block; background-color:#f3f4f6; padding:4px 8px; width:300px; border-radius:4px;">`;
    params.forEach((item) => {
      if (item.value > 0) {
        tooltip += `<div style="margin:2px 0;">${item.marker} ${item.seriesName}: ${item.value}</div>`;
      }
    });
    tooltip += `</div>`; 

    return tooltip;
  },
},
 legend: {
    data: severityList,
    top: 10,      
    left: 'center',
    textStyle: {
      fontSize: 12,
      color: '#333',
    },
    icon:'circle',
  },
  grid: { left: 60, right: 30, top: 60, bottom: 100, containLabel: true },
 xAxis: {
  type: 'category',
  name: 'Vendor Name',
  nameLocation: 'middle',
  nameGap: 55, 
  data: xAxisData,
  axisLabel: {
    rotate: 0,
    interval: 0,
    fontSize: 11,
    formatter: (value) => {
      return value.length > 10 ? value.substring(0,9) + '...' : value;
    },
  },
},

  yAxis: {
    type: 'value',
    name: 'Threat Count',
    nameLocation: 'middle',
    nameGap: 45,
    splitLine: { show: false },
  },
  series: series,
};

    chart.setOption(option, true);

    const handleResize = () => chart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [data, series, xAxisData, severityList]);

  useEffect(() => {
    return () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = null;
      }
    };
  }, []);

  if (!data || !data.top10vendors || data.top10vendors.length === 0)
    return (
      <div className="flex items-center justify-center h-[400px] w-full bg-gray-50 rounded-lg">
        <span className="text-gray-500 text-lg font-medium">
          No data available
        </span>
      </div>
    );

  return <div ref={chartRef} style={{ width: '100%', height: '100%' }} />;
};

export default HeatMapChart;