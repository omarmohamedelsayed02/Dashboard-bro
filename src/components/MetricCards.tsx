// MetricCards.tsx
import * as React from 'react';
import { Box, Card, CardContent, Typography, Grid, useTheme, styled } from '@mui/material';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

// 1. تعريف واجهة (Interface) لبطاقة المقياس
interface MetricCardProps {
    title: string;
    value: string;
    icon: React.ReactElement;
    color: string;
}

// 2. بيانات البطاقات
const metricData: MetricCardProps[] = [
    { title: 'الإيرادات اليومية', value: '$1,245', icon: <AttachMoneyIcon />, color: '#4CAF50' },
    { title: 'العملاء الجدد', value: '189', icon: <PeopleIcon />, color: '#2196F3' },
    { title: 'نسبة النمو', value: '14.5%', icon: <BarChartIcon />, color: '#FF9800' },
    { title: 'متوسط الوقت', value: '4:15m', icon: <AccessTimeIcon />, color: '#9C27B0' },
];

// 3. المكون المنسق لبطاقة المقياس
const StyledCard = styled(Card)(({ theme }) => ({
    // خصائص أساسية للبطاقة
    borderRadius: theme.shape.borderRadius * 2,
    boxShadow: theme.shadows[3],
    overflow: 'hidden',
    position: 'relative',
    cursor: 'pointer',
    transition: 'box-shadow 0.3s ease-in-out',
    minHeight: 140,
    '&:hover': {
        boxShadow: theme.shadows[10],
    },
}));

// 4. المكون الوظيفي لبطاقة واحدة مع تأثير التموج (Ripple/Waving Effect)
const SingleMetricCard: React.FC<MetricCardProps> = ({ title, value, icon, color }) => {
    const theme = useTheme();
    // قيم الحركة
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const cardRef = React.useRef<HTMLDivElement>(null);

    // حساب إزاحة الدائرة بناءً على موقع الماوس
    const springX = useSpring(mouseX, { stiffness: 400, damping: 90 });
    const springY = useSpring(mouseY, { stiffness: 400, damping: 90 });
    
    // تحويل القيم إلى إزاحات نسبية (%)
    const rotateX = useTransform(springY, [-50, 50], ["15deg", "-15deg"]);
    const rotateY = useTransform(springX, [-50, 50], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        
        // حساب موقع الماوس بالنسبة لمركز البطاقة
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const centerX = width / 2;
        const centerY = height / 2;
        
        const offsetX = e.clientX - rect.left - centerX;
        const offsetY = e.clientY - rect.top - centerY;

        mouseX.set(offsetX);
        mouseY.set(offsetY);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            style={{ 
                height: '100%', 
                perspective: 1000, // لتمكين منظور ثلاثي الأبعاد
                rotateX, 
                rotateY,
                transformStyle: 'preserve-3d', // لضمان تطبيق التحويلات ثلاثية الأبعاد
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            transition={{ type: 'spring', stiffness: 100, damping: 10 }}
        >
            <StyledCard 
                sx={{ 
                    borderLeft: `5px solid ${color}`,
                    backgroundColor: theme.palette.mode === 'dark' 
                        ? theme.palette.background.default 
                        : theme.palette.background.paper,
                }}
            >
                {/* تأثير التموج (Ripple) - دائرة مشعة تتبع الماوس */}
                <motion.div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        borderRadius: 'inherit',
                        background: `radial-gradient(circle at center, ${color} 0%, transparent 70%)`,
                        opacity: useTransform(
                            useSpring(
                                useTransform(springX, (v) => Math.abs(v) + Math.abs(springY.get())),
                                { stiffness: 400, damping: 90 }
                            ),
                            [0, 100], // نطاق قيم الحركة (تقريبي)
                            [0, 0.15] // نطاق قيم الشفافية
                        ),
                        x: useTransform(springX, (v) => v),
                        y: useTransform(springY, (v) => v),
                        pointerEvents: 'none', // لضمان عدم حجب التفاعل
                        zIndex: 1,
                        scale: 3, // تكبير الدائرة لتبدو كتموج
                    }}
                />

                <CardContent sx={{ position: 'relative', zIndex: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Typography variant="body2" color="text.secondary" noWrap>
                            {title}
                        </Typography>
                        <Box sx={{ color: color, fontSize: 32 }}>
                            {icon}
                        </Box>
                    </Box>
                    
                    <Typography variant="h4" component="div" sx={{ fontWeight: 700, mt: 1, color: theme.palette.text.primary }}>
                        {value}
                    </Typography>
                    
                    <Typography variant="caption" sx={{ color: theme.palette.success.main, fontWeight: 500, mt: 1 }}>
                        +2.5% منذ الأمس
                    </Typography>
                </CardContent>
            </StyledCard>
        </motion.div>
    );
};
