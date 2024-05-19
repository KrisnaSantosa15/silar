import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

type BarchartType = {
    type: "totalPlaying" | "avgFCS" | "avgScore";
    chartData: any;
};

const BarChart = ({ type, chartData }: BarchartType) => {
    let currLabel, labels, datas;
    console.log(chartData);
    switch (type) {
        case "totalPlaying":
            currLabel = "Total Playing";
            labels = ["Adv", "Alp", "Num"];
            datas = [
                chartData?.adventures,
                chartData?.alphabets,
                chartData?.numbers,
            ];
            break;
        case "avgFCS":
            currLabel = "Average FCS (1-100)";
            labels = ["Fluency", "Clarity", "Comphrenesion"];
            datas = [
                parseInt(chartData?.avgFluency),
                parseInt(chartData?.avgClarity),
                parseInt(chartData?.avgComprehension),
            ];
            break;
        case "avgScore":
            currLabel = "Avg. Score by Games";
            labels = ["Adv", "Alp", "Num"];
            datas = [
                parseInt(chartData?.adventure?.avgScore),
                parseInt(chartData?.alphabet?.avgScore),
                parseInt(chartData?.number?.avgScore),
            ];
            break;
        default:
            break;
    }

    const data = {
        labels,
        datasets: [
            {
                label: "All Data",
                backgroundColor: "rgba(75,192,192,1)",
                borderColor: "rgba(75,192,192,1)",
                borderWidth: 1,
                borderRadius: 10,
                hoverBackgroundColor: "rgba(75,192,192,0.4)",
                hoverBorderColor: "rgba(75,192,192,1)",
                data: datas,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: "top" as const,
            },
            title: {
                display: true,
                text: currLabel,
            },
        },
    };

    return <Bar data={data} options={options} height={250} />;
};

export default BarChart;
