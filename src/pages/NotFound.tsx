// src/pages/About.tsx
import * as React from 'react';
import { Box, Typography, Paper, Divider, Link } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';

const NorfoundPage: React.FC = () => {
    return (
        <Box sx={{ p: 0, width: '100%' }}>
            <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 700 }}>
                💡 About This Dashboard
            </Typography>

            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h5" color="primary" gutterBottom>
                    The Future of Data Visualization
                </Typography>
                <Divider sx={{ mb: 2 }} />

                <Typography paragraph>
                    This modern dashboard is built using **React** and **Material-UI (MUI)**, leveraging cutting-edge web technologies to provide a fast, responsive, and intuitive user experience. Our goal is to transform complex data into clear, actionable insights.
                </Typography>

                <Typography variant="h6" sx={{ mt: 3 }}>Key Technologies:</Typography>
                <Box component="ul" sx={{ pl: 4, color: 'text.secondary' }}>
                    <li>React & TypeScript for robust development.</li>
                    <li>MUI (Material-UI) for a beautiful and consistent design.</li>
                    <li>Framer Motion for smooth page transitions and animations.</li>
                    <li>MUI X Charts for powerful, interactive data visualization.</li>
                </Box>
                
                <Typography variant="h6" sx={{ mt: 3 }}>Contact & Support:</Typography>
                <Typography>
                    For more information or technical support, please visit our <Link href="#" underline="hover">Documentation Page</Link>.
                </Typography>
                <Box sx={{ mt: 3, textAlign: 'center' }}>
                    <InfoIcon sx={{ fontSize: 40, color: 'text.disabled' }} />
                    <Typography variant="caption">Version 1.0.0</Typography>
                </Box>
            </Paper>
        </Box>
    );
};
export default NorfoundPage;