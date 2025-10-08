// src/pages/About.tsx
import * as React from 'react';
import { 
    Box, 
    Typography, 
    Paper, 
    Grid,
    Stack,
    Divider,
    Breadcrumbs,
    useTheme,
} from '@mui/material';
// Icons
import InfoIcon from '@mui/icons-material/Info';
import AnalyticsIcon from '@mui/icons-material/Analytics'; // New Icon for Data
import SecurityIcon from '@mui/icons-material/Security'; // New Icon for Security
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions'; // New Icon for Integration
import HandshakeIcon from '@mui/icons-material/Handshake'; // New Icon for Partnership

// ----------------------------------------------------
// 1. Feature Card Component
// ----------------------------------------------------

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
    const theme = useTheme();
    return (
        <Stack spacing={2} alignItems="flex-start" sx={{ textAlign: 'left', p: 2 }}>
            <Box 
                sx={{ 
                    p: 2, 
                    borderRadius: '50%', 
                    bgcolor: theme.palette.info.light, // Changed color for variety
                    color: theme.palette.info.dark,
                    display: 'inline-flex'
                }}
            >
                {icon}
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{title}</Typography>
            <Typography variant="body2" color="text.secondary">{description}</Typography>
        </Stack>
    );
};


// ----------------------------------------------------
// 2. Main Component: About
// ----------------------------------------------------

const About: React.FC = () => {
    
    // Application Data
    const appInfo = {
        name: 'Enterprise Data Management Platform',
        version: '1.2.0',
        releaseDate: '2024-10-01',
        copyright: '© 2024 Innovative Solutions Co. All rights reserved.',
    };
    
    return (
        <Box 
            sx={{ 
                p: { xs: 2, sm: 3 }, 
                pt: 0, 
                width: '100%', 
                flexGrow: 1, 
                margin: "0 auto",
                direction: 'ltr', // English (LTR)
                textAlign: 'left', // English (LTR)
                minWidth: 1110, // **APPLIED MIN WIDTH**
            }}
        > 
            
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4, fontSize: "0.9rem" }}>
                <Typography sx={{ color: "text.secondary" }}>Dashboard</Typography>
                <Typography sx={{ fontWeight: 600, color: "text.primary" }}>
                    About Us
                </Typography>
            </Breadcrumbs>

            <Typography variant="h3" sx={{ fontWeight: 700, mb: 4, pb: 1, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center' }}>
                 About Our Platform
                 <InfoIcon sx={{ mr: 1, fontSize: 32 }} color="action" />
            </Typography>

            <Stack spacing={5}>

                {/* Section 1: Introduction & Mission */}
                <Paper elevation={4} sx={{ p: 5, borderRadius: 2 }}>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, mb: 3, color: 'primary.dark' }}>
                        Welcome to the {appInfo.name}
                    </Typography>
                    <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
                        Our platform is a comprehensive and innovative tool designed to transform complex enterprise data management into a clear, actionable, and collaborative process. We believe that **data integrity and seamless workflow** are the cornerstones of business success.
                    </Typography>
                    <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                        We empower businesses to manage their critical assets, user credentials, and operational data efficiently, ensuring high productivity, compliance, and superior data quality across all departments.
                    </Typography>
                </Paper>

                {/* Section 2: Why Register Your Data With Us? */}
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, textAlign: 'center' }}>
                        What We Offer Your Company
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4, textAlign: 'center' }}>
                        Our commitment is to provide a robust environment for managing your core business information smoothly.
                    </Typography>
                    <Grid container spacing={4}>
                        
                        <Grid item xs={12} md={6}>
                            <FeatureCard
                                icon={<AnalyticsIcon fontSize="large" color="action" />}
                                title="Streamlined Data Entry & Management"
                                description="Offers intuitive forms and structured interfaces, making it easy for your teams to register, update, and retrieve company data without friction or errors."
                            />
                        </Grid>
                        
                        <Grid item xs={12} md={6}>
                            <FeatureCard
                                icon={<SecurityIcon fontSize="large" color="action" />}
                                title="Advanced Security & Access Control"
                                description="We ensure your sensitive data is protected with multi-layered security protocols, role-based access, and complete audit logs for compliance and peace of mind."
                            />
                        </Grid>
                        
                        <Grid item xs={12} md={6}>
                            <FeatureCard
                                icon={<IntegrationInstructionsIcon fontSize="large" color="action" />}
                                title="Seamless Integration Capabilities"
                                description="Designed for interoperability, our platform can be easily integrated with your existing business systems (via API or custom hooks) to maintain a unified data landscape."
                            />
                        </Grid>
                        
                        <Grid item xs={12} md={6}>
                            <FeatureCard
                                icon={<HandshakeIcon fontSize="large" color="action" />}
                                title="Dedicated Support & Scalability"
                                description="We provide dedicated technical support and a highly scalable infrastructure that grows with your company, ensuring smooth performance even as your data volume expands."
                            />
                        </Grid>
                    </Grid>
                </Box>
                
                {/* Section 3: Version Info */}
                <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: 'action.hover' }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack spacing={0.5} sx={{ textAlign: 'left' }}>
                             <Typography variant="body2" color="text.primary" sx={{ fontWeight: 600 }}>
                                Application Version: <Box component="span" sx={{ color: 'primary.main', ml: 0.5 }}>{appInfo.version}</Box>
                             </Typography>
                             <Typography variant="caption" color="text.secondary">
                                Release Date: {appInfo.releaseDate}
                             </Typography>
                        </Stack>
                        <Typography variant="caption" color="text.secondary">
                            {appInfo.copyright}
                        </Typography>
                    </Stack>
                </Paper>

            </Stack>

        </Box>
    );
};

export default About;