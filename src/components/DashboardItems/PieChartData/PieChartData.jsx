
import React from 'react';
import {
    PieChart,
    Pie,
    Tooltip,
    Legend,
    Sector,
    ResponsiveContainer
} from 'recharts';

const PieChartData = ({
    sharedNews = 0,
    savedNews = 0,
    readNews = 0
}) => {

    // Chart data
    const data = [
        { name: 'Shared News', value: sharedNews },
        { name: 'Saved News', value: savedNews },
        { name: 'Read News', value: readNews },
    ];

    // Slice colours
    const COLORS = ['#6366f1', '#14b8a6', '#f59e0b'];

    // Custom slice shape
    const renderShape = (props) => {
        const { index, ...rest } = props;

        return (
            <Sector
                {...rest}
                fill={COLORS[index % COLORS.length]}
            />
        );
    };

    return (
        <div className="w-full h-80">

            <ResponsiveContainer width="100%" height="100%">
                <PieChart>

                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={110}
                        innerRadius={60}
                        paddingAngle={3}
                        label
                        shape={renderShape}
                    />

                    <Tooltip />
                    <Legend
    content={() => (
        <ul className="flex justify-center flex-wrap gap-4">
            {data.map((entry, index) => (
                <li
                    key={entry.name}
                    className="flex items-center gap-2 text-sm"
                >
                    <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index] }}
                    />
                    {entry.name}
                </li>
            ))}
        </ul>
    )}
/>

                </PieChart>
            </ResponsiveContainer>

        </div>
    );
};

export default PieChartData;
