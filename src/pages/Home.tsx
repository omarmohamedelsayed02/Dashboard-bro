// src/pages/Home.tsx
import * as React from 'react';
import { Box, Typography} from '@mui/material';
import Breadcrumbs from "@mui/material/Breadcrumbs";
// 💡 هنا سيتم استيراد وعرض مكوناتك الرسومية (Charts)
import StatsCards from '../components/StatsCards'; 
import PageAnalyticsSidebar from '../components/PageAnalyticsSidebar'; 
import Grid from '@mui/material/Grid';

// 🚨 ملاحظة: يجب أن تكون مسارات الاستيراد لمكوناتك صحيحة

export const HomePage: React.FC = () => {
    return (
        <Box sx={{ p: { xs: 1, sm: 3 }, pt: 0, width: '100%' }}>
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3, fontSize: "0.9rem" }}>
  <Typography sx={{ color: "text.secondary" }}>
    Dashboard
  </Typography>
  <Typography  sx={{ fontWeight: 600, color: "text.primary" }}>
    Home
  </Typography>
</Breadcrumbs>
            
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    {/* عرض الـ Stats Cards */}
                    <StatsCards />
                </Grid>
                
                <Grid item xs={12}>
                    {/* عرض الجزء الجانبي للتحليلات (الرسوم البيانية) */}
                    <PageAnalyticsSidebar />
                </Grid>
            </Grid>
            
            {/* محتوى إضافي لصفحة Dashboard */}
            <Typography variant="body1" sx={{ mt: 5, color: 'text.secondary' }}>
                Welcome back to your dashboard. Use the sidebar to navigate.
            </Typography>
        </Box>
    );
};
// تصدير الصفحة
export default HomePage;