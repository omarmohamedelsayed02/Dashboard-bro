// src/pages/Feedback.tsx

import * as React from 'react';
import { 
    Box, 
    Typography, 
    Paper, 
    Button, 
    Breadcrumbs,
    TextField,
    Stack,
    MenuItem,
    Rating,
    Divider,
    Avatar, // لصور العملاء
    useTheme, // لاستخدام الثيم
} from '@mui/material';
import Grid from '@mui/material/Grid';
// Icons
import FeedbackIcon from '@mui/icons-material/Feedback'; 
import SendIcon from '@mui/icons-material/Send'; 
import BugReportIcon from '@mui/icons-material/BugReport'; 
import LightbulbIcon from '@mui/icons-material/Lightbulb'; 
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';
import StarIcon from '@mui/icons-material/Star'; // لأيقونة التقييم الإجمالي

// Define the types of feedback available
const feedbackTypes = [
    { value: 'suggestion', label: 'Feature Suggestion', icon: <LightbulbIcon sx={{ mr: 1 }} color="info" /> },
    { value: 'bug', label: 'Bug Report / Issue', icon: <BugReportIcon sx={{ mr: 1 }} color="error" /> },
    { value: 'general', label: 'General Feedback', icon: <SentimentVerySatisfiedIcon sx={{ mr: 1 }} color="success" /> },
];

// ----------------------------------------------------
// 1. مكون بطاقة مراجعة العميل (Customer Review Card)
// ----------------------------------------------------

interface Review {
    name: string;
    company: string;
    review: string;
    rating: number;
}

const reviewsData: Review[] = [
    {
        name: 'Jane K.',
        company: 'Tech Solutions Inc.',
        review: 'The data management capabilities are unmatched. The integration process was seamless, and the audit logs saved us a significant amount of time during our compliance checks.',
        rating: 5,
    },
    {
        name: 'Omar A.',
        company: 'Global Ventures',
        review: 'Excellent security features and robust user access control. Our team finds the interface intuitive and highly efficient for daily operations.',
        rating: 4.5,
    },
    {
        name: 'Chris P.',
        company: 'Design & Build Co.',
        review: 'A solid platform. The only minor drawback is the initial setup complexity, but the support team provided great help throughout.',
        rating: 4,
    },
];

const CustomerReviewCard: React.FC<{ review: Review }> = ({ review }) => {
    const theme = useTheme();
    return (
        <Paper elevation={2} sx={{ p: 3, height: '100%', borderRadius: 2, borderLeft: `4px solid ${theme.palette.primary.main}` }}>
            <Rating value={review.rating} readOnly precision={0.5} size="small" sx={{ mb: 1 }} />
            <Typography variant="body2" sx={{ fontStyle: 'italic', mb: 2, lineHeight: 1.6, color: 'text.primary' }}>
                "{review.review}"
            </Typography>
            <Divider sx={{ mb: 1 }} />
            <Stack direction="row" spacing={1} alignItems="center">
                <Avatar sx={{ width: 32, height: 32, bgcolor: theme.palette.secondary.main, fontSize: '0.9rem' }}>
                    {review.name.charAt(0)}
                </Avatar>
                <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{review.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{review.company}</Typography>
                </Box>
            </Stack>
        </Paper>
    );
};

// ----------------------------------------------------
// 2. مكون التقييمات الإجمالية (Overall Ratings)
// ----------------------------------------------------

const OverallRatings: React.FC = () => {
    const overallRating = 4.6;
    const totalReviews = 158;

    return (
        <Paper elevation={4} sx={{ p: 4, borderRadius: 2, textAlign: 'center' }}>
            <Stack spacing={1} alignItems="center">
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Overall Client Satisfaction
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'primary.main' }}>
                    <StarIcon sx={{ fontSize: 40 }} />
                    <Typography variant="h3" sx={{ fontWeight: 800 }}>
                        {overallRating}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        / 5.0
                    </Typography>
                </Stack>
                <Rating value={overallRating} readOnly precision={0.1} size="large" />
                <Typography variant="body2" color="text.secondary">
                    Based on {totalReviews} Reviews
                </Typography>
            </Stack>
        </Paper>
    );
};


// ----------------------------------------------------
// 3. مكون نموذج الآراء (Feedback Form) - (مختصر للاختصار)
// ----------------------------------------------------

const FeedbackForm: React.FC = () => {
    // ... (State and logic for form submission remains the same as previous step)
    const [type, setType] = React.useState('general');
    const [subject, setSubject] = React.useState('');
    const [details, setDetails] = React.useState('');
    const [rating, setRating] = React.useState<number | null>(5); 

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        
        if (!subject || !details) {
            console.log("Validation Failed: Subject and details are required.");
            return;
        }

        console.log("Feedback Submitted:", {
            type,
            subject,
            details,
            rating,
            timestamp: new Date().toISOString(),
        });

        setType('general');
        setSubject('');
        setDetails('');
        setRating(5);

        console.log("Action: Data successfully sent to API endpoint.");
    };

    return (
        <Paper elevation={4} sx={{ p: 5, borderRadius: 2, height: '100%' }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
                Share Your Thoughts with Us
            </Typography>
            <Divider sx={{ mb: 4 }} />
            
            <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={4}>
                    
                    {/* Feedback Type & Subject */}
                    <Grid xs={12} md={6}> {/* تم التعديل هنا */}
                        <TextField
                            select
                            fullWidth
                            label="Feedback Type"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            size="small"
                        >
                            {feedbackTypes.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    <Stack direction="row" alignItems="center">
                                        {option.icon}
                                        {option.label}
                                    </Stack>
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    <Grid xs={12} md={6} component="div"> {/* تم التعديل هنا */}
                        <TextField
                            fullWidth
                            label="Subject / Title"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            required
                            size="small"
                        />
                    </Grid>

                    {/* Star Rating */}
                    <Grid xs={12}> {/* تم التعديل هنا */}
                        <Stack direction="row" spacing={2} alignItems="center">
                            <Typography variant="subtitle1" fontWeight={600} color="text.secondary">
                                Rate Your Experience:
                            </Typography>
                            <Rating
                                name="experience-rating"
                                value={rating}
                                onChange={(_, newValue) => { setRating(newValue); }} // تم حذف الـ event غير المستخدم
                                precision={0.5}
                                size="large"
                            />
                        </Stack>
                    </Grid>

                    {/* Details Textarea */}
                    <Grid xs={12} component="div"> {/* تم التعديل هنا */}
                        <TextField
                            fullWidth
                            label="Detailed Description"
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            multiline
                            rows={6}
                            required
                        />
                    </Grid>

                    {/* Submission Button */}
                    <Grid xs={12} sx={{ textAlign: 'right', mt: 2 }}> {/* تم التعديل هنا */}
                        <Button 
                            variant="contained" 
                            color="primary" 
                            type="submit"
                            startIcon={<SendIcon />}
                            sx={{ py: 1.5, px: 4, fontWeight: 700 }}
                        >
                            Submit Feedback
                        </Button>
                    </Grid>
                </Grid>
            </Box>
        </Paper>
    );
};


// ----------------------------------------------------
// 4. المكون الرئيسي: Feedback
// ----------------------------------------------------

const Feedback: React.FC = () => {
    
    return (
        <Box 
            sx={{ 
                p: { xs: 2, sm: 3 }, 
                pt: 0, 
                width: '100%', 
                flexGrow: 1, 
                margin: "0 auto",
                direction: 'ltr',
                textAlign: 'left',
                minWidth: 1150, // **APPLIED MIN WIDTH 1150px**
            }}
        > 
            
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4, fontSize: "0.9rem" }}>
                <Typography sx={{ color: "text.secondary" }}>Dashboard</Typography>
                <Typography sx={{ fontWeight: 600, color: "text.primary" }}>
                    Feedback & Support
                </Typography>
            </Breadcrumbs>

            <Typography variant="h3" sx={{ fontWeight: 700, mb: 4, pb: 1, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center' }}>
                    User Feedback Center
                    <FeedbackIcon sx={{ mr: 1, fontSize: 32 }} color="primary" />
            </Typography>

            <Grid container spacing={4}>
                
                {/* العمود الأيمن: التقييم الإجمالي ونموذج إرسال الآراء */}
                <Grid xs={12} lg={4}> {/* تم التعديل هنا */}
                    <Stack spacing={4}>
                        <OverallRatings />
                        <Paper elevation={1} sx={{ p: 3, borderRadius: 2, bgcolor: 'background.default' }}>
                            <Typography variant="h6" gutterBottom>Need Immediate Help?</Typography>
                            <Typography variant="body2" color="text.secondary">
                                For urgent issues, please contact our support team directly:
                            </Typography>
                            <Stack spacing={0.5} sx={{ mt: 1 }}>
                                <Typography variant="body2">
                                    **Email:** support@platformname.com
                                </Typography>
                                <Typography variant="body2">
                                    **Phone:** +1 (555) 123-4567
                                </Typography>
                            </Stack>
                        </Paper>
                    </Stack>
                </Grid>

                {/* العمود الأوسط والأيسر: آراء العملاء ونموذج إرسال الآراء */}
                <Grid xs={12} lg={8}> {/* تم التعديل هنا */}
                    <Stack spacing={4}>
                        
                        {/* قسم آراء العملاء */}
                        <Box>
                            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                                What Our Clients Say
                            </Typography>
                            <Grid container spacing={3}>
                                {reviewsData.map((review, index) => (
                                    <Grid xs={12} md={4} key={index}> {/* تم التعديل هنا */}
                                        <CustomerReviewCard review={review} />
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                        
                        {/* نموذج إرسال الآراء الفعلي */}
                        <FeedbackForm />
                    </Stack>
                </Grid>
            </Grid>

        </Box>
    );
};

export default Feedback;