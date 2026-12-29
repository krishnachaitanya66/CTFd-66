import { colorHash } from "@ctfdio/ctfd-js/ui";
import { cumulativeSum } from "../../math";
import { mergeObjects } from "../../objects";
import dayjs from "dayjs";

export function getOption(id, name, solves, awards, optionMerge) {
  let option = {
    title: {
      left: "center",
      text: "Score over Time",
      textStyle: {
        fontFamily: "Lato, sans-serif",
        fontSize: 16,
        fontWeight: 700,
        color: "#0A1628",
      },
    },
    tooltip: {
      trigger: "axis",
      backgroundColor: "#0A1628",
      borderColor: "#1E2F4A",
      textStyle: {
        color: "#F8FAFC",
      },
      axisPointer: {
        type: "line",
        lineStyle: {
          color: "#0B5FFF",
          type: "dashed",
        },
      },
    },
    legend: {
      type: "scroll",
      orient: "horizontal",
      align: "left",
      bottom: 0,
      data: [name],
    },
    toolbox: {
      feature: {
        saveAsImage: {},
      },
    },
    grid: {
      containLabel: true,
    },
    xAxis: [
      {
        type: "category",
        boundaryGap: false,
        data: [],
      },
    ],
    yAxis: [
      {
        type: "value",
        splitLine: {
          lineStyle: {
            color: "#E4ECF5",
          },
        },
      },
    ],
    dataZoom: [
      {
        id: "dataZoomX",
        type: "slider",
        xAxisIndex: [0],
        filterMode: "filter",
        height: 18,
        top: 38,
        borderColor: "#DCE4EF",
        fillerColor: "rgba(11, 95, 255, 0.14)",
        handleStyle: {
          color: "#0B5FFF",
        },
      },
    ],
    series: [],
  };

  const times = [];
  const scores = [];
  const total = solves.concat(awards);

  total.sort((a, b) => {
    return new Date(a.date) - new Date(b.date);
  });

  for (let i = 0; i < total.length; i++) {
    const date = dayjs(total[i].date);
    times.push(date.toDate());
    try {
      scores.push(total[i].challenge.value);
    } catch (e) {
      scores.push(total[i].value);
    }
  }

  times.forEach(time => {
    option.xAxis[0].data.push(time);
  });

  option.series.push({
    name: name,
    type: "line",
    smooth: 0.25,
    symbolSize: 7,
    lineStyle: {
      width: 2.5,
      color: "#0B5FFF",
    },
    label: {
      normal: {
        show: true,
        position: "top",
      },
    },
    areaStyle: {
      color: "rgba(11, 95, 255, 0.12)",
    },
    itemStyle: {
      normal: {
        color: "#0B5FFF",
      },
    },
    data: cumulativeSum(scores),
  });

  if (optionMerge) {
    option = mergeObjects(option, optionMerge);
  }
  return option;
}
