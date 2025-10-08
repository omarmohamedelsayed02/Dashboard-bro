// PageAnalyticsSidebar.tsx (ملف الرسوم البيانية الموحد والكامل)
import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import { LineChart } from "@mui/x-charts/LineChart"; 
import { PieChart } from "@mui/x-charts/PieChart"; 
import { useTheme } from "@mui/material/styles";
// ----------------------------------------------------
// 1. تعريف وتوليد البيانات (شامل ومكتمل)
// ----------------------------------------------------

interface ChartPoint { time: number | string; value: number; [key: string]: any; }
interface PageDetails { 
    id: number; 
    title: string; 
    status: 'Live' | 'Draft' | 'Archived'; 
    users: number; 
    eventCount: number; 
    viewsPerUser: number; 
    avgTime: string; 
    dailyConversions: number; 
    userChartData: ChartPoint[]; 
    conversionChartData: ChartPoint[]; 
}

const generate30DayData = (startValue: number, endValue: number, shapeType: 'increase' | 'decrease' | 'volatile'): ChartPoint[] => {
    const days = 30;
    const data: ChartPoint[] = [];
    for (let i = 0; i < days; i++) {
        let value: number;
        const trendFactor = i / (days - 1);
        const linearValue = startValue + (endValue - startValue) * trendFactor;
        let fluctuation = (Math.random() * 40) - 20; 
        if (shapeType === 'volatile') { fluctuation = (Math.random() * 60) - 30; }
        value = linearValue + fluctuation;
        value = Math.min(Math.max(value, 300), 750);
        data.push({ time: i + 1, value: Math.round(value) });
    }
    return data;
};

const generateMetricVolatileData = (baseValue: number, change: number): ChartPoint[] => {
    const days = 30;
    const data: ChartPoint[] = [];
    const volatilityFactor = 0.2; 
    
    let start, end;
    if (change > 0) {
        start = baseValue / (1 + change / 100);
        end = baseValue;
    } else if (change < 0) {
        start = baseValue / (1 - change / 100);
        end = baseValue;
    } else {
        start = baseValue;
        end = baseValue;
    }

    for (let i = 0; i < days; i++) {
        const trendFactor = i / (days - 1);
        const linearValue = start + (end - start) * trendFactor;
        const fluctuation = (Math.random() - 0.5) * linearValue * volatilityFactor;
        let value = linearValue + fluctuation;
        value = Math.max(0, value);
        data.push({ time: i + 1, value: Math.round(value) });
    }
    return data;
};

// 💡 دالة جديدة لتوليد بيانات الأرباح من 2005 إلى 2025
const generateLongTermRevenueData = (): ChartPoint[] => {
    const data: ChartPoint[] = [];
    let currentDate = new Date('2005-01-01');
    const endDate = new Date('2025-12-31');
    let baseRevenue = 50000; 

    while (currentDate <= endDate) {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        baseRevenue += Math.random() * 5000 + (year - 2005) * 500;
        const fluctuation = (Math.random() - 0.5) * 0.4 * baseRevenue; 
        let revenue = Math.round(baseRevenue + fluctuation);
        
        revenue = Math.max(10000, revenue); 

        data.push({ 
            time: currentDate.getTime(), 
            value: revenue 
        });

        currentDate = new Date(year, month + 1, 1);
    }
    return data;
};

const longTermRevenueData = generateLongTermRevenueData(); 

// 💡 بيانات المقاييس الثلاثة لآخر 30 يومًا
const usersData30D = generateMetricVolatileData(720, 25); 
const conversionsData30D = generateMetricVolatileData(330, -25); 
const eventCountData30D = generateMetricVolatileData(450, 5); 

// 💡 دمج بيانات المقاييس الثلاثة في مجموعة بيانات واحدة
const combined30DData = usersData30D.map((u, index) => ({
    time: u.time,
    users: u.value,
    conversions: conversionsData30D[index].value,
    eventCount: eventCountData30D[index].value,
}));


// ... (باقي بيانات Table و PieChart كما هي) ...

const pageDataset: PageDetails[] = Array.from({ length: 20 }, (_, i) => { 
    // ... (PageDataset generation logic) ...
    const id = i + 1;
    const isLive = Math.random() > 0.3;
    const status = isLive ? 'Live' : (Math.random() > 0.5 ? 'Draft' : 'Archived');
    const userBase = Math.round(Math.random() * 2000 + 50);
    const conversionBase = Math.round(userBase * (Math.random() * 0.15 + 0.05));

    return {
        id: id,
        title: `/route/${id + 100}-${status.toLowerCase()}${id % 5}`,
        status: status,
        users: userBase,
        eventCount: Math.round(userBase * (Math.random() * 10 + 2)),
        viewsPerUser: parseFloat((Math.random() * 5 + 1).toFixed(1)),
        avgTime: `00:${Math.round(Math.random() * 55 + 5)}s`,
        dailyConversions: conversionBase,
        userChartData: generate30DayData(300 + Math.random() * 100, 600 + Math.random() * 150, 'volatile'), 
        conversionChartData: generate30DayData(300 + Math.random() * 100, 600 + Math.random() * 150, 'volatile'), 
    };
});

const TOP_COUNTRIES_DATA = [
    { id: 0, value: 18, label: 'USA', color: '#4CAF50' }, 
    { id: 1, value: 15, label: 'Brazil', color: '#FFC107' }, 
    { id: 2, value: 10, label: 'India', color: '#2196F3' }, 
    { id: 3, value: 9, label: 'Egypt', color: '#FF5722' }, 
    { id: 4, value: 8, label: 'England', color: '#9C27B0' }, 
    { id: 5, value: 7, label: 'France', color: '#00BCD4' }, 
    { id: 6, value: 7, label: 'Germany', color: '#FFEB3B' }, 
    { id: 7, value: 6, label: 'Poland', color: '#E91E63' },  
    { id: 8, value: 6, label: 'Australia', color: '#795548' }, 
    { id: 9, value: 9, label: 'Morocco', color: '#607D8B' }, 
];

const totalPercentage = TOP_COUNTRIES_DATA.reduce((sum, item) => sum + item.value, 0);
const remainingPercentage = Math.max(0, 100 - totalPercentage);

const newPieData = [
    ...TOP_COUNTRIES_DATA,
    { id: TOP_COUNTRIES_DATA.length, value: remainingPercentage, label: 'Other', color: '#9E9E9E' }, 
];

const countryFlags: { [key: string]: string } = {
    'USA': '🇺🇸', 'Brazil': '🇧🇷', 'India': '🇮🇳', 'Egypt': '🇪🇬', 'England': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    'France': '🇫🇷', 'Germany': '🇩🇪', 'Poland': '🇵🇱', 'Australia': '🇦🇺', 'Morocco': '🇲🇦',
    'Other': '🌍',
};

// ----------------------------------------------------
// 2. مكونات الرسوم البيانية والجدول
// ----------------------------------------------------

// 💡 المكون الجديد للمقاييس المدمجة
const CombinedMetricsChart: React.FC<{ data: any[] }> = ({ data }) => {
    const theme = useTheme();

    const currentUsers = data[data.length - 1]?.users || 0;
    const currentConversions = data[data.length - 1]?.conversions || 0;
    const currentEventCount = data[data.length - 1]?.eventCount || 0;

    return (
        <Card variant="outlined" sx={{ 
            boxShadow: 3, 
            p: 2, 
            width: '100%', 
            height: '100%' // هام للتناسق في Grid
        }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Typography variant="h6">Key Metrics Trend (Last 30 Days)</Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    <Typography variant="subtitle2" sx={{ color: theme.palette.info.main, fontWeight: 'bold' }}>Users: {currentUsers.toLocaleString()}</Typography>
                    <Typography variant="subtitle2" sx={{ color: theme.palette.success.main, fontWeight: 'bold' }}>Conversions: {currentConversions.toLocaleString()}</Typography>
                    <Typography variant="subtitle2" sx={{ color: theme.palette.warning.main, fontWeight: 'bold' }}>Events: {currentEventCount.toLocaleString()}</Typography>
                </Box>
            </Box>

            <Box sx={{ height: 350, width: '100%' }}>
                <LineChart
                    dataset={data}
                    xAxis={[{ 
                        scaleType: 'point', 
                        dataKey: 'time', 
                        label: 'Day of Period',
                        tickLabelStyle: { fill: theme.palette.text.secondary },
                    }]}
                    yAxis={[{ 
                        label: 'Count', 
                        tickLabelStyle: { fill: theme.palette.text.secondary }, 
                    }]}
                    series={[
                        { 
                            dataKey: 'users', 
                            label: 'Users', 
                            color: theme.palette.info.main, 
                            showMark: false 
                        },
                        { 
                            dataKey: 'conversions', 
                            label: 'Conversions', 
                            color: theme.palette.success.main, 
                            showMark: false 
                        },
                        { 
                            dataKey: 'eventCount', 
                            label: 'Event Count', 
                            color: theme.palette.warning.main, 
                            showMark: false 
                        },
                    ]}
                    margin={{ top: 20, right: 30, bottom: 50, left: 80 }}
                />
            </Box>
        </Card>
    );
};


// ... (باقي المكونات: SidebarNavigation, CountryPieChart, Sparkline, TableRow, TableHeader) ...

const SidebarNavigation: React.FC = () => {
    const theme = useTheme();
    const greenDotColor = theme.palette.success.main;

    const treeStructure = [
        { label: 'Product tree', children: [
            { label: 'Website', children: [
                { label: 'Home' },
                { label: 'Pricing' },
                { label: 'About us' },
                { label: 'Blog', children: [
                    { label: 'Announcements' },
                    { label: 'April lookahead' },
                    { label: "What's new" },
                    { label: 'Meet the team' },
                ]},
            ] },
            { label: 'Store', children: [ { label: 'Contact' }, { label: 'Help' }, ] },
            { label: 'Marketing' },
            { label: 'Development' },
        ] },
    ];

    const renderTreeItem = (node: any, level: number = 0) => (
        <Box key={node.label} sx={{ position: 'relative', ml: level * 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', py: 0.5 }}>
                {level > 0 && (
                    <Box sx={{ 
                        position: 'absolute', left: -12, top: 0, bottom: node.children ? -8 : 0, 
                        width: '1px', bgcolor: theme.palette.divider, height: '100%',
                    }}/>
                )}
                {level > 0 && (
                    <Box sx={{ 
                        position: 'absolute', left: -12, top: '50%', width: 12, height: '1px', 
                        bgcolor: theme.palette.divider, 
                    }}/>
                )}

                <Box sx={{ 
                    width: 8, height: 8, borderRadius: '50%', bgcolor: greenDotColor, mr: 1, 
                    flexShrink: 0, zIndex: 1, ml: level === 0 ? 0 : 0.5 
                }} />
                <Typography 
                    variant={level === 0 ? "subtitle1" : "body2"} 
                    sx={{ fontWeight: level === 0 ? 'bold' : 'normal' }}
                >
                    {node.label}
                </Typography>
            </Box>
            {node.children && node.children.map((child: any) => renderTreeItem(child, level + 1))}
        </Box>
    );

    return (
        <Card variant="outlined" sx={{ 
            p: 1, boxShadow: 3, height: 'auto', overflowY: 'hidden'
        }}>
            <Typography variant="h6" sx={{ p: 1 }}> Product Navigation </Typography>
            <Divider />
            <Box sx={{ pt: 1, pl: 2 }}>
                {treeStructure.map(node => renderTreeItem(node))}
            </Box>
        </Card>
    );
};

const CountryPieChart: React.FC = () => {
    const theme = useTheme();
    return (
        <Card variant="outlined" sx={{ 
            boxShadow: 3, p: 1, mt: 3, height: 380, display: 'flex', flexDirection: 'column' 
        }}>
            <Typography variant="h6" sx={{ p: 1 }}> Users by Country </Typography>
            <Box sx={{ flexGrow: 1, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <PieChart
                    series={[
                        {
                            data: newPieData,
                            // use the correct highlight key name (fade) and remove unknown series props
                            highlightScope: { fade: 'global', highlight: 'item' },
                            innerRadius: 80, outerRadius: 120, paddingAngle: 3, cornerRadius: 5,
                            arcLabel: ({ value }: any) => `${value}%`, arcLabelMinAngle: 45, 
                        },
                    ]}
                    height={300}
                    slotProps={{
                        legend: {
                            // keep only supported legend options here
                            direction: 'vertical',
                        },
                    }}
                >
                    <text x="50%" y="45%" textAnchor="middle" dominantBaseline="middle" fill={theme.palette.text.primary} style={{ fontSize: '1.8em', fontWeight: 'bold' }}> 234.3k </text>
                    <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle" fill={theme.palette.text.secondary} style={{ fontSize: '0.9em' }}> Total Users </text>
                </PieChart>

                {/* Custom legend rendered below the chart to avoid using unsupported slot props */}
                <Box sx={{ mt: 1, width: '100%', px: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    {newPieData.map(item => (
                        <Box key={item.id} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ width: 12, height: 12, bgcolor: item.color, borderRadius: 1 }} />
                            <Typography variant="body2" sx={{ flexGrow: 1 }}>{countryFlags[item.label] || '❓'} {item.label}</Typography>
                            <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>{item.value}%</Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Card>
    );
};

const Sparkline: React.FC<{ data: ChartPoint[]; color: string; }> = ({ data, color }) => (
    // ... (logic remains the same) ...
    <Box sx={{ width: 80, height: 20 }}>
        <LineChart
            dataset={data}
            xAxis={[{ scaleType: 'point', dataKey: 'time', tickLabelStyle: { display: 'none' } }]}
            yAxis={[{ tickLabelStyle: { display: 'none' } }]}
            series={[{ dataKey: "value", showMark: false, color: color, area: true }]}
            height={20}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        />
    </Box>
);

const TableRow: React.FC<PageDetails> = ({ title, status, users, dailyConversions, userChartData, conversionChartData }) => {
    // ... (logic remains the same) ...
    const theme = useTheme();
    const statusColor = status === 'Live' ? theme.palette.success.main : (status === 'Draft' ? theme.palette.warning.main : theme.palette.error.main);
    
    const cellStyles = {
        title: { flex: 4, minWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' },
        status: { flex: 1.5, minWidth: 100, display: { xs: 'none', sm: 'block' } }, 
        metric: { flex: 2.5, minWidth: 180, display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
    };

    return (
        <Box 
            sx={{ 
                display: 'flex', p: 1.5, borderBottom: `1px solid ${theme.palette.divider}`,
                alignItems: 'center', '&:last-child': { borderBottom: 'none' }
            }}
        >
            <Typography variant="body2" sx={cellStyles.title}>{title}</Typography>
            <Typography variant="caption" sx={{ ...cellStyles.status, color: statusColor, fontWeight: 'bold' }}>{status}</Typography>
            
            <Box sx={cellStyles.metric}>
                <Typography variant="body2">{users.toLocaleString()}</Typography>
                <Sparkline data={userChartData} color={theme.palette.info.light} />
            </Box>
            
            <Box sx={cellStyles.metric}>
                <Typography variant="body2">{dailyConversions.toLocaleString()}</Typography>
                <Sparkline data={conversionChartData} color={theme.palette.success.light} />
            </Box>
        </Box>
    );
};

const TableHeader: React.FC = () => {
    // ... (logic remains the same) ...
    const theme = useTheme();
    const headerStyles = {
        title: { flex: 4, minWidth: 200 }, 
        status: { flex: 1.5, minWidth: 100, display: { xs: 'none', sm: 'block' } }, 
        metric: { flex: 2.5, minWidth: 180 }, 
    };
    
    const headers = [
        { label: 'Page Title', style: headerStyles.title }, 
        { label: 'Status', style: headerStyles.status }, 
        { label: 'Users (30D Trend)', style: headerStyles.metric },
        { label: 'Conversions (30D Trend)', style: headerStyles.metric },
    ];

    return (
        <Box 
            sx={{ 
                display: 'flex', p: 1.5, backgroundColor: theme.palette.grey[100],
                borderBottom: `2px solid ${theme.palette.divider}`, fontWeight: 'bold',
                alignItems: 'center', borderRadius: '4px 4px 0 0',
                color: theme.palette.text.secondary 
            }}
        >
            {headers.map((header) => (
                <Typography key={header.label} variant="caption" sx={header.style}>
                    {header.label}
                </Typography>
            ))}
        </Box>
    );
};

// 💡 المكون مخطط الأرباح الكبير (كما هو)
const BigRevenueChart: React.FC<{ data: ChartPoint[] }> = ({ data }) => {
    const theme = useTheme();
    const [timeframe, setTimeframe] = React.useState<'Year' | 'Month' | 'Week'>('Year'); 
    
    const getFilteredData = React.useCallback(() => {
        if (timeframe === 'Year') {
            const annualDataMap = new Map<number, { sum: number, count: number }>();
            data.forEach(point => {
                const date = new Date(point.time as number);
                const year = date.getFullYear();
                if (!annualDataMap.has(year)) {
                    annualDataMap.set(year, { sum: 0, count: 0 });
                }
                annualDataMap.get(year)!.sum += point.value;
                annualDataMap.get(year)!.count += 1;
            });

            return Array.from(annualDataMap.entries()).map(([year, { sum, count }]) => ({
                time: String(year), 
                value: Math.round(sum / count),
            }));
        }
        
        if (timeframe === 'Month') {
             return data.slice(-12).map(point => ({
                ...point, 
                time: new Date(point.time as number).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
             }));
        }
        
        if (timeframe === 'Week') {
            const last4Months = data.slice(-4);
             return last4Months.map((point, index) => ({
                value: Math.round(point.value * (1 + (Math.random() - 0.5) * 0.1)), 
                time: `Week ${4 - index}`, 
             })).reverse();
        }

        return data;
    }, [data, timeframe]);
    
    const filteredData = getFilteredData();
    const totalRevenue = filteredData.reduce((sum, p) => sum + p.value, 0);

    const xAxisFormat = timeframe === 'Year' ? 'Year' : 'Time';
    const xAxisDataKey = 'time';
    
    return (
        <Card variant="outlined" sx={{ 
            boxShadow: 3, 
            p: 2, 
            width: '100%', 
            height: '100%' // هام للتناسق في Grid
        }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                    <Typography variant="h6">Total Revenue Analysis (2005 - 2025)</Typography>
                    <Typography variant="h4" color={theme.palette.success.main}>
                        {Math.round(totalRevenue).toLocaleString()}$
                    </Typography>
                </Box>
                
                <Box sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 1, display: 'flex' }}>
                    {['Week', 'Month', 'Year'].map((t) => (
                        <Box
                            key={t}
                            onClick={() => setTimeframe(t as 'Week' | 'Month' | 'Year')}
                            sx={{
                                p: 1,
                                cursor: 'pointer',
                                backgroundColor: timeframe === t ? theme.palette.primary.main : 'transparent',
                                color: timeframe === t ? theme.palette.common.white : theme.palette.text.primary,
                                '&:hover': {
                                    backgroundColor: timeframe !== t ? theme.palette.action.hover : undefined,
                                }
                            }}
                        >
                            <Typography variant="body2">{t}</Typography>
                        </Box>
                    ))}
                </Box>
            </Box>

            <Box sx={{ height: 350, width: '100%' }}>
                <LineChart
                    dataset={filteredData}
                    xAxis={[{ 
                        scaleType: 'band', 
                        dataKey: xAxisDataKey, 
                        label: xAxisFormat,
                        tickLabelStyle: { fill: theme.palette.text.secondary },
                    }]}
                    yAxis={[{ 
                        label: 'Revenue ($)', 
                        tickLabelStyle: { fill: theme.palette.text.secondary }, 
                        valueFormatter: (value: number | undefined) => `${Math.round(value ?? 0).toLocaleString()}$`,
                    }]}
                    series={[
                        { 
                            dataKey: 'value', 
                            label: 'Revenue', 
                            color: theme.palette.success.main, 
                            area: true, 
                            showMark: false 
                        },
                    ]}
                    margin={{ top: 20, right: 30, bottom: 50, left: 80 }}
                />
            </Box>
        </Card>
    );
};


// ----------------------------------------------------
// 3. المكون الرئيسي (PageAnalyticsSidebar)
// ----------------------------------------------------

export default function PageAnalyticsSidebar() {
    const minTableWidth = 750; 
    
    return (
        <Box 
            sx={{ 
                mt: 3, 
                p: 1, 
                display: 'flex', 
                flexDirection: 'column', 
                gap: 3,
                width: '100%', 
            }}
        >
            {/* ======================================= */}
            {/* 💡 صف المخططات الرئيسية (جنبًا إلى جنب) */}
            {/* ======================================= */}
            <Box 
                sx={{ 
                    display: 'grid', 
                    // تقسيم الصف إلى عمودين متساويين بنسبة 1fr لكل منهما، ويعودان فوق بعضهما في الشاشات الصغيرة
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
                    gap: 3 
                }}
            >
                {/* المخطط 1: المقاييس المدمجة (Users, Conversions, Events) */}
                <CombinedMetricsChart data={combined30DData} />

                {/* المخطط 2: الأرباح الكبيرة (Revenue 2005-2025) */}
                <BigRevenueChart data={longTermRevenueData} />
            </Box>


            {/* ======================================= */}
            {/* المحتوى أسفل المخططات (الجانبي والرئيسي) */}
            {/* ======================================= */}
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: 3 }}>
                
                {/* العمود الجانبي (Sidebar) */}
                <Box sx={{ 
                    width: { xs: '100%', lg: 320 }, 
                    flexShrink: 0, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 3 
                }}>
                    <SidebarNavigation />
                    <CountryPieChart />
                </Box>


                {/* الجزء الرئيسي (الجدول التحليلي) */}
                <Card variant="outlined" sx={{ 
                    boxShadow: 3, 
                    p: 0, 
                    flexGrow: 1, 
                    minWidth: { xs: '100%', lg: 450 } 
                }}>
                    <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
                        <Typography variant="h6" sx={{ p: 2 }}>
                            Page Analytics Details (Users & Conversions)
                        </Typography>
                        
                        <Box sx={{ maxHeight: 650, overflowY: 'auto', overflowX: 'auto' }}> 
                            <Box sx={{ minWidth: minTableWidth }}> 
                                <TableHeader />
                                {pageDataset.map((page) => (
                                    <TableRow key={page.id} {...page} />
                                ))}
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}