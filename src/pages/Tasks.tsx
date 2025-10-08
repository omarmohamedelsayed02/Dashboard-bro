// src/pages/Tasks.tsx
import * as React from 'react';
import { 
    Box, 
    Typography, 
    Paper, 
    Button, 
    useTheme, 
    Breadcrumbs,
    Chip,
    Avatar,
    IconButton,
    Menu,
    MenuItem as MuiMenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Select,
    FormControl,
    InputLabel,
    Stack,
    Grid, // **مستخدم للتقسيم**
} from '@mui/material';
import type { 
    GridColDef, 
    GridRenderCellParams, 
} from '@mui/x-data-grid'; 
import { 
    DataGrid, 
    GridToolbarContainer,
    GridToolbarQuickFilter 
} from '@mui/x-data-grid'; 
// Icons
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'; // Completed
import PauseCircleOutlineIcon from '@mui/icons-material/PauseCircleOutline'; // In Progress
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'; // Open
import BlockIcon from '@mui/icons-material/Block'; // Blocked

// ----------------------------------------------------
// 1. تعريف أنواع البيانات 
// ----------------------------------------------------

type TaskStatus = 'Open' | 'InProgress' | 'Completed' | 'Blocked';
type TaskPriority = 'High' | 'Medium' | 'Low';

interface Task {
    id: number;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate: string; // صيغة YYYY-MM-DD
    assignedTo: string;
}

// ----------------------------------------------------
// 2. بيانات المهام الافتراضية (تمت الزيادة إلى 20 مهمة)
// ----------------------------------------------------

const initialTasks: Task[] = [
    { id: 1, title: 'Refactor Auth Module', description: 'Clean up login/signup logic.', status: 'InProgress', priority: 'High', dueDate: '2025-10-15', assignedTo: 'Ahmed' },
    { id: 2, title: 'Design Landing Page', description: 'Create new responsive landing page layout.', status: 'Open', priority: 'High', dueDate: '2025-10-22', assignedTo: 'Fatima' },
    { id: 3, title: 'Database Migration', description: 'Move from MySQL to PostgreSQL.', status: 'Blocked', priority: 'High', dueDate: '2025-11-01', assignedTo: 'Omar' },
    { id: 4, title: 'Setup CI/CD Pipeline', description: 'Configure automated testing and deployment.', status: 'InProgress', priority: 'Medium', dueDate: '2025-10-28', assignedTo: 'Yousef' },
    { id: 5, title: 'Write API Documentation', description: 'Document all new REST endpoints using Swagger.', status: 'Completed', priority: 'Low', dueDate: '2025-09-30', assignedTo: 'Sara' },
    { id: 6, title: 'Implement Client Grid', description: 'Integrate MUI DataGrid for the clients page.', status: 'Completed', priority: 'Medium', dueDate: '2025-10-05', assignedTo: 'Ahmed' },
    { id: 7, title: 'Weekly Team Meeting', description: 'Prepare agenda and lead the weekly meeting.', status: 'Open', priority: 'Medium', dueDate: '2025-10-10', assignedTo: 'Manager' },
    { id: 8, title: 'Bug Fix: Payment Gateway', description: 'Resolve critical bug in the payment processing.', status: 'InProgress', priority: 'High', dueDate: '2025-10-18', assignedTo: 'Omar' },
    { id: 9, title: 'Research New Library', description: 'Explore alternatives to our current charting library.', status: 'Open', priority: 'Low', dueDate: '2025-11-15', assignedTo: 'Fatima' },
    { id: 10, title: 'Update Dependencies', description: 'Update all outdated npm packages.', status: 'Open', priority: 'Medium', dueDate: '2025-10-20', assignedTo: 'Yousef' },
    { id: 11, title: 'Code Review: Feature X', description: 'Review the pull request for Feature X.', status: 'InProgress', priority: 'Medium', dueDate: '2025-10-12', assignedTo: 'Ahmed' },
    { id: 12, title: 'Client Feedback Session', description: 'Schedule a call to discuss project milestones.', status: 'Completed', priority: 'Low', dueDate: '2025-09-25', assignedTo: 'Manager' },
    // **مهام إضافية**
    { id: 13, title: 'Fix CSS Bug on Mobile', description: 'Correct responsive issues in the navigation bar.', status: 'InProgress', priority: 'Low', dueDate: '2025-10-25', assignedTo: 'Sara' },
    { id: 14, title: 'Prepare Q4 Budget Report', description: 'Compile all financial data for the quarterly report.', status: 'Open', priority: 'High', dueDate: '2025-11-05', assignedTo: 'Ahmed' },
    { id: 15, title: 'Server Health Check', description: 'Monitor server performance and logs.', status: 'Completed', priority: 'Medium', dueDate: '2025-09-20', assignedTo: 'Omar' },
    { id: 16, title: 'Integrate Email Service', description: 'Connect SendGrid for transactional emails.', status: 'Blocked', priority: 'Medium', dueDate: '2025-11-10', assignedTo: 'Fatima' },
    { id: 17, title: 'UX Review of Checkout', description: 'Perform usability testing on the checkout process.', status: 'Open', priority: 'High', dueDate: '2025-10-30', assignedTo: 'Manager' },
    { id: 18, title: 'Create Admin Dashboard View', description: 'Develop the main summary view for the admin panel.', status: 'InProgress', priority: 'High', dueDate: '2025-11-18', assignedTo: 'Yousef' },
    { id: 19, title: 'Write Unit Tests for API', description: 'Increase test coverage for core API routes.', status: 'Open', priority: 'Medium', dueDate: '2025-11-25', assignedTo: 'Sara' },
    { id: 20, title: 'Client Training Session', description: 'Conduct a virtual training for the new client staff.', status: 'Completed', priority: 'Low', dueDate: '2025-10-01', assignedTo: 'Manager' },
];

