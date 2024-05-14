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

type Barchar = {
    type: "totalPlaying" | "durationPerSession" | "avgScore";
};

const BarChart = ({ type }: Barchar) => {
    let currLabel;
    switch (type) {
        case "totalPlaying":
            currLabel = "Total Playing";
            break;
        case "durationPerSession":
            currLabel = "Duration per-session (second)";
            break;
        case "avgScore":
            currLabel = "Avg. Score";
            break;
        default:
            break;
    }

    const data = {
        labels: ["M1", "M2", "M3", "M4"],
        datasets: [
            {
                label: "March Data",
                backgroundColor: "rgba(75,192,192,1)",
                borderColor: "rgba(75,192,192,1)",
                borderWidth: 1,
                borderRadius: 10,
                hoverBackgroundColor: "rgba(75,192,192,0.4)",
                hoverBorderColor: "rgba(75,192,192,1)",
                data: [65, 59, 80, 81],
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: "top",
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
