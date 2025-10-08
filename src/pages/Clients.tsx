// src/pages/Clients.tsx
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
    MenuItem,
    Dialog,         // **جديد: لاستخدامه في النموذج**
    DialogTitle,    // **جديد**
    DialogContent,  // **جديد**
    DialogActions,  // **جديد**
    TextField,      // **جديد: لحقول النموذج**
    Select,         // **جديد: لحالة العميل**
    MenuItem as MuiMenuItem, // تم تغيير الاسم لتجنب تضارب التسمية
    FormControl,    // **جديد**
    InputLabel,     // **جديد**
} from '@mui/material';
import type { 
    GridColDef, 
    GridRenderCellParams, 
    GridRowParams 
} from '@mui/x-data-grid'; 
import { 
    DataGrid, 
    GridToolbarContainer,
    GridToolbarQuickFilter 
} from '@mui/x-data-grid'; 
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';

// ----------------------------------------------------
// 1. تعريف أنواع البيانات 
// ----------------------------------------------------

type ClientStatus = 'Active' | 'Pending' | 'Suspended';

interface Client {
    id: number;
    name: string;
    email: string;
    company: string;
    status: ClientStatus;
    projects: number;
    totalRevenue: number;
    joinDate: string; // صيغة YYYY-MM-DD
}

// ----------------------------------------------------
// 2. بيانات العملاء الافتراضية (تمت الزيادة)
// ----------------------------------------------------

const initialClients: Client[] = [
    { id: 1, name: 'Ahmed Hassan', email: 'ahmed.h@ex.com', company: 'Tech Solutions', status: 'Active', projects: 5, totalRevenue: 15500, joinDate: '2023-01-15' },
    { id: 2, name: 'Fatima Ali', email: 'fali@corp.com', company: 'Design Hub', status: 'Pending', projects: 2, totalRevenue: 4800, joinDate: '2023-04-22' },
    { id: 3, name: 'Omar Khaled', email: 'okhalid@soft.com', company: 'SoftPulse', status: 'Active', projects: 8, totalRevenue: 22100, joinDate: '2022-11-01' },
    { id: 4, name: 'Laila Said', email: 'laila.s@net.com', company: 'Global Net', status: 'Suspended', projects: 1, totalRevenue: 1200, joinDate: '2024-03-10' },
    { id: 5, name: 'Yousef Tamer', email: 'yt@logistics.com', company: 'Fast Logistics', status: 'Active', projects: 3, totalRevenue: 7500, joinDate: '2023-08-05' },
    { id: 6, name: 'Mona Zaki', email: 'mona.z@build.com', company: 'Arch Innovate', status: 'Pending', projects: 4, totalRevenue: 9800, joinDate: '2024-01-20' },
    { id: 7, name: 'Ali Mohamed', email: 'ali@webco.net', company: 'Web Masters', status: 'Active', projects: 10, totalRevenue: 30500, joinDate: '2022-09-10' },
    { id: 8, name: 'Noura Salem', email: 'noura@digis.com', company: 'Digi Services', status: 'Active', projects: 6, totalRevenue: 18000, joinDate: '2023-02-28' },
    { id: 9, name: 'Khaled Fouad', email: 'k.fouad@energy.com', company: 'Green Energy', status: 'Pending', projects: 3, totalRevenue: 6200, joinDate: '2024-05-01' },
    { id: 10, name: 'Sara Emad', email: 'sara@fashion.co', company: 'Chic Trends', status: 'Suspended', projects: 0, totalRevenue: 500, joinDate: '2024-07-15' },
];

// ----------------------------------------------------
// 3. مكون الأكشن (ClientActions) و (CustomToolbar)
// ----------------------------------------------------