// ----------------------------------------------------
// 3. مكونات الأدوات المساعدة ودوال الألوان
// ----------------------------------------------------

// مكون الإحصائيات (Section 1 - Box 1, 2, 3, 4)
interface StatBoxProps {
    title: string;
    count: number;
    icon: React.ReactNode;
    color: string;
}

const StatBox: React.FC<StatBoxProps> = ({ title, count, icon, color }) => (
    <Paper elevation={3} sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 2 }}>
        <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: color }}>
                {count}
            </Typography>
            <Typography variant="body2" color="text.secondary">
                {title}
            </Typography>
        </Box>
        <Box sx={{ p: 1, bgcolor: color + '10', borderRadius: '50%', color: color }}>
            {icon}
        </Box>
    </Paper>
);

// [TaskActions] و [CustomToolbar] لا تغيير فيهما
const TaskActions: React.FC<{ task: Task }> = ({ task }) => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => { setAnchorEl(event.currentTarget); };
    const handleClose = () => { setAnchorEl(null); };

    const handleView = () => { console.log(`Viewing task: ${task.title}`); handleClose(); };
    const handleEdit = () => { console.log(`Editing task: ${task.title}`); handleClose(); };
    const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete task ${task.title}?`)) {
            console.log(`Task ${task.title} deleted! (Simulation)`);
        }
        handleClose();
    };

    return (
        <Box>
            <IconButton onClick={handleClick} size="small" color="inherit">
                <MoreVertIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={open} onClose={handleClose} keepMounted>
                <MuiMenuItem onClick={handleView}><VisibilityIcon fontSize="small" sx={{ mr: 1 }} /> View Details</MuiMenuItem>
                <MuiMenuItem onClick={handleEdit}><EditIcon fontSize="small" sx={{ mr: 1 }} /> Edit Task</MuiMenuItem>
                <MuiMenuItem onClick={handleDelete}><DeleteIcon fontSize="small" sx={{ mr: 1 }} /> Delete</MuiMenuItem>
            </Menu>
        </Box>
    );
};

function CustomToolbar() {
    return (
        <GridToolbarContainer sx={{ p: 2, justifyContent: 'flex-end', borderBottom: 1, borderColor: 'divider' }}>
            <GridToolbarQuickFilter />
        </GridToolbarContainer>
    );
}

// دوال الألوان (لا تغيير فيهما)
const getStatusColor = (status: TaskStatus, theme: any) => {
    switch (status) {
        case 'Completed': return { backgroundColor: theme.palette.success.light, color: theme.palette.success.dark };
        case 'InProgress': return { backgroundColor: theme.palette.info.light, color: theme.palette.info.dark };
        case 'Open': return { backgroundColor: theme.palette.warning.light, color: theme.palette.warning.dark };
        case 'Blocked': return { backgroundColor: theme.palette.error.light, color: theme.palette.error.dark };
        default: return { backgroundColor: theme.palette.grey[300], color: theme.palette.grey[700] };
    }
};

const getPriorityColor = (priority: TaskPriority, theme: any) => {
    switch (priority) {
        case 'High': return { color: theme.palette.error.main, fontWeight: 700 };
        case 'Medium': return { color: theme.palette.warning.main, fontWeight: 600 };
        case 'Low': return { color: theme.palette.success.main, fontWeight: 500 };
        default: return { color: theme.palette.grey[700] };
    }
};


// ----------------------------------------------------
// 4. المكون الرئيسي: Tasks
// ----------------------------------------------------

const Tasks: React.FC = () => {
    const theme = useTheme();
    const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
    const [openDialog, setOpenDialog] = React.useState(false);
    
    // **حساب الإحصائيات الجديدة لجميع الحالات**
    const openCount = tasks.filter(t => t.status === 'Open').length;
    const inProgressCount = tasks.filter(t => t.status === 'InProgress').length;
    const completedCount = tasks.filter(t => t.status === 'Completed').length;
    const blockedCount = tasks.filter(t => t.status === 'Blocked').length;

    const [newTaskData, setNewTaskData] = React.useState<Omit<Task, 'id' | 'dueDate'>>({
        title: '',
        status: 'Open',
        priority: 'Medium',
        assignedTo: '',
        // description تم إزالته من Omit لتسهيل الإضافة في النموذج
    });
    const [newDescription, setNewDescription] = React.useState('');
    const [newDueDate, setNewDueDate] = React.useState(new Date().toISOString().slice(0, 10));

    const handleOpenDialog = () => setOpenDialog(true);
    const handleCloseDialog = () => {
        setOpenDialog(false);
        setNewTaskData({ title: '', status: 'Open', priority: 'Medium', assignedTo: '' });
        setNewDescription('');
        setNewDueDate(new Date().toISOString().slice(0, 10));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | { name?: string; value: unknown }>) => {
        const { name, value } = e.target as { name: string; value: string | TaskStatus | TaskPriority };
        setNewTaskData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddTask = () => {
        if (!newTaskData.title || !newTaskData.assignedTo) {
             alert('Please fill in the Title and Assigned To fields.');
             return;
        }

        const maxId = tasks.length === 0 ? 0 : Math.max(...tasks.map(t => t.id));
        
        const newTask: Task = {
            id: maxId + 1,
            ...newTaskData as Omit<Task, 'id' | 'description' | 'dueDate'>, // تأكيد النوع
            description: newDescription,
            dueDate: newDueDate,
        };
        
        setTasks(prev => [...prev, newTask]);
        handleCloseDialog();
    };


    const columns: GridColDef<Task>[] = [
        { 
            field: 'title', 
            headerName: 'Task Title', 
            width: 300, 
            renderCell: (params: GridRenderCellParams<Task, string>) => (
                <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{params.row.title}</Typography>
                    <Typography variant="caption" color="text.secondary">{params.row.description.slice(0, 50)}...</Typography>
                </Box>
            ),
        },
        { 
            field: 'assignedTo', 
            headerName: 'Assigned To', 
            width: 150,
            renderCell: (params: GridRenderCellParams<Task, string>) => (
                <Chip
                    avatar={<Avatar>{params.value.charAt(0)}</Avatar>}
                    label={params.value}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 500 }}
                />
            ),
        },
        { 
            field: 'status', 
            headerName: 'Status', 
            width: 150,
            renderCell: (params: GridRenderCellParams<Task, TaskStatus>) => (
                <Chip
                    label={params.value}
                    size="small"
                    sx={{ ...getStatusColor(params.value as TaskStatus, theme), fontWeight: 600 }}
                />
            ),
        },
        { 
            field: 'priority', 
            headerName: 'Priority', 
            width: 120, 
            renderCell: (params: GridRenderCellParams<Task, TaskPriority>) => (
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <AccessTimeIcon sx={{ mr: 0.5, fontSize: '0.9rem', ...getPriorityColor(params.value as TaskPriority, theme) }} />
                    <Typography variant="body2" sx={getPriorityColor(params.value as TaskPriority, theme)}>
                        {params.value}
                    </Typography>
                </Box>
            ),
        },
        { 
            field: 'dueDate', 
            headerName: 'Due Date', 
            width: 150, 
            type: 'date',
            valueGetter: (params: any) => {
                if (!params || !params.row) return null; 
                const dateString = params.row.dueDate;
                return dateString && !isNaN(new Date(dateString).getTime()) ? new Date(dateString) : null;
            },
            valueFormatter: (params: any) => {
                if (!params || !(params.value instanceof Date)) return '';
                return params.value.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
            },
        },
        { 
            field: 'actions', 
            headerName: 'Actions', 
            sortable: false, 
            filterable: false,
            width: 100,
            renderCell: (params: GridRenderCellParams<Task>) => <TaskActions task={params.row} />,
        },
    ];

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
            
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3, fontSize: "0.9rem" }}>
                <Typography sx={{ color: "text.secondary" }}>Dashboard</Typography>
                <Typography sx={{ fontWeight: 600, color: "text.primary" }}>
                    Tasks
                </Typography>
            </Breadcrumbs>

            {/* ------------------------------------------- */}
            {/* السكشن الأول (Section 1): إحصائيات حالة المهام (4 ديفز) */}
            {/* ------------------------------------------- */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {/* ديف 1: Open Tasks */}
                <Grid item xs={12} sm={6} md={3}>
                    <StatBox 
                        title="Open Tasks" 
                        count={openCount} 
                        icon={<DescriptionOutlinedIcon />} 
                        color={theme.palette.warning.main}
                    />
                </Grid>

                {/* ديف 2: In Progress Tasks */}
                <Grid item xs={12} sm={6} md={3}>
                    <StatBox 
                        title="In Progress" 
                        count={inProgressCount} 
                        icon={<PauseCircleOutlineIcon />} 
                        color={theme.palette.info.main}
                    />
                </Grid>

                {/* ديف 3: Completed Tasks */}
                <Grid item xs={12} sm={6} md={3}>
                    <StatBox 
                        title="Completed Tasks" 
                        count={completedCount} 
                        icon={<CheckCircleOutlineIcon />} 
                        color={theme.palette.success.main}
                    />
                </Grid>

                {/* ديف 4: Blocked Tasks */}
                <Grid item xs={12} sm={6} md={3}>
                    <StatBox 
                        title="Blocked Tasks" 
                        count={blockedCount} 
                        icon={<BlockIcon />} 
                        color={theme.palette.error.main}
                    />
                </Grid>
            </Grid>

            {/* ------------------------------------------- */}
            {/* السكشن الثاني (Section 2): الجدول الرئيسي */}
            {/* ------------------------------------------- */}
            <Paper elevation={4} sx={{ p: 3, mb: 4 }}> 
                {/* ديف 1 (Box 1): العنوان وزر الإضافة */}
                <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    mb: 3 
                }}>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        📋 All Tasks ({tasks.length})
                    </Typography>
                    <Button 
                        variant="contained" 
                        startIcon={<AddIcon />} 
                        onClick={handleOpenDialog}
                        sx={{
                            bgcolor: theme.palette.primary.main, 
                            '&:hover': { bgcolor: theme.palette.primary.dark }
                        }}
                    >
                        Add New Task
                    </Button>
                </Box>
                
                {/* ديف 2 (Box 2): الـ DataGrid */}
                <Box sx={{ height: 500, width: '100%', direction: 'ltr' }}>
                    <DataGrid
                        rows={tasks}
                        columns={columns}
                        initialState={{
                            pagination: { paginationModel: { pageSize: 8 } },
                            sorting: { sortModel: [{ field: 'dueDate', sort: 'asc' }] },
                        }}
                        pageSizeOptions={[5, 8, 15, 20]}
                        checkboxSelection
                        disableRowSelectionOnClick
                        slots={{
                            toolbar: CustomToolbar,
                        }}
                        density="comfortable"
                    />
                </Box>
            </Paper>

            {/* ---------------------------------------------------- */}
            {/* 5. مكون النموذج لإضافة مهمة جديدة (Dialog) */}
            {/* ---------------------------------------------------- */}
            <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
                <DialogTitle>Add New Task</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ pt: 1 }}>
                        <TextField
                            autoFocus
                            name="title"
                            label="Task Title"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={newTaskData.title}
                            onChange={handleChange}
                            required
                        />
                         <TextField
                            name="description"
                            label="Description"
                            type="text"
                            fullWidth
                            variant="outlined"
                            multiline
                            rows={2}
                            value={newDescription}
                            onChange={(e) => setNewDescription(e.target.value)}
                        />
                        <TextField
                            name="assignedTo"
                            label="Assigned To"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={newTaskData.assignedTo}
                            onChange={handleChange}
                            required
                        />
                        <TextField
                            name="dueDate"
                            label="Due Date"
                            type="date"
                            fullWidth
                            variant="outlined"
                            value={newDueDate}
                            onChange={(e) => setNewDueDate(e.target.value)}
                            InputLabelProps={{ shrink: true }}
                        />
                        <FormControl fullWidth>
                            <InputLabel id="status-label">Status</InputLabel>
                            <Select
                                labelId="status-label"
                                name="status"
                                label="Status"
                                value={newTaskData.status}
                                onChange={handleChange}
                            >
                                <MuiMenuItem value={'Open'}>Open</MuiMenuItem>
                                <MuiMenuItem value={'InProgress'}>In Progress</MuiMenuItem>
                                <MuiMenuItem value={'Completed'}>Completed</MuiMenuItem>
                                <MuiMenuItem value={'Blocked'}>Blocked</MuiMenuItem>
                            </Select>
                        </FormControl>
                        <FormControl fullWidth>
                            <InputLabel id="priority-label">Priority</InputLabel>
                            <Select
                                labelId="priority-label"
                                name="priority"
                                label="Priority"
                                value={newTaskData.priority}
                                onChange={handleChange}
                            >
                                <MuiMenuItem value={'High'}>High</MuiMenuItem>
                                <MuiMenuItem value={'Medium'}>Medium</MuiMenuItem>
                                <MuiMenuItem value={'Low'}>Low</MuiMenuItem>
                            </Select>
                        </FormControl>
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog} color="secondary">
                        Cancel
                    </Button>
                    <Button onClick={handleAddTask} variant="contained" color="primary">
                        Add Task
                    </Button>
                </DialogActions>
            </Dialog>

        </Box>
    );
};

export default Tasks;