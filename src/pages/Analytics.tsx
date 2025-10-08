// src/pages/Analytics.tsx

import * as React from 'react';
import Grid from '@mui/material/Grid';
import { 
    Box, 
    Typography, 
    Paper, 
    Button, 
    useTheme, 
    Divider, 
    Menu, 
    MenuItem,
    Breadcrumbs,
    IconButton,
} from '@mui/material';
import { useLocation } from 'react-router-dom'; 
import { BarChart, LineChart, PieChart, ScatterChart } from '@mui/x-charts'; 
import { motion } from 'framer-motion';

// Icons
import FilterListIcon from '@mui/icons-material/FilterList';
import RefreshIcon from '@mui/icons-material/Refresh';

// Dummy Data Generator
const generateScatterData = (count: number) => 
    Array.from({ length: count }, () => ({
        x: Math.random() * 100, y: Math.random() * 100, id: Math.random(),
    }));

// Dummy Data
const data = {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    q3_months: ['Jul', 'Aug', 'Sep'],
    visits: [4000, 3000, 5500, 8000, 6500, 9500],
    revenue_q2: [120, 150, 180, 220, 190, 250], 
    revenue_q3: [260, 240, 300],
    avgSessionTime: [450, 380, 420, 510, 490, 550],
    devices: [
        { value: 65, label: 'Desktop' },
        { value: 25, label: 'Mobile' },
        { value: 10, label: 'Tablet' }
    ],
    bounceRate: [38, 35, 42, 33, 31, 29], 
};

// Filter Button
interface DynamicFilterButtonProps {
    onSelect: (period: 'Q2' | 'Q3') => void;
    currentPeriod: 'Q2' | 'Q3';
}
const DynamicFilterButton: React.FC<DynamicFilterButtonProps> = ({ onSelect, currentPeriod }) => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => { setAnchorEl(event.currentTarget); };
    const handleClose = (period: 'Q2' | 'Q3' | 'close') => {
        setAnchorEl(null);
        if (period !== 'close') { onSelect(period); }
    };
    return (
        <Box>
            <Button onClick={handleClick} variant="outlined" startIcon={<FilterListIcon />}>
                {currentPeriod === 'Q2' ? 'Q2 Performance' : 'Q3 Performance'}
            </Button>
            <Menu anchorEl={anchorEl} open={open} onClose={() => handleClose('close')}>
                <MenuItem onClick={() => handleClose('Q2')}>Q2 Performance</MenuItem>
                <MenuItem onClick={() => handleClose('Q3')}>Q3 Performance</MenuItem>
            </Menu>
        </Box>
    );
};