const ClientActions: React.FC<{ client: Client }> = ({ client }) => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => { setAnchorEl(event.currentTarget); };
    const handleClose = () => { setAnchorEl(null); };

    const handleView = () => { console.log(`Viewing client: ${client.name}`); handleClose(); };
    const handleEdit = () => { console.log(`Editing client: ${client.name}`); handleClose(); };
    const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete client ${client.name}?`)) {
            console.log(`Client ${client.name} deleted! (Simulation)`);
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
                <MuiMenuItem onClick={handleEdit}><EditIcon fontSize="small" sx={{ mr: 1 }} /> Edit Client</MuiMenuItem>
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

// دالة لتعيين لون الـ Chip بناءً على حالة العميل
const getStatusColor = (status: ClientStatus, theme: any) => {
    switch (status) {
        case 'Active':
            return { backgroundColor: theme.palette.success.light, color: theme.palette.success.dark };
        case 'Pending':
            return { backgroundColor: theme.palette.warning.light, color: theme.palette.warning.dark };
        case 'Suspended':
            return { backgroundColor: theme.palette.error.light, color: theme.palette.error.dark };
        default:
            return { backgroundColor: theme.palette.grey[300], color: theme.palette.grey[700] };
    }
};

// ----------------------------------------------------
// 4. المكون الرئيسي: Clients
// ----------------------------------------------------

const Clients: React.FC = () => {
    const theme = useTheme();
    const [clients, setClients] = React.useState<Client[]>(initialClients);
    const [openDialog, setOpenDialog] = React.useState(false); // **جديد: حالة فتح/إغلاق النموذج**
    const [newClientData, setNewClientData] = React.useState<Omit<Client, 'id' | 'projects' | 'totalRevenue' | 'joinDate'>>({
        name: '',
        email: '',
        company: '',
        status: 'Active',
    });

    const handleOpenDialog = () => setOpenDialog(true);
    const handleCloseDialog = () => {
        setOpenDialog(false);
        // إعادة تعيين النموذج بعد الإغلاق
        setNewClientData({ name: '', email: '', company: '', status: 'Active' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | { name?: string; value: unknown }>) => {
        const { name, value } = e.target as { name: string; value: string | ClientStatus };
        setNewClientData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddClient = () => {
        // البحث عن أكبر ID حالي وإضافة 1، أو البدء بـ 1 إذا كانت القائمة فارغة
        const maxId = clients.length === 0 ? 0 : Math.max(...clients.map(c => c.id));
        
        const newClient: Client = {
            id: maxId + 1,
            ...newClientData,
            projects: 0,
            totalRevenue: 0,
            joinDate: new Date().toISOString().slice(0, 10), // تاريخ اليوم
        };
        
        setClients(prev => [...prev, newClient]);
        handleCloseDialog();
    };


    const columns: GridColDef<Client>[] = [
        { 
            field: 'name', 
            headerName: 'Client Name', 
            width: 250, 
            renderCell: (params: GridRenderCellParams<Client, string>) => (
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{ width: 32, height: 32, mr: 1, bgcolor: theme.palette.primary.light }}>
                        {params.row.name.charAt(0)}
                    </Avatar>
                    <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{params.row.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{params.row.email}</Typography>
                    </Box>
                </Box>
            ),
        },
        { field: 'company', headerName: 'Company', width: 200 },
        { 
            field: 'status', 
            headerName: 'Status', 
            width: 150,
            renderCell: (params: GridRenderCellParams<Client, ClientStatus>) => (
                <Chip
                    label={params.value}
                    size="small"
                    sx={{ ...getStatusColor(params.value as ClientStatus, theme), fontWeight: 600 }}
                />
            ),
        },
        { 
            field: 'projects', 
            headerName: 'Projects', 
            width: 120, 
            type: 'number' 
        },
        { 
            field: 'totalRevenue', 
            headerName: 'Revenue', 
            width: 150, 
            type: 'number',
            valueFormatter: (params: any) => {
                if (params?.value === undefined || params?.value === null) return '';
                return `$${(params.value as number).toLocaleString()}`;
            },
        },
        { 
            field: 'joinDate', 
            headerName: 'Join Date', 
            width: 150, 
            type: 'date',
            // تم تصحيحه ليتعامل مع undefined
            valueGetter: (params: any) => {
                if (!params || !params.row) return null; 
                
                const dateString = params.row.joinDate;
                return dateString ? new Date(dateString) : null;
            },
            // تم تصحيحه ليتعامل مع undefined/null
            valueFormatter: (params: any) => {
                if (!params || !(params.value instanceof Date)) return '';
                return params.value.toLocaleDateString('en-US');
            },
        },
        { 
            field: 'actions', 
            headerName: 'Actions', 
            sortable: false, 
            filterable: false,
            width: 100,
            renderCell: (params: GridRenderCellParams<Client>) => <ClientActions client={params.row} />,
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
                    Clients
                </Typography>
            </Breadcrumbs>

            <Paper elevation={4} sx={{ p: 3, mb: 4 }}> 
                <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    mb: 3 
                }}>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        👥 Client Management ({clients.length})
                    </Typography>
                    <Button 
                        variant="contained" 
                        startIcon={<AddIcon />} 
                        onClick={handleOpenDialog} // **تم ربطه بفتح النموذج**
                        sx={{
                            bgcolor: theme.palette.primary.main, 
                            '&:hover': { bgcolor: theme.palette.primary.dark }
                        }}
                    >
                        Add New Client
                    </Button>
                </Box>
                
                <Box sx={{ height: 500, width: '100%', direction: 'ltr' }}>
                    <DataGrid
                        rows={clients}
                        columns={columns}
                        initialState={{
                            pagination: { paginationModel: { pageSize: 8 } },
                            // **تمت إضافة الفرز الأولي (Sort) مرة أخرى**
                            sorting: { sortModel: [{ field: 'joinDate', sort: 'desc' }] },
                        }}
                        pageSizeOptions={[5, 8, 15]}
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
            {/* 7. مكون النموذج لإضافة عميل جديد (New Client Form Dialog) */}
            {/* ---------------------------------------------------- */}
            <Dialog open={openDialog} onClose={handleCloseDialog}>
                <DialogTitle>Add New Client</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        name="name"
                        label="Client Name"
                        type="text"
                        fullWidth
                        variant="outlined"
                        value={newClientData.name}
                        onChange={handleChange}
                        sx={{ mt: 1 }}
                    />
                    <TextField
                        margin="dense"
                        name="email"
                        label="Email Address"
                        type="email"
                        fullWidth
                        variant="outlined"
                        value={newClientData.email}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        name="company"
                        label="Company Name"
                        type="text"
                        fullWidth
                        variant="outlined"
                        value={newClientData.company}
                        onChange={handleChange}
                    />
                    <FormControl fullWidth margin="dense">
                        <InputLabel id="status-label">Status</InputLabel>
                        <Select
                            labelId="status-label"
                            name="status"
                            label="Status"
                            value={newClientData.status}
                            onChange={handleChange}
                        >
                            <MuiMenuItem value={'Active'}>Active</MuiMenuItem>
                            <MuiMenuItem value={'Pending'}>Pending</MuiMenuItem>
                            <MuiMenuItem value={'Suspended'}>Suspended</MuiMenuItem>
                        </Select>
                    </FormControl>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog} color="secondary">
                        Cancel
                    </Button>
                    <Button onClick={handleAddClient} variant="contained" color="primary">
                        Add Client
                    </Button>
                </DialogActions>
            </Dialog>

        </Box>
    );
};

export default Clients;