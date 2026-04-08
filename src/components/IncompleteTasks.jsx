import { AlertCircle, CheckCircle2, PlayCircle } from 'lucide-react';
import { useStudy } from '../context/StudyContext';

const IncompleteTasks = () => {
  const { activeSemester } = useStudy();
  
  if (!activeSemester) return null;
  
  const getInProgressTasks = () => {
    const tasks = [];
    
    const traverseTopics = (topics, subjectName, path = []) => {
      topics.forEach(topic => {
        const currentPath = [...path, topic.title];
        
        if (topic.subtopics && topic.subtopics.length > 0) {
          traverseTopics(topic.subtopics, subjectName, currentPath);
        } else {
          if (topic.status === 'in-progress' && topic.progressNote) {
            tasks.push({
              subject: subjectName,
              topic: currentPath.join(' > '),
              progressNote: topic.progressNote
            });
          }
        }
      });
    };

    activeSemester.subjects.forEach(subject => {
      traverseTopics(subject.topics, subject.name);
    });

    return tasks;
  };

  const inProgressTasks = getInProgressTasks();

  if (inProgressTasks.length === 0) {
    return null;
  }

  return (
    <div className="mb-4 md:mb-6">
      <div className="bg-white border border-zinc-200 rounded-2xl p-4 md:p-6 shadow-soft">
        <div className="flex items-start gap-3">
          <PlayCircle className="text-amber-600 mt-1 flex-shrink-0" size={24} />
          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-semibold text-zinc-900 mb-3 text-base md:text-lg">
              Continue Where You Left Off ({inProgressTasks.length})
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {inProgressTasks.map((task, idx) => (
                <div key={idx} className="bg-zinc-50 rounded-xl p-3 md:p-3 border border-zinc-200">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-medium text-zinc-900 text-base">{task.subject}</p>
                      <p className="text-sm font-body text-zinc-600 mb-1 break-words">{task.topic}</p>
                      <p className="text-sm font-body text-amber-700 italic break-words">📍 {task.progressNote}</p>
                    </div>
                    <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full whitespace-nowrap font-medium self-start">
                      In Progress
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncompleteTasks;