const Analytics: React.FC = () => {
    const theme = useTheme();
    const location = useLocation(); 
    const [period, setPeriod] = React.useState<'Q2' | 'Q3'>('Q2');
    const [scatterData, setScatterData] = React.useState(generateScatterData(60));

    const chartData = period === 'Q2' ? data.revenue_q2 : data.revenue_q3;
    const chartLabels = period === 'Q2' ? data.months.slice(0, chartData.length) : data.q3_months;

    const getPageName = (pathname: string) => {
        const name = pathname.split('/').pop();
        return name ? name.charAt(0).toUpperCase() + name.slice(1) : 'Home'; 
    };

    const handleRefresh = () => {
        setScatterData(generateScatterData(60));
    };

    return (
        <Box 
            sx={{ 
                p: { xs: 2, sm: 3 }, 
                pt: 0, 
                width: '100%', 
                flexGrow: 2, 
                minWidth: "1160px", 
                margin:'0 auto', 
            }}
        > 
            {/* Breadcrumbs */}
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3, fontSize: "0.9rem" }}>
                <Typography sx={{ color: "text.secondary" }}>Dashboard</Typography>
                <Typography sx={{ fontWeight: 600, color: "text.primary" }}>
                    {getPageName(location.pathname)}
                </Typography>
            </Breadcrumbs>

            <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 700 }}>
                📈 In-Depth Performance Analytics
            </Typography>

            {/* KPIs - Grid Container */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {[
                    { label: "Total Visitors", value: "42,300", color: theme.palette.info.main },
                    { label: "Revenue (YTD)", value: "$1.2M", color: theme.palette.success.main },
                    { label: "Avg. Conversion", value: "4.8%", color: theme.palette.warning.main },
                    { label: "Active Campaigns", value: "12", color: theme.palette.error.main },
                ].map((kpi, index) => (
                    <Grid component="div" key={index}> {/* ✅ عنصر Grid الابن مُصحَّح */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.1 }}>
                            <Paper elevation={3} sx={{ p: 3, textAlign: "center" }}>
                                <Typography variant="h6" sx={{ fontWeight: 600, color: kpi.color }}>
                                    {kpi.value}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {kpi.label}
                                </Typography>
                            </Paper>
                        </motion.div>
                    </Grid>
                ))}
            </Grid>
            
            {/* Charts Section Container */}
            <Grid container spacing={3}>
                
                {/* 1. Revenue & Engagement */}
                <Grid component="div"> {/* ✅ عنصر Grid الابن مُصحَّح */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Paper elevation={4} sx={{ p: 3, mb: 4 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                    💸 Revenue & Engagement Trends
                                </Typography>
                                <DynamicFilterButton currentPeriod={period} onSelect={setPeriod} />
                            </Box>
                            <Divider sx={{ mb: 3 }} />
                            <LineChart
                                series={[{ data: chartData, label: 'Revenue ($k)', color: theme.palette.success.main }]}
                                xAxis={[{ scaleType: 'point', data: chartLabels }]}
                                height={400}
                                margin={{ left: 60, right: 10 }}
                                sx={{ direction: 'ltr' }}
                            />
                        </Paper>
                    </motion.div>
                </Grid>

                {/* 2. Acquisition & Devices */}
                <Grid  component="div"> {/* ✅ عنصر Grid الابن مُصحَّح */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Paper elevation={4} sx={{ p: 3, mb: 4 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                                🎯 User Acquisition & Device Split
                            </Typography>
                            <Divider sx={{ mb: 3 }} />
                            <Grid container spacing={3}> {/* Grid داخلي (Container) */}
                                <Grid component="div"> {/* ✅ عنصر Grid الابن مُصحَّح */}
                                    <PieChart
                                        series={[{ 
                                            data: [
                                                { value: 450, label: 'Organic Search', color: theme.palette.primary.main },
                                                { value: 250, label: 'Paid Ads', color: theme.palette.warning.main },
                                                { value: 150, label: 'Social Media', color: theme.palette.info.main },
                                                { value: 100, label: 'Direct/Referral', color: theme.palette.error.main },
                                            ],
                                            innerRadius: 60,
                                            outerRadius: 160,
                                            paddingAngle: 3,
                                        }]}
                                        height={400}
                                        width={500}
                                    />
                                </Grid>
                                <Grid component="div"> {/* ✅ عنصر Grid الابن مُصحَّح */}
                                    <BarChart
                                        series={[{ data: data.devices.map(d => d.value), label: 'Usage (%)', color: theme.palette.primary.light }]}
                                        xAxis={[{ scaleType: 'band', data: data.devices.map(d => d.label) }]}
                                        height={400}
                                        margin={{ top: 10, bottom: 40, left: 40 }}
                                    />
                                </Grid>
                            </Grid>
                        </Paper>
                    </motion.div>
                </Grid>

                {/* 3. LTV & Scatter */}
                <Grid component="div"> {/* ✅ عنصر Grid الابن مُصحَّح */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Paper elevation={4} sx={{ p: 3, mb: 4 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                    💰 LTV vs. Total Cost & Scatter Analysis
                                </Typography>
                                <IconButton onClick={handleRefresh} title="Refresh Data" color="primary">
                                    <RefreshIcon />
                                </IconButton>
                            </Box>
                            <Divider sx={{ mb: 3 }} />
                            <ScatterChart
                                series={[{ data: scatterData.map(d => ({ x: d.x, y: d.y, id: d.id })) }]}
                                xAxis={[{ label: 'Total Acquisition Cost ($)' }]}
                                yAxis={[{ label: 'Customer Lifetime Value ($)' }]}
                                height={400}
                                margin={{ top: 30, right: 30, bottom: 50, left: 60 }}
                            />
                        </Paper>
                    </motion.div>
                </Grid>

                {/* 4. Campaign & Bounce Rate */}
                <Grid component="div"> {/* ✅ عنصر Grid الابن مُصحَّح */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Paper elevation={4} sx={{ p: 3, mb: 4 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                                📊 Campaign Performance & Bounce Rate
                            </Typography>
                            <Divider sx={{ mb: 3 }} />
                            <Grid container spacing={3}> {/* Grid داخلي (Container) */}
                                <Grid component="div"> {/* ✅ عنصر Grid الابن مُصحَّح */}
                                    <BarChart
                                        series={[
                                            { data: [50, 65, 40], label: 'Conversion Rate (%)', color: theme.palette.info.main },
                                            { data: [30, 45, 55], label: 'Avg. Revenue ($k)', color: theme.palette.error.main },
                                        ]}
                                        xAxis={[{ scaleType: 'band', data: ['Campaign A', 'Campaign B', 'Campaign C'] }]}
                                        height={400}
                                    />
                                </Grid>
                                <Grid component="div"> {/* ✅ عنصر Grid الابن مُصحَّح */}
                                    <LineChart
                                        series={[{ data: data.bounceRate, label: 'Bounce Rate (%)', color: theme.palette.warning.main }]}
                                        xAxis={[{ scaleType: 'point', data: data.months }]}
                                        height={400}
                                        margin={{ left: 50, right: 10 }}
                                    />
                                </Grid>
                            </Grid>
                        </Paper>
                    </motion.div>
                </Grid>
            </Grid>
        </Box>
    );
};
export default Analytics;