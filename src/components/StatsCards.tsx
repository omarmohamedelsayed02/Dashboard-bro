// StatsCards.tsx
import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { useTheme } from "@mui/material/styles";
import { LineChart } from "@mui/x-charts/LineChart"; 


// ----------------------------------------------------
// 1. بيانات توليد الرسوم البيانية (بدون تغيير)
// ----------------------------------------------------

interface ChartPoint {
    time: number;
    value: number;
    [key: string]: any; 
}

const generate30DayData = (startValue: number, endValue: number, shapeType: 'increase' | 'decrease' | 'volatile'): ChartPoint[] => {
    const days = 30;
    const data: ChartPoint[] = [];

    for (let i = 0; i < days; i++) {
        let value: number;
        const trendFactor = i / (days - 1);

        if (shapeType === 'increase') {
            const linearValue = startValue + (endValue - startValue) * trendFactor;
            value = linearValue + (Math.random() * 20) - 10;
        } else if (shapeType === 'decrease') {
            const linearValue = startValue + (endValue - startValue) * trendFactor;
            value = linearValue + (Math.random() * 20) - 10;
        } else {
            const parabolicFactor = 1 - Math.pow(2 * trendFactor - 1, 2);
            const midDip = (startValue + endValue) / 2 - 100; 
            value = startValue + (endValue - startValue) * trendFactor - (parabolicFactor * (startValue - midDip));
            value = value + (Math.random() * 40) - 20;
        }
        
        value = Math.min(Math.max(value, 300), 750);
        
        data.push({ time: i + 1, value });
    }
    return data;
};

interface StatCardData {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
    period: string;
    chartData: ChartPoint[]; 
}

const statsData: StatCardData[] = [
    {
        title: "Users",
        value: "720",
        change: "+25%",
        isPositive: true,
        period: "Last 30 days",
        chartData: generate30DayData(350, 720, 'increase'),
    },
    {
        title: "Conversions",
        value: "330",
        change: "-25%",
        isPositive: false,
        period: "Last 30 days",
        chartData: generate30DayData(680, 330, 'decrease'),
    },
    {
        title: "Event count",
        value: "450",
        change: "+5%",
        isPositive: true,
        period: "Last 30 days",
        chartData: generate30DayData(400, 450, 'volatile'),
    },
    {
        title: "Revenue",
        value: "$14.5k",
        change: "+12%",
        isPositive: true,
        period: "Last 30 days",
        chartData: generate30DayData(450, 650, 'increase'),
    },
];

// ----------------------------------------------------
// 3. مكون بطاقة المقياس الإحصائي (Stat Card) - تم تحسين التجاوب
// ----------------------------------------------------

const StatCard: React.FC<StatCardData> = ({ title, value, change, isPositive, period, chartData }) => {
    const theme = useTheme();
    const color = isPositive ? theme.palette.success.main : theme.palette.error.main;
    const Icon = isPositive ? ArrowUpwardIcon : ArrowDownwardIcon;

    const sparklineSeries = [
        {
            dataKey: "value",
            showMark: false,
            color: color, 
            area: true, 
        },
    ];

    return (
        <Card 
            variant="outlined" 
            sx={{ 
                // 🌟 التعديل: استخدام قيم مرنة لـ flex: 1 1 200px
                flex: '1 1 200px', 
                // 🌟 التعديل: إزالة maxWidth المعقدة والاعتماد على flex و gap لتوزيع المساحة
                height: 140, 
                boxShadow: 2,
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <CardContent sx={{ flexGrow: 1, pb: 0 }}>
                <Typography variant="h6" color="text.secondary" sx={{ fontSize: '1rem' }} gutterBottom>
                    {title}
                </Typography>
                <Typography variant="h4" component="div" sx={{ fontSize: '1.8rem' }}>
                    {value}
                </Typography>
                
                {/* منطقة الرسم البياني المصغر */}
                 <Box sx={{ height: 35, mt: 0.5, mb: -1 }}>
                    <LineChart
                        dataset={chartData}
                        // حذف المحاور لإنشاء Sparkline
                        series={sparklineSeries}
                        height={35}
                        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                    />
                </Box>
                
            </CardContent>
            
            {/* التغير في الأسفل */}
            <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                p: 1.5, 
                pt: 0.5, 
                borderTop: `1px solid ${theme.palette.divider}` 
            }}>
                <Icon sx={{ color: color, fontSize: 14, mr: 0.5 }} /> 
                <Typography variant="subtitle2" sx={{ color: color, mr: 1, fontSize: '0.8rem' }}>
                    {change}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                    {period}
                </Typography>
            </Box>
        </Card>
    );
};

// ----------------------------------------------------
// 4. المكون الرئيسي (StatsCards)
// ----------------------------------------------------

export default function StatsCards() { 
    return (
        <Box 
            sx={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: 3, 
                width: '100%',
            }}
        >
            {statsData.map((stat) => (
                <StatCard 
                    key={stat.title} 
                    {...stat} 
                />
            ))}
        </Box>
    );
}