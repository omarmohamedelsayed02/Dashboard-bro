// DashboardLayout.tsx (معدل لدعم التوجيه - Routing)

import * as React from 'react';
import { styled, useTheme, alpha } from '@mui/material/styles';
import type { Theme, CSSObject } from '@mui/material/styles'; 
import type { AppBarProps as MuiAppBarProps } from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
// أيقونات السايد بار
import HomeIcon from '@mui/icons-material/Home';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import GroupIcon from '@mui/icons-material/Group';
import ChecklistIcon from '@mui/icons-material/Checklist';
import SettingsIcon from '@mui/icons-material/Settings';
import InfoIcon from '@mui/icons-material/Info';
import FeedbackIcon from '@mui/icons-material/Feedback';
// مكونات شريط التنقل (الـ Nav)
import Fab from "@mui/material/Fab";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Fade from "@mui/material/Fade";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import { motion } from "framer-motion";
// أيقونة التقويم والمكونات التفاعلية
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { DatePicker } from '@mui/x-date-pickers/DatePicker'; 
import type { Dayjs } from 'dayjs'; 
// أيقونات وضع الشاشة والـ Context
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { ColorModeContext } from '../App'; // 💡 تأكد من مسار الاستيراد الصحيح!
// 💡 عرض ثابت لـ Drawer (للشاشات الكبيرة)
const drawerWidth = 240; 
// 💡 العرض المصغر لـ Drawer عند الإغلاق (للشاشات الكبيرة)
const closedDrawerWidth = 72; 

// قائمة الـ Sidebar مع تحديد المسار (path)

const sidebarItems = [
    { text: 'Home', icon: <HomeIcon />, path: '/home' },
    { text: 'Analytics', icon: <AnalyticsIcon />, path: '/analytics' },
    { text: 'clients', icon: <GroupIcon />, path: '/clients' },
    { text: 'tasks', icon: <ChecklistIcon />, path: '/tasks' },
    { text: 'settings', icon: <SettingsIcon />, path: '/settings' },
    { text: 'about', icon: <InfoIcon />, path: '/about' },
    { text: 'feedback', icon: <FeedbackIcon />, path: '/feedback' },
];


// --- 1. Mixins and Interfaces ---

const openedMixin = (theme: Theme): CSSObject => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
});

const closedMixin = (theme: Theme): CSSObject => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: closedDrawerWidth,
    [theme.breakpoints.down('sm')]: {
        width: 0,
        transform: 'translateX(-100%)', 
    },
});

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
}));

interface AppBarProps extends MuiAppBarProps {
    open?: boolean;
}

// 💡 واجهة الخصائص الجديدة (مع خصائص التوجيه)
interface Props {
    window?: () => Window;
    children: React.ReactElement<any, string | React.JSXElementConstructor<any>>; 
}

interface DashboardLayoutProps extends Props {
    currentPath: string;
    navigate: (path: string) => void; 
}


// --- 2. Styled Components (AppBar & Drawer) ---

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})<AppBarProps>(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    backgroundColor: theme.palette.background.paper, 
    color: theme.palette.text.primary, 
    width: '100%', 

    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),

    [theme.breakpoints.up('sm')]: {
        ...(open ? {
            marginLeft: drawerWidth,
            width: `calc(100% - ${drawerWidth}px)`,
            transition: theme.transitions.create(['width', 'margin'], {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
            }),
        } : {
            marginLeft: closedDrawerWidth,
            width: `calc(100% - ${closedDrawerWidth}px)`,
        }),
    },
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        marginLeft: 0,
    }
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme, open }) => ({
        width: drawerWidth,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        
        [theme.breakpoints.up('sm')]: {
            ...(open && openedMixin(theme)),
            ...(!open && closedMixin(theme)),
        },
        [theme.breakpoints.down('sm')]: {
            position: 'fixed',
            width: open ? drawerWidth : 0,
            transition: theme.transitions.create('width', {
                 duration: theme.transitions.duration.standard,
            }),
            '& .MuiDrawer-paper': {
                position: 'relative', 
                width: drawerWidth,
            }
        },

        '& .MuiDrawer-paper': {
            ...theme.mixins.toolbar, 
            backgroundColor: theme.palette.background.paper, 
            
            [theme.breakpoints.up('sm')]: {
                ...(open && openedMixin(theme)),
                ...(!open && closedMixin(theme)),
            },
        },
    }),
);

// --- 3. InteractiveDatePicker Component ---

const InteractiveDatePicker: React.FC = () => {
    const [selectedDate, setSelectedDate] = React.useState<Dayjs | null>(null);
    const [isCalendarOpen, setIsCalendarOpen] = React.useState(false); 
    const iconButtonRef = React.useRef<HTMLButtonElement>(null); 
    
    const displayValue = selectedDate 
        ? selectedDate.format('ddd, MMM D, YYYY') 
        : 'Select Date...';
    
    return (
        <Box sx={{ pr: 2 }}>
            <DatePicker
                open={isCalendarOpen} 
                onOpen={() => setIsCalendarOpen(true)} 
                onClose={() => setIsCalendarOpen(false)} 
                value={selectedDate}
                onChange={(newValue) => {
                    setSelectedDate(newValue);
                    setIsCalendarOpen(false); 
                    console.log('Selected New Date:', newValue);
                }}
                slotProps={{
                    popper: { anchorReference: 'anchorEl', anchorEl: iconButtonRef.current, placement: 'bottom', disablePortal: true, sx: { zIndex: 1400 } },
                }}
                slots={{ 
                    field: () => (
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <IconButton 
                                ref={iconButtonRef} 
                                color="inherit" 
                                onClick={() => setIsCalendarOpen(true)}
                                size="small"
                                sx={{ mr: 1 }}
                            >
                                <CalendarTodayIcon fontSize="small" />
                            </IconButton>
                            
                            <Typography 
                                variant="body1" 
                                component="span"
                                sx={{ fontWeight: 600, cursor: 'pointer', color: 'inherit' }}
                                onClick={() => setIsCalendarOpen(true)}
                            >
                                {displayValue}
                            </Typography>
                        </Box>
                    ),
                }}
                views={['year', 'month', 'day']}
            />
        </Box>
    );
};

// --- 4. ModeToggleButton Component ---

const ModeToggleButton: React.FC = () => {
    const theme = useTheme();
    const colorMode = React.useContext(ColorModeContext);

    return (
        <IconButton 
            onClick={colorMode.toggleColorMode} 
            color="inherit" 
            title="Toggle light/dark mode"
            sx={{ ml: 1 }}
        >
            {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
    );
}

// --- 5. ScrollTop Component ---

function ScrollTop(props: Props) { 
    const { children, window } = props;
    const trigger = useScrollTrigger({
        target: window ? window() : undefined,
        disableHysteresis: true,
        threshold: 200,
    });

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        const anchor = ((event.target as HTMLDivElement).ownerDocument || document).querySelector("#back-to-top-anchor");
        if (anchor) { anchor.scrollIntoView({ behavior: 'smooth', block: "center" }); }
    };

    return (
        <Fade in={trigger}>
            <Box onClick={handleClick} role="presentation" sx={{ position: "fixed", bottom: 16, right: 16, zIndex: 1100 }}>
                {children}
            </Box>
        </Fade>
    );
}

// --- 6. Main Component (DashboardLayout) ---

export default function DashboardLayout({ currentPath, navigate, ...props }: DashboardLayoutProps) { 
    const theme = useTheme();
    const isMobile = theme.breakpoints.down('sm'); 
    const [open, setOpen] = React.useState(!isMobile); 
    
    const scrollTrigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 80,
    });

    React.useEffect(() => {
        if (isMobile) {
            setOpen(false);
        } else {
            setOpen(true);
        }
    }, [isMobile]);

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        // يغلق الشريط الجانبي في كلا الوضعين (الكبير والصغير)
        setOpen(false);
    };

    return (
        <Box sx={{ display: 'flex', overflowX: 'hidden', minHeight: '100vh' }}>
            <CssBaseline />
            
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{ width: '100%' }} 
            >
                <AppBar position="fixed" open={open} elevation={scrollTrigger ? 4 : 0}>
                    <Toolbar id="back-to-top-anchor"> 
                        <IconButton
                            color="inherit" 
                            aria-label="open drawer"
                            onClick={handleDrawerOpen}
                            edge="start"
                            sx={{
                                marginRight: 5,
                                display: open && theme.breakpoints.up('sm') ? 'none' : 'block',
                            }}
                        >
                            <MenuIcon />
                        </IconButton>
                        
                        <Typography 
                            variant="h6" 
                            component="div" 
                            sx={{ flexGrow: 1, color: theme.palette.text.primary }}
                        >
                            Dashboard Bro
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <InteractiveDatePicker />
                            <ModeToggleButton /> 
                        </Box>
                    </Toolbar>
                </AppBar>
            </motion.div>

            <Drawer variant="permanent" open={open} 
                sx={{ 
                    [theme.breakpoints.down('sm')]: {
                        display: open ? 'block' : 'none', 
                        position: 'fixed', 
                    }
                }}
            >
                <DrawerHeader>
                    <IconButton onClick={handleDrawerClose} sx={{ color: theme.palette.text.primary }}>
                        {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                    </IconButton>
                </DrawerHeader>
                <Divider />
                <List>
                    {sidebarItems.map((item) => {
                        // 💡 مقارنة المسار الحالي لتحديد العنصر النشط
                        const isSelected = item.path === currentPath;
                        
                        return (
                            <ListItem key={item.text} disablePadding sx={{ display: 'block',}}>
                                <ListItemButton
                                    selected={isSelected} 
                                    onClick={() => navigate(item.path)} // 💡 وظيفة التنقل
                                    sx={{
                                        minHeight: 48,
                                        px: 2.5,
                                        justifyContent: open ? 'initial' : 'center',
                                        // 💡 تخصيص لون الخلفية للعنصر النشط
                                        backgroundColor: isSelected ? alpha(theme.palette.primary.main, 0.15) : 'transparent',
                                        '&:hover': {
                                            backgroundColor: alpha(theme.palette.primary.main, isSelected ? 0.25 : 0.1),
                                        },
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            minWidth: 0,
                                            mr: open ? 3 : 'auto',
                                            justifyContent: 'center',
                                            // 💡 تغيير لون الأيقونة للعنصر النشط
                                            color: isSelected ? theme.palette.primary.main : theme.palette.text.primary,
                                        }}
                                    >
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={item.text}
                                        sx={{ 
                                            opacity: open ? 1 : 0,
                                            fontWeight: isSelected ? 'bold' : 'normal', // 💡 خط عريض للعنصر النشط
                                            color: isSelected ? theme.palette.primary.main : theme.palette.text.primary,
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>
                <Divider />
            </Drawer>

            {/* 💡 محتوى الـ Main Content */}
            <Box 
                component="main" 
                sx={{ 
                    flexGrow: 1, 
                    width: '100%', 
                }}
            > 
                <DrawerHeader /> 
                
                <Box sx={{ p: { xs: 1, sm: 3 } }}>
                    {props.children} {/* 💡 هنا سيتم عرض المكون المقابل للمسار */}
                </Box>
            </Box>

            <ScrollTop {...props}>
                <Fab size="small" aria-label="scroll back to top">
                    <KeyboardArrowUpIcon />
                </Fab>
            </ScrollTop>
        </Box>
    );
}