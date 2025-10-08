// src/pages/Settings.tsx
import * as React from 'react';
import { 
    Box, 
    Typography, 
    Paper, 
    Button, 
    useTheme, 
    Breadcrumbs,
    TextField,
    Switch,
    FormControlLabel,
    Divider,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
    Stack,
    Avatar,
    IconButton,
} from '@mui/material';
import Grid from '@mui/material/Grid';
// Icons
import SettingsIcon from '@mui/icons-material/Settings';
import SaveIcon from '@mui/icons-material/Save';
import LogoutIcon from '@mui/icons-material/Logout';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import LanguageIcon from '@mui/icons-material/Language';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera'; // لتغيير الصورة

// ----------------------------------------------------
// 1. مكون ملف المستخدم (User Profile Section)
// ----------------------------------------------------

const UserProfileSection: React.FC = () => {
    const theme = useTheme();
    
    // محاكاة لبيانات المستخدم
    const [user] = React.useState({
        name: 'Ahmed Ali',
        role: 'Project Manager',
        email: 'ahmed.ali@example.com',
        phone: '+966 50 123 4567',
        joinedDate: 'October 1, 2024',
    });
    
    // محاكاة لعملية تغيير الصورة
    const handleUploadPicture = () => {
        console.log("Action: Opening file dialog to upload new user photo.");
        // يمكن هنا دمج منطق اختيار وتحميل الملف
    };

    return (
        <Paper elevation={4} sx={{ p: 4, mb: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', borderRadius: 2 }}>
            
            {/* الصورة والاسم والمنصب */}
            <Box sx={{ mr: { md: 4 }, mb: { xs: 3, md: 0 }, textAlign: 'center', position: 'relative' }}>
                <Avatar 
                    sx={{ width: 100, height: 100, bgcolor: theme.palette.primary.dark, mb: 1, fontSize: '2rem', mx: 'auto' }}
                >
                    {user.name.charAt(0)}
                </Avatar>
                <IconButton 
                    size="small" 
                    sx={{ 
                        position: 'absolute', 
                        bottom: 8, 
                        right: 8, 
                        bgcolor: 'background.paper', 
                        border: `2px solid ${theme.palette.background.default}`,
                        '&:hover': { bgcolor: theme.palette.grey[200] } 
                    }}
                    onClick={handleUploadPicture} // تفعيل الإجراء
                >
                     <PhotoCameraIcon sx={{ fontSize: '1rem' }} color="primary" />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 700, mt: 1 }}>{user.name}</Typography>
                <Typography variant="body2" color="text.secondary">{user.role}</Typography>
            </Box>

            <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' }, mx: 4 }} />
            <Divider orientation="horizontal" flexItem sx={{ display: { xs: 'block', md: 'none' }, my: 2 }} />

            {/* البيانات الأساسية */}
            <Grid container spacing={2} sx={{ flexGrow: 1, width: { xs: '100%', md: 'auto' , minWidth:'800px', } }}>
                <Grid component="div" item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">Email Address</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>{user.email}</Typography>
                </Grid>
                <Grid component="div" item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">Phone Number</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>{user.phone}</Typography>
                </Grid>
                <Grid component="div" item xs={12}>
                    <Typography variant="subtitle2" color="text.secondary">Joined Date</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>{user.joinedDate}</Typography>
                </Grid>
            </Grid>
        </Paper>
    );
};
    
    
// ----------------------------------------------------
// 2. مكون إعدادات الحساب (Account Settings Form)
// ----------------------------------------------------

const AccountSettingsForm: React.FC = () => {
    // بيانات افتراضية قابلة للتعديل
    const [fullName, setFullName] = React.useState('Ahmed Ali');
    const [email, setEmail] = React.useState('ahmed.ali@example.com');

    const handleUpdateProfile = () => {
        // محاكاة لعملية تحديث البيانات بدون تنبيه
        console.log("Action: Profile Information Updated to:", { fullName, email });
        // هنا يتم دمج منطق API لإرسال البيانات
    };
    
    const handleChangePassword = () => {
        // محاكاة لفتح مودال تغيير كلمة المرور بدون تنبيه
        console.log("Action: Change Password button clicked. Opening modal...");
        // هنا يتم دمج منطق فتح نافذة منبثقة (Dialog) لتغيير كلمة المرور
    };

    return (
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <LockOpenIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Update Account Details
                </Typography>
            </Box>
            <Grid component="div" container spacing={3}>
                
                {/* الاسم الكامل */}
                <Grid component="div" item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        variant="outlined"
                        size="small"
                    />
                </Grid>

                {/* البريد الإلكتروني */}
                <Grid component="div" item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Email Address"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        variant="outlined"
                        size="small"
                    />
                </Grid>

                {/* تغيير كلمة المرور */}
                <Grid component="div" item xs={12}>
                    <Button 
                        variant="outlined" 
                        color="secondary" 
                        startIcon={<LockOpenIcon />}
                        onClick={handleChangePassword}
                        sx={{ fontWeight: 600 }}
                    >
                        Change Password
                    </Button>
                </Grid>

                {/* زر الحفظ */}
                <Grid component="div" item xs={12} sx={{ mt: 2, textAlign: 'right' }}>
                    <Button 
                        variant="contained" 
                        startIcon={<SaveIcon />} 
                        onClick={handleUpdateProfile}
                        color="primary"
                        sx={{ fontWeight: 600 }}
                    >
                        Save Account Changes
                    </Button>
                </Grid>
            </Grid>
        </Paper>
    );
};

// ----------------------------------------------------
// 3. مكون الإعدادات العامة (General Settings Form)
// ----------------------------------------------------

const GeneralSettingsForm: React.FC = () => {
    const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
    const [interfaceLanguage, setInterfaceLanguage] = React.useState('ar');

    const handleSave = () => {
        // محاكاة لعملية تحديث التفضيلات بدون تنبيه
        console.log("Action: General Settings Updated to:", { notificationsEnabled, interfaceLanguage });
    };

    return (
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <SettingsIcon sx={{ mr: 1, color: 'info.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Application Preferences
                </Typography>
            </Box>
            <Grid component="div" container spacing={3} alignItems="center">
                
                {/* تفعيل الإشعارات */}
                <Grid component="div" item xs={12} md={6}>
                    <FormControlLabel
                        control={
                            <Switch 
                                checked={notificationsEnabled} 
                                onChange={(e) => setNotificationsEnabled(e.target.checked)}
                                name="notifications"
                                color="success"
                            />
                        }
                        label={<Stack direction="row" spacing={1} alignItems="center"><NotificationsActiveIcon color={notificationsEnabled ? 'success' : 'action'} /> <Typography fontWeight={500}>Email & Push Notifications</Typography></Stack>}
                        sx={{ m: 0, mb: 1 }}
                    />
                    <Typography variant="caption" display="block" color="text.secondary" sx={{ ml: 4 }}>
                        Receive alerts about task assignments and updates.
                    </Typography>
                </Grid>

                {/* اللغة */}
                <Grid component="div" item xs={12} md={6}>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <LanguageIcon color="info" />
                        <FormControl sx={{ minWidth: 200 }} size="small">
                            <InputLabel>Interface Language</InputLabel>
                            <Select
                                value={interfaceLanguage}
                                label="Interface Language"
                                onChange={(e) => setInterfaceLanguage(e.target.value as string)}
                            >
                                <MenuItem value="ar">Arabic (العربية)</MenuItem>
                                <MenuItem value="en">English (EN)</MenuItem>
                            </Select>
                        </FormControl>
                    </Stack>
                </Grid>

                {/* زر الحفظ */}
                <Grid component="div" item xs={12} sx={{ mt: 3, textAlign: 'right' }}>
                    <Button 
                        variant="contained" 
                        startIcon={<SaveIcon />} 
                        onClick={handleSave}
                        color="info"
                        sx={{ fontWeight: 600 }}
                    >
                        Save Preferences
                    </Button>
                </Grid>
            </Grid>
        </Paper>
    );
};

// ----------------------------------------------------
// 4. المكون الرئيسي: Settings
// ----------------------------------------------------

const Settings: React.FC = () => {
    
    const handleLogout = () => {
        // محاكاة لعملية تسجيل الخروج بدون تنبيه
        console.log("Action: User logged out successfully. Redirecting to login page...");
        // هنا يتم دمج منطق تسجيل الخروج الفعلي
    };
    
    return (
        <Box 
            sx={{ 
                p: { xs: 2, sm: 3 }, 
                pt: 0, 
                width: '100%', 
                flexGrow: 1, 
                margin: "0 auto",
                direction: 'ltr' 
            }}
        > 
            
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4, fontSize: "0.9rem" }}>
                <Typography sx={{ color: "text.secondary" }}>Dashboard</Typography>
                <Typography sx={{ fontWeight: 600, color: "text.primary" }}>
                    Settings
                </Typography>
            </Breadcrumbs>

            <Typography variant="h3" sx={{ fontWeight: 700, mb: 4, pb: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                 User Settings & Preferences
            </Typography>

            {/* استخدام Stack لتنظيم الأقسام الرئيسية عمودياً */}
            <Stack spacing={5}>
                
                {/* القسم الأول: ملف المستخدم (ثابت) */}
                <UserProfileSection />

                {/* القسم الثاني: إعدادات الحساب والأمان (ديناميكي) */}
                <AccountSettingsForm />

                {/* القسم الثالث: الإعدادات العامة للتطبيق (ديناميكي) */}
                <GeneralSettingsForm />

                {/* زر تسجيل الخروج */}
                <Paper elevation={3} sx={{ p: 4, textAlign: 'center', mb: 5, borderRadius: 2 }}>
                    <Typography variant="h6" color="text.primary" sx={{ mb: 2, fontWeight: 600 }}>
                        End Session
                    </Typography>
                    <Button 
                        variant="contained" 
                        color="error" 
                        startIcon={<LogoutIcon />}
                        onClick={handleLogout} // تفعيل الإجراء
                        sx={{ py: 1.5, px: 4, fontWeight: 700 }}
                    >
                        Sign Out / Log Out
                    </Button>
                    <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 1 }}>
                        This will securely end your current session across all devices.
                    </Typography>
                </Paper>
            </Stack>

        </Box>
    );
};

export default Settings;