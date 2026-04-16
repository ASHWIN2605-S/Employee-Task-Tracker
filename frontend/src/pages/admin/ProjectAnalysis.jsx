import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { cn } from '../../lib/utils';

// Brand colors
const COLORS = ['#1e3a8a', '#3b82f6', '#93c5fd', '#e0f2fe', '#64748b'];

const ProjectAnalysis = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const projectId = searchParams.get('projectId');

  // Simulated Global Data Sets
  const allProjects = [
    { id: '1', name: 'CRM Redesign' },
    { id: '2', name: 'Develop API Endpoints' },
    { id: '3', name: 'Onboarding Flow' }
  ];

  // Simulated useMemo filtering logic to fulfill requirements:
  // If projectId exists, scale the mock numbers down to represent a single project,
  // otherwise show the full aggregate data.
  const analyticsData = useMemo(() => {
    const scale = projectId ? 0.4 : 1; // scale data directly for easy simulation
    
    return {
      hoursByMember: [
        { name: 'Sophia', hours: Math.round(112 * scale) },
        { name: 'Om Prakash', hours: Math.round(95 * scale) },
        { name: 'Amanda', hours: Math.round(130 * scale) },
        { name: 'David', hours: Math.round(85 * scale) }
      ],
      performance: {
        completion: projectId ? 68 : 72,
        tasksCompleted: Math.round(180 * scale),
        tasksTotal: Math.round(250 * scale),
      },
      utilization: projectId ? 81 : 72,
      timeByCategory: [
        { name: 'Design', value: Math.round(45 * scale) },
        { name: 'Development', value: Math.round(120 * scale) },
        { name: 'Testing', value: Math.round(35 * scale) },
        { name: 'Meetings', value: Math.round(25 * scale) }
      ],
      taskEfficiency: [
        { category: 'Frontend', estimated: Math.round(120 * scale), actual: Math.round(135 * scale) },
        { category: 'Backend', estimated: Math.round(150 * scale), actual: Math.round(140 * scale) },
        { category: 'QA', estimated: Math.round(45 * scale), actual: Math.round(42 * scale) },
        { category: 'Design', estimated: Math.round(80 * scale), actual: Math.round(85 * scale) },
      ],
      topPerformers: {
        completion: [
          { name: 'Sophia B.', rate: 95 },
          { name: 'Amanda K.', rate: 92 },
          { name: 'Om P.', rate: 88 },
        ],
        efficiency: [
          { name: 'Amanda K.', score: 96 },
          { name: 'David O.', score: 91 },
          { name: 'Sophia B.', score: 89 },
        ]
      }
    };
  }, [projectId]);

  // Card Wrapper Component matching the requested aesthetic
  const AnalyticCard = ({ title, children, extraControl }) => (
    <div className="bg-white rounded-xl shadow border border-slate-100 border-t-4 border-t-[#1e3a8a] p-6 flex flex-col min-h-[420px] transition-all hover:shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-black tracking-tight text-[#1e3a8a]">{title}</h3>
        {extraControl && <div>{extraControl}</div>}
      </div>
      <div className="flex-1 w-full h-full flex flex-col relative justify-center">
        {children}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-2 space-y-6 animate-in fade-in duration-700 pb-20">
      
      {/* Header and Filter */}
      <div className="flex justify-between items-end mb-8 px-2 pt-4">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">Project Data Analysis</h1>
          <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-widest opacity-80">
            {projectId ? `Viewing specific analysis for Project ID: ${projectId}` : 'Global Aggregated Project Overview'}
          </p>
        </div>
        <div>
          <select 
            className="bg-white border-2 border-slate-200 text-slate-700 font-bold text-sm px-4 py-3 rounded-xl shadow-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none w-56 cursor-pointer"
            value={projectId || ""}
            onChange={(e) => {
              if (e.target.value) {
                setSearchParams({ projectId: e.target.value });
              } else {
                setSearchParams({});
              }
            }}
          >
            <option value="">All Projects</option>
            {allProjects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Panel 1: Hours Logged by Member (Vertical Bar Chart) */}
        <AnalyticCard title="Hours Logged by Team Member">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.hoursByMember} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} axisLine={false} tickLine={false} />
              <YAxis tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
              <Bar dataKey="hours" fill="#1e3a8a" radius={[4, 4, 0, 0]} maxBarSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </AnalyticCard>

        {/* Panel 2: Project Performance (Gauge & Progress) */}
        <AnalyticCard title="Project Performance">
          <div className="flex flex-col items-center justify-center h-full gap-8">
             {/* Half Circle Gauge */}
             <div className="relative w-full h-[180px]">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={[
                       { name: 'Completed', value: analyticsData.performance.completion },
                       { name: 'Remaining', value: 100 - analyticsData.performance.completion }
                     ]}
                     cx="50%" cy="100%"
                     startAngle={180} endAngle={0}
                     innerRadius={80} outerRadius={110}
                     dataKey="value" stroke="none"
                   >
                     <Cell fill="#1e3a8a" />
                     <Cell fill="#e2e8f0" />
                   </Pie>
                 </PieChart>
               </ResponsiveContainer>
               <div className="absolute bottom-0 left-0 w-full flex flex-col items-center justify-center translate-y-2">
                 <span className="text-5xl font-black text-[#1e3a8a]">{analyticsData.performance.completion}%</span>
                 <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Overall Completion</span>
               </div>
             </div>

             {/* Bullet Progress Bar */}
             <div className="w-full px-6 mt-4">
               <div className="flex justify-between items-end mb-2">
                 <span className="text-sm font-bold text-slate-700">Tasks Completed</span>
                 <span className="text-lg font-black text-[#1e3a8a]">{analyticsData.performance.tasksCompleted} / {analyticsData.performance.tasksTotal}</span>
               </div>
               <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                 <div 
                   className="h-full bg-[#1e3a8a] rounded-full transition-all duration-1000" 
                   style={{ width: `${(analyticsData.performance.tasksCompleted / analyticsData.performance.tasksTotal) * 100}%` }}
                 ></div>
               </div>
             </div>
          </div>
        </AnalyticCard>

        {/* Panel 3: Team Utilization (Vertical Thick Bar) */}
        <AnalyticCard 
          title="Team Utilization" 
          extraControl={
            <select className="bg-slate-50 border border-slate-200 text-xs font-bold p-1 rounded">
              <option>All Teams</option>
              <option>Frontend</option>
              <option>Backend</option>
            </select>
          }
        >
          <div className="flex flex-col items-center justify-center h-full w-full">
            <div className="relative w-32 h-64 bg-slate-100 rounded-[2rem] overflow-hidden shadow-inner flex items-end">
               <div 
                 className="w-full bg-[#1e3a8a] rounded-[2rem] transition-all duration-1000 flex items-start justify-center pt-4 shadow-lg"
                 style={{ height: `${analyticsData.utilization}%` }}
               >
                 <span className="text-2xl font-black text-white">{analyticsData.utilization}%</span>
               </div>
            </div>
            <p className="mt-6 text-sm font-bold text-slate-500 uppercase tracking-widest text-center max-w-[150px]">
              Allocated Hours Used
            </p>
          </div>
        </AnalyticCard>

        {/* Panel 4: Time by Task Category (Donut Chart) */}
        <AnalyticCard title="Time by Task Category">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.timeByCategory}
                cx="50%" cy="50%"
                innerRadius={70} outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={{ stroke: '#94a3b8', strokeWidth: 1 }}
              >
                {analyticsData.timeByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
            </PieChart>
          </ResponsiveContainer>
        </AnalyticCard>

        {/* Panel 5: Estimated vs Actual Hours (Grouped Bar Chart) */}
        <AnalyticCard 
          title="Estimated vs Actual Hours"
          extraControl={
            <select className="bg-slate-50 border border-slate-200 text-xs font-bold p-1 rounded">
              <option>All Tasks</option>
              <option>Features</option>
              <option>Bugs</option>
            </select>
          }
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.taskEfficiency} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="category" tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} axisLine={false} tickLine={false} />
              <YAxis tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
              <Legend wrapperStyle={{ fontSize: '12px', fontWeight: 'bold' }} />
              <Bar dataKey="estimated" name="Estimated Hours" fill="#94a3b8" radius={[2, 2, 0, 0]} maxBarSize={30} />
              <Bar dataKey="actual" name="Actual Hours" fill="#1e3a8a" radius={[2, 2, 0, 0]} maxBarSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </AnalyticCard>

        {/* Panel 6: Top Performers (Data Tables) */}
        <AnalyticCard title="Top Performers This Month">
          <div className="flex flex-col gap-6 h-full w-full justify-center">
            
            {/* Table 1 */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">Task Completion Rate</h4>
              <div className="rounded-lg overflow-hidden border border-slate-100">
                {analyticsData.topPerformers.completion.map((user, i) => (
                  <div key={i} className={cn("flex justify-between items-center px-4 py-2", i % 2 === 0 ? "bg-slate-50" : "bg-white")}>
                    <span className="text-sm font-bold text-slate-700">{user.name}</span>
                    <span className="text-sm font-black text-[#1e3a8a]">{user.rate}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Table 2 */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">Efficiency Score</h4>
              <div className="rounded-lg overflow-hidden border border-slate-100">
                {analyticsData.topPerformers.efficiency.map((user, i) => (
                  <div key={i} className={cn("flex justify-between items-center px-4 py-2", i % 2 === 0 ? "bg-slate-50" : "bg-white")}>
                    <span className="text-sm font-bold text-slate-700">{user.name}</span>
                    <span className="text-sm font-black text-[#3b82f6]">{user.score}%</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </AnalyticCard>

      </div>
    </div>
  );
};

export default ProjectAnalysis;
