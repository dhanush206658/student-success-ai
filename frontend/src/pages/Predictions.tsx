import React, { useState, useEffect } from 'react';
import { Brain, AlertTriangle, Activity, Target, ArrowRight, UserCheck, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell
} from 'recharts';
import { useNavigate } from 'react-router-dom';

export default function Predictions() {
  const navigate = useNavigate();
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);
  const [predictionResult, setPredictionResult] = useState<any | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('students');
    if (saved) {
      setStudents(JSON.parse(saved));
    }
  }, []);

  const runPrediction = (studentId: number) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;
    
    setSelectedStudent(student);
    setIsPredicting(true);
    setPredictionResult(null);

    // Mock API Call delay
    setTimeout(() => {
      // Mock SHAP Explanations based on the student's current risk/score
      const attendanceScore = parseInt(student.attendance);
      const isHighRisk = student.risk === 'High' || student.risk === 'Medium';
      
      setPredictionResult({
        ...student,
        confidence: isHighRisk ? 89 : 94,
        factors: [
          { name: 'Attendance', impact: attendanceScore < 75 ? -45 : 30, value: student.attendance },
          { name: 'Past Exams', impact: student.score < 50 ? -25 : 20, value: `${student.score}%` },
          { name: 'Assignments', impact: student.score < 50 ? -15 : 15, value: isHighRisk ? 'Poor' : 'Good' },
          { name: 'Participation', impact: isHighRisk ? -15 : 10, value: isHighRisk ? 'Low' : 'High' },
        ],
        radarData: [
          { subject: 'Attendance', A: attendanceScore, fullMark: 100 },
          { subject: 'Internal Marks', A: student.score, fullMark: 100 },
          { subject: 'Assignments', A: isHighRisk ? 40 : 85, fullMark: 100 },
          { subject: 'Participation', A: isHighRisk ? 30 : 90, fullMark: 100 },
          { subject: 'Behavior', A: 80, fullMark: 100 },
        ]
      });
      setIsPredicting(false);
    }, 1500);
  };

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">AI Predictions & Analysis</h1>
          <p className="text-sm text-gray-500 mt-1">Run predictive models on students to understand risk factors.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        
        {/* Left Column: Student Selection */}
        <div className="col-span-1 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col h-[600px]">
          <div className="mb-4">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-blue-600" /> Select Student
            </h3>
            <p className="text-xs text-gray-500 mt-1">Choose a student to run the AI prediction model.</p>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-2 pr-2">
            {students.length > 0 ? (
              students.map(s => (
                <button 
                  key={s.id}
                  onClick={() => runPrediction(s.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    selectedStudent?.id === s.id 
                      ? 'border-blue-500 bg-blue-50/50 shadow-sm ring-1 ring-blue-500' 
                      : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-semibold text-gray-800 text-sm">{s.name}</div>
                  <div className="text-xs text-gray-500 flex justify-between mt-1">
                    <span>{s.dept}</span>
                    <span className={`font-medium ${s.risk === 'High' ? 'text-red-500' : s.risk === 'Medium' ? 'text-orange-500' : 'text-green-500'}`}>
                      {s.risk} Risk
                    </span>
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center py-10 text-gray-400 text-sm">
                No students available.<br/>Please add students in Dashboard first.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Prediction Results */}
        <div className="col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden flex flex-col min-h-[600px]">
          {!selectedStudent ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <Brain className="w-16 h-16 text-gray-200 mb-4" />
              <h3 className="text-lg font-medium text-gray-500">No Student Selected</h3>
              <p className="text-sm mt-1">Select a student from the list to view their AI predictions.</p>
            </div>
          ) : isPredicting ? (
            <div className="flex-1 flex flex-col items-center justify-center text-blue-600 animate-in fade-in zoom-in duration-300">
              <Loader2 className="w-12 h-12 animate-spin mb-4" />
              <h3 className="text-lg font-bold">Running XGBoost Model...</h3>
              <p className="text-sm text-gray-500 mt-1">Analyzing past records, attendance, and behavior...</p>
            </div>
          ) : predictionResult ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
              {/* Header Info */}
              <div className="flex justify-between items-start mb-8 pb-6 border-b border-gray-100">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{predictionResult.name}</h2>
                  <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                    <span className="bg-gray-100 px-2 py-1 rounded-md">{predictionResult.dept}</span>
                    <span>•</span>
                    <span>Model Confidence: <span className="font-bold text-green-600">{predictionResult.confidence}%</span></span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm text-gray-500 mb-1">Predicted Outcome</div>
                  <div className={`text-2xl font-black ${
                    predictionResult.risk === 'High' ? 'text-red-600' : 
                    predictionResult.risk === 'Medium' ? 'text-orange-500' : 'text-green-600'
                  }`}>
                    {predictionResult.risk.toUpperCase()} RISK
                  </div>
                </div>
              </div>

              {/* Main Analysis Area */}
              <div className="flex-1 grid grid-cols-2 gap-8">
                
                {/* Explainable AI Factors */}
                <div>
                  <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Target className="w-4 h-4 text-purple-600" /> Key Impact Factors (SHAP)
                  </h3>
                  <div className="space-y-4">
                    {predictionResult.factors.map((factor: any, i: number) => (
                      <div key={i} className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-semibold text-gray-700">{factor.name}</span>
                          <span className="text-xs text-gray-500">{factor.value}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 flex items-center">
                          {factor.impact > 0 ? (
                            <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${Math.abs(factor.impact)}%` }}></div>
                          ) : (
                            <div className="bg-red-500 h-1.5 rounded-full ml-auto" style={{ width: `${Math.abs(factor.impact)}%` }}></div>
                          )}
                        </div>
                        <div className="text-[10px] mt-1 text-right text-gray-400">
                          {factor.impact > 0 ? 'Positive Impact' : 'Negative Impact'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Radar Chart */}
                <div className="flex flex-col items-center">
                  <h3 className="font-bold text-gray-800 mb-2 w-full text-left">Skill Radar</h3>
                  <div className="w-full h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={predictionResult.radarData}>
                        <PolarGrid stroke="#e5e7eb" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 10 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar
                          name="Student"
                          dataKey="A"
                          stroke="#3b82f6"
                          fill="#3b82f6"
                          fillOpacity={0.4}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  
                  {/* Recommended Action */}
                  <div className="w-full mt-auto bg-blue-50 border border-blue-100 p-4 rounded-xl">
                    <h4 className="text-sm font-bold text-blue-800 mb-1 flex items-center gap-2">
                      <Activity className="w-4 h-4" /> Recommended Action
                    </h4>
                    <p className="text-xs text-blue-600 leading-relaxed">
                      {predictionResult.risk === 'High' 
                        ? 'Immediate intervention required. Assign a mentor and schedule a parent-teacher meeting. Focus on improving attendance.'
                        : predictionResult.risk === 'Medium'
                        ? 'Monitor closely. Recommend extra tutorial classes for weak subjects.'
                        : 'Student is performing well. Encourage participation in advanced projects or coding clubs.'
                      }
                    </p>
                    <button onClick={() => navigate('/interventions')} className="mt-3 text-xs font-bold text-white bg-blue-600 px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-blue-700 transition-colors">
                      Create Intervention <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
