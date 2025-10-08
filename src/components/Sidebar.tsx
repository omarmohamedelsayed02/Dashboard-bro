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
// 💡 تم استبدال أيقونات Inbox/Mail بأيقونات افتراضية عامة لتناسب الأسماء الجديدة
import HomeIcon from '@mui/icons-material/Home';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import GroupIcon from '@mui/icons-material/Group';
import ChecklistIcon from '@mui/icons-material/Checklist';
import SettingsIcon from '@mui/icons-material/Settings';
import InfoIcon from '@mui/icons-material/Info';
import FeedbackIcon from '@mui/icons-material/Feedback';

// Imports من المكون الثاني (Nav)
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Fab from "@mui/material/Fab";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Fade from "@mui/material/Fade";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import { motion } from "framer-motion";

const drawerWidth = 240;

// قائمة الـ Sidebar الجديدة
const sidebarItems = [
    { text: 'Home', icon: <HomeIcon /> },
    { text: 'Analytics', icon: <AnalyticsIcon /> },
    { text: 'clients', icon: <GroupIcon /> },
    { text: 'tasks', icon: <ChecklistIcon /> },
    { text: 'settings', icon: <SettingsIcon /> },
    { text: 'about', icon: <InfoIcon /> },
    { text: 'feedback', icon: <FeedbackIcon /> },
];

// --- 1. Mixins and Interfaces (MiniDrawer) ---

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
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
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

// --- 2. Styled Components (MiniDrawer & Nav) ---

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})<AppBarProps>(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    backgroundColor: theme.palette.background.paper, // 💡 اللون الأبيض
    color: theme.palette.text.primary, // 💡 لون النص والأيقونات أسود/رمادي
    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
        backgroundColor: theme.palette.background.paper, // 💡 تأكيد اللون الأبيض في حالة الفتح
    }),
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme, open }) => ({
        width: drawerWidth,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        ...(open ? openedMixin(theme) : closedMixin(theme)),
        '& .MuiDrawer-paper': {
            ...theme.mixins.toolbar,
            backgroundColor: theme.palette.background.paper, // 💡 اللون الأبيض
            ...(open ? openedMixin(theme) : closedMixin(theme)),
        },
    }),
);

const Search = styled("div")(({ theme }) => ({
    position: "relative",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.action.selected, 0.5),
    "&:hover": {
        backgroundColor: alpha(theme.palette.action.selected, 0.7),
    },
    marginLeft: 0,
    width: "100%",
    [theme.breakpoints.up("sm")]: {
        marginLeft: theme.spacing(1),
        width: "auto",
    },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: "100%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: theme.palette.text.primary,
    "& .MuiInputBase-input": {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create("width"),
        width: "100%",
        [theme.breakpoints.up("sm")]: {
            width: "20ch",
            "&:focus": {
                width: "28ch",
            },
        },
    },
}));

// --- 3. ScrollTop Component (من Nav) ---
interface Props {
    window?: () => Window;
    children: React.ReactElement<any, string | React.JSXElementConstructor<any>>; // 💡 تم جعلها مطلوبة للمكون الرئيسي
}

function ScrollTop(props: Props) {
    const { children, window } = props;
    const trigger = useScrollTrigger({
        target: window ? window() : undefined,
        disableHysteresis: true,
        threshold: 200,
    });

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        const anchor = (
            (event.target as HTMLDivElement).ownerDocument || document
        ).querySelector("#back-to-top-anchor");

        if (anchor) {
            anchor.scrollIntoView({
                behavior: 'smooth', 
                block: "center",
            });
        }
    };

    return (
        <Fade in={trigger}>
            <Box
                onClick={handleClick}
                role="presentation"
                sx={{ position: "fixed", bottom: 16, right: 16, zIndex: 1100 }}
            >
                {children}
            </Box>
        </Fade>
    );
}

// --- 4. Main Component (DashboardLayout) ---

export default function DashboardLayout(props: Props) { // 💡 تم تمرير props
    const theme = useTheme();
    const [open, setOpen] = React.useState(false);
    
    const scrollTrigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 80,
    });


    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };

    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            
            {/* حركة الظهور لكامل شريط التنقل */}
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{ width: '100%' }}
            >
                <AppBar 
                    position="fixed" 
                    open={open}
                    elevation={scrollTrigger ? 4 : 0} 
                >
                    <Toolbar id="back-to-top-anchor"> {/* 💡 إضافة ID لنقطة الارتكاز */}
                        {/* Menu Icon (لفتح الشريط الجانبي) */}
                        <IconButton
                            color="inherit" 
                            aria-label="open drawer"
                            onClick={handleDrawerOpen}
                            edge="start"
                            sx={{
                                marginRight: 5,
                                ...(open && { display: 'none' }),
                            }}
                        >
                            <MenuIcon />
                        </IconButton>
                        
                        {/* Title */}
                        <Typography 
                            variant="h6" 
                            component="div" 
                            sx={{ flexGrow: 1, color: theme.palette.text.primary }}
                        >
                            Dashboard Bro
                        </Typography>

    
                                        {/* Icons */}
                    
                    </Toolbar>
                </AppBar>
            </motion.div>

            {/* Drawer (الشريط الجانبي) */}
            <Drawer variant="permanent" open={open}>
                <DrawerHeader>
                    <IconButton onClick={handleDrawerClose} sx={{ color: theme.palette.text.primary }}>
                        {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                    </IconButton>
                </DrawerHeader>
                <Divider />
                <List>
                    {sidebarItems.map((item) => (
                        <ListItem key={item.text} disablePadding sx={{ display: 'block',}}>
                            <ListItemButton
                                sx={{
                                    minHeight: 48,
                                    px: 2.5,
                                    justifyContent: open ? 'initial' : 'center',
                                    '&:hover': {
                                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                    }
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        minWidth: 0,
                                        mr: open ? 3 : 'auto',
                                        justifyContent: 'center',
                                        color: theme.palette.text.primary,
                                    }}
                                >
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.text}
                                    sx={{ opacity: open ? 1 : 0 }}
                                />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
                <Divider />
            </Drawer>

            {/* 💡 Main Content - منطقة المحتوى الرئيسية */}
            <Box component="main" sx={{ flexGrow: 1, p: 1, width: '100%' }}> 
                <DrawerHeader /> {/* مساحة تعادل ارتفاع الـ AppBar */}
                
                {/* صندوق المحتوى الداخلي: لتطبيق الهوامش على المكونات الرسومية */}
                <Box sx={{ p: { xs: 1, sm: 3 } }}>
                    {props.children} {/* 💡 عرض المحتوى الذي تم تمريره */}
                </Box>
            </Box>

            {/* Back To Top Button */}
            <ScrollTop {...props}>
                <Fab size="small" aria-label="scroll back to top">
                    <KeyboardArrowUpIcon />
                </Fab>
            </ScrollTop>
        </Box>
    );
}