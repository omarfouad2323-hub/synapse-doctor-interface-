import React, { useMemo } from 'react';
import type { Patient, CalendarAppointment, LabOrder } from '../types';

interface AnalyticsPageProps {
    patients: Patient[];
    appointments: CalendarAppointment[];
    labOrders: LabOrder[];
}

const ChartCard: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200/80">
        <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>
        <div className="h-64">
            {children}
        </div>
    </div>
);

const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ patients, appointments, labOrders }) => {
    const Recharts = (window as any).Recharts;
    if (!Recharts) return <div className="text-center p-8">Loading charts...</div>;

    const { PieChart, Pie, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } = Recharts;

    const ageDistribution = useMemo(() => {
        const buckets = { '0-19': 0, '20-29': 0, '30-39': 0, '40-49': 0, '50-59': 0, '60-69': 0, '70+': 0 };
        patients.forEach(p => {
            if (p.age < 20) buckets['0-19']++;
            else if (p.age < 30) buckets['20-29']++;
            else if (p.age < 40) buckets['30-39']++;
            else if (p.age < 50) buckets['40-49']++;
            else if (p.age < 60) buckets['50-59']++;
            else if (p.age < 70) buckets['60-69']++;
            else buckets['70+']++;
        });
        return Object.entries(buckets).map(([name, value]) => ({ name, value }));
    }, [patients]);

    const genderDistribution = useMemo(() => {
        const counts = patients.reduce((acc, p) => {
            acc[p.gender] = (acc[p.gender] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [patients]);

    const appointmentVolume = useMemo(() => {
        const last30Days = new Map<string, number>();
        for (let i = 29; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            last30Days.set(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), 0);
        }
        appointments.forEach(app => {
            const appDate = new Date(app.date);
            if (appDate >= new Date(new Date().setDate(new Date().getDate() - 30))) {
                 const key = appDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                 if (last30Days.has(key)) {
                    last30Days.set(key, last30Days.get(key)! + 1);
                 }
            }
        });
        return Array.from(last30Days.entries()).map(([name, value]) => ({ name, appointments: value }));
    }, [appointments]);

    const appointmentTypes = useMemo(() => {
        const counts = appointments.reduce((acc, app) => {
            acc[app.type] = (acc[app.type] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [appointments]);

    const topConditions = useMemo(() => {
        const counts = patients.flatMap(p => p.chronicConditions).reduce((acc, cond) => {
            acc[cond] = (acc[cond] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .map(([name, value]) => ({ name, value }));
    }, [patients]);
    
    const labOrderStatus = useMemo(() => {
        const counts = labOrders.reduce((acc, order) => {
            acc[order.status] = (acc[order.status] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [labOrders]);
    
    const COLORS = ['#00837B', '#2563EB', '#F59E0B', '#DC2626', '#8B5CF6', '#84CC16'];
    const RADIAN = Math.PI / 180;
    const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);
        return (
            <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-xs font-bold">
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        );
    };

    return (
        <div className="w-full animate-fadeIn">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary">Analytics Dashboard</h1>
                    <p className="text-text-secondary">Visualize clinic performance and patient data.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                <ChartCard title="Patient Age Distribution">
                    <ResponsiveContainer>
                        <BarChart data={ageDistribution} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" fontSize={12} />
                            <YAxis fontSize={12} />
                            <Tooltip />
                            <Bar dataKey="value" fill="#00837B" name="Patients" />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Gender Distribution">
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie data={genderDistribution} cx="50%" cy="50%" labelLine={false} label={renderCustomizedLabel} outerRadius={80} fill="#8884d8" dataKey="value" nameKey="name">
                                {genderDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>
                
                 <ChartCard title="Appointment Volume (Last 30 Days)">
                    <ResponsiveContainer>
                        <LineChart data={appointmentVolume} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                             <CartesianGrid strokeDasharray="3 3" />
                             <XAxis dataKey="name" fontSize={10} interval={4} />
                             <YAxis fontSize={12} />
                             <Tooltip />
                             <Line type="monotone" dataKey="appointments" stroke="#84CC16" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Appointment Types">
                     <ResponsiveContainer>
                        <PieChart>
                            <Pie data={appointmentTypes} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value" nameKey="name">
                                {appointmentTypes.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                             <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>

                 <ChartCard title="Top 5 Chronic Conditions">
                    <ResponsiveContainer>
                        <BarChart data={topConditions} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={120} fontSize={12} />
                            <Tooltip />
                            <Bar dataKey="value" fill="#F59E0B" name="Patients">
                                {topConditions.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index + 2 % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Lab Order Status">
                    <ResponsiveContainer>
                         <PieChart>
                            <Pie data={labOrderStatus} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value" nameKey="name" label>
                                 {labOrderStatus.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                             <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>
        </div>
    );
};

export default AnalyticsPage;