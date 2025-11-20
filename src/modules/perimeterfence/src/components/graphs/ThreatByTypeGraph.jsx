import React, { useEffect, useState, useRef } from 'react';
import * as echarts from 'echarts';
import { useSelector } from 'react-redux';

const ThreatsByTypeGraph = () => {
  const chartRef = useRef(null);

  const { data } = useSelector((state) => state.attackDistributionStat);

  const [typeData, setTypeData] = useState([]);

  useEffect(() => {
    const colors = [
      '#0E4DA6',
      '#327EEA',
      '#70ABFF',
      '#C3E0FE',
      '#8ECDF7',
      '#64A0DC',
      '#4178BE',
      '#2859A0',
      '#1C3E80',
      '#122960',
    ];

    if (data) {
      const transformed = Object.entries(data).map(([name, value], index) => ({
        name,
        value: value.count,
        color: colors[index % colors.length],
      }));

      setTypeData(transformed);
    }
  }, [data]);

  useEffect(() => {
    if (!chartRef.current) return;

    const chartInstance = echarts.init(chartRef.current);

    const option = {
      tooltip: {
        trigger: 'item',
        formatter: '{b}<br/>{c} ({d}%) threats',
        backgroundColor: '#fff',
        borderColor: '#ddd',
        borderWidth: 1,
        textStyle: {
          color: '#1B1B1B',
          fontWeight: 500,
          fontSize: 12,
          fontStyle: 'normal',
          lineHeight: 16,
        },
        padding: 10,
        extraCssText: `
          width: 135px;
          height: 60px;
          top: 835px; 
          left: 206px; 
          box-shadow: 0px 6px 15px -2px #00000029;
          border-radius: 10px;
          opacity: 1;
        `,
      },
      series: [
        {
          name: 'Threats by Type',
          type: 'pie',
          radius: ['55%', '75%'],
          center: ['50%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: true,
            position: 'inner',
            formatter: (params) => `${params.percent?.toFixed(0)}%`,
            fontSize: 13,
            fontWeight: 'bold',
            color: '#333',
          },
          labelLine: {
            show: false,
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.3)',
            },
          },
          data: typeData.map((item) => ({
            name: item.name,
            value: item.value,
            itemStyle: { color: item.color },
          })),
        },
      ],
    };

    chartInstance.setOption(option);

    const handleResize = () => {
      chartInstance.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      chartInstance.dispose();
      window.removeEventListener('resize', handleResize);
    };
  }, [typeData]);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <div
        ref={chartRef}
        style={{
          width: '350px',
          height: '350px',
          flexShrink: 0,
        }}
        className='-ml-12 -mt-8'
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
        className='ml-72 -mt-72'
      >
        {typeData.map((item) => (
          <div
            key={item.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                backgroundColor: item.color,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: '16px',
                color: '#333',
                fontWeight: 400,
              }}
            >
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreatsByTypeGraph;
