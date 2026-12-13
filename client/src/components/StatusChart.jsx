
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";

const COLORS = [
    "#6366f1",
    "#f59e0b",
    "#3b82f6",
    "#22c55e",
    "#ef4444"
];

function StatusChart({ applications }) {
    const statuses = [
        "Applied",
        "Assessment",
        "Interview",
        "Selected",
        "Rejected"
    ];

    const chartData = statuses.map((status) => ({
        name: status,
        value: applications.filter(
            (app) => app.status === status
        ).length
    }));

    return (
        <div className="chart-container">
            <h2>Application Status</h2>

            <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                    <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={95}
                        paddingAngle={4}
                    >
                        {chartData.map((entry, index) => (
                            <Cell
                                key={entry.name}
                                fill={COLORS[index]}
                            />
                        ))}
                    </Pie>

                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

export default StatusChart;
