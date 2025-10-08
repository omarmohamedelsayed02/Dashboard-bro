// src/AppRoutes.tsx

import * as React from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion,  } from 'framer-motion'; // 💡 إضافة Framer Motion
import type {Variants} from 'framer-motion'
// استيراد مكون الـ Layout
import DashboardLayout from './components/DashboardLayout'; 

// استيراد الصفحات
import HomePage from './pages/Home';
import AnalyticsPage from './pages/Analytics'; 
import ClientsPage from './pages/Clients'; 
import TasksPage from './pages/Tasks'; 
import SettingsPage from './pages/Settings'; 
import AboutPage from './pages/About'; 
import FeedbackPage from './pages/Feedback'; 
import NotFoundPage from './pages/NotFound'; 


// 1. 💡 PageWrapper: المكون المسؤول عن تطبيق الانيميشن على الصفحات
interface PageWrapperProps {
    children: React.ReactNode;
    animation: Variants;
    pageKey: string; // تم التغيير من 'key' لتجنب التعارض في Props
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children, animation, pageKey }) => (
    <motion.div
        key={pageKey} // مفتاح فريد لـ AnimatePresence
        initial="initial"
        animate="in"
        exit="out"
        variants={animation}
        transition={{ duration: 0.5, type: 'tween' }}
        style={{ width: '100%' }} // تأكد أن المكون يملأ المساحة
    >
        {children}
    </motion.div>
);


const AppRoutes: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation(); 

    const handleNavigation = (path: string) => {
        navigate(path);
    };

    const currentPath = location.pathname;

    return (
        <DashboardLayout currentPath={currentPath} navigate={handleNavigation}>
            {/* 💡 AnimatePresence يسمح بتطبيق انيميشن الخروج (Exit) للمكون السابق */}
            <AnimatePresence mode="wait"> 
                {/* استخدام location.pathname كمفتاح لفرض إعادة إنشاء المكون وتفعيل الانيميشن */}
                <Routes location={location} key={location.pathname}> 
                    
                    {/* HOME: انيميشن 'Slide Up' */}
                    <Route 
                        path="/home" 
                        element={<PageWrapper pageKey="home" animation={slideUp}> <HomePage /> </PageWrapper>} 
                    />
                    <Route 
                        path="/" 
                        element={<PageWrapper pageKey="root" animation={slideUp}> <HomePage /> </PageWrapper>} 
                    />
                    
                    {/* ANALYTICS: انيميشن 'Fade In' */}
                    <Route 
                        path="/analytics" 
                        element={<PageWrapper pageKey="analytics" animation={fadeIn}> <AnalyticsPage /> </PageWrapper>} 
                    />
                    
                    {/* CLIENTS: انيميشن 'Scale In' */}
                    <Route 
                        path="/clients" 
                        element={<PageWrapper pageKey="clients" animation={scaleIn}> <ClientsPage /> </PageWrapper>} 
                    />
                    
                    {/* TASKS: انيميشن 'Slide Right' */}
                    <Route 
                        path="/tasks" 
                        element={<PageWrapper pageKey="tasks" animation={slideRight}> <TasksPage /> </PageWrapper>} 
                    />
                    
                    {/* SETTINGS: انيميشن 'Fade' */}
                    <Route 
                        path="/settings" 
                        element={<PageWrapper pageKey="settings" animation={fadeIn}> <SettingsPage /> </PageWrapper>} 
                    />
                    
                    {/* ABOUT: انيميشن 'Slide Down' */}
                    <Route 
                        path="/about" 
                        element={<PageWrapper pageKey="about" animation={slideDown}> <AboutPage /> </PageWrapper>} 
                    />

                    {/* FEEDBACK: انيميشن 'Flip' */}
                    <Route 
                        path="/feedback" 
                        element={<PageWrapper pageKey="feedback" animation={flip}> <FeedbackPage /> </PageWrapper>} 
                    />

                    {/* 404 */}
                    <Route 
                        path="*" 
                        element={<PageWrapper pageKey="404" animation={fadeIn}> <NotFoundPage /> </PageWrapper>} 
                    />
                </Routes>
            </AnimatePresence>
        </DashboardLayout>
    );
}

export default AppRoutes;

// 2. 💡 تعريف الـ Variants (الأنماط الحركية)

const slideUp: Variants = {
    initial: { opacity: 0, y: 50 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -50 },
};

const fadeIn: Variants = {
    initial: { opacity: 0 },
    in: { opacity: 1 },
    out: { opacity: 0 },
};

const scaleIn: Variants = {
    initial: { opacity: 0, scale: 0.95 },
    in: { opacity: 1, scale: 1 },
    out: { opacity: 0, scale: 1.05 },
};

const slideRight: Variants = {
    initial: { opacity: 0, x: -50 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: 50 },
};

const slideDown: Variants = {
    initial: { opacity: 0, y: -50 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: 50 },
};

const flip: Variants = {
    initial: { opacity: 0, rotateX: 90 },
    in: { opacity: 1, rotateX: 0 },
    out: { opacity: 0, rotateX: 90 },
};