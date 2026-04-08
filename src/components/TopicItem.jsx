import { useState } from 'react';
import { ChevronRight, ChevronDown, Plus } from 'lucide-react';
import { useStudy } from '../context/StudyContext';

const TopicItem = ({ topic, subjectId, level = 0, path = [] }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddSubtopic, setShowAddSubtopic] = useState(false);
  const [newSubtopicTitle, setNewSubtopicTitle] = useState('');
  const [showProgressNote, setShowProgressNote] = useState(false);
  
  const { activeSemesterId, updateTopicProgress, addTopic } = useStudy();
  
  const hasSubtopics = topic.subtopics && topic.subtopics.length > 0;
  const isLeafNode = !hasSubtopics;
  
  const currentPath = [...path, topic.id];

  const handleStatusChange = (newStatus) => {
    console.log('Status changing to:', newStatus, 'for topic:', topic.title);
    
    if (newStatus === 'done') {
      // Mark as done (this will increment the star count in context)
      updateTopicProgress(activeSemesterId, subjectId, topic.id, 'status', 'done');
      
      // Immediately reset to not-started after a brief moment
      setTimeout(() => {
        updateTopicProgress(activeSemesterId, subjectId, topic.id, 'status', 'not-started');
        updateTopicProgress(activeSemesterId, subjectId, topic.id, 'progressNote', '');
      }, 100);
      
      setShowProgressNote(false);
    } else {
      updateTopicProgress(activeSemesterId, subjectId, topic.id, 'status', newStatus);
      
      if (newStatus === 'in-progress') {
        setShowProgressNote(true);
      } else {
        setShowProgressNote(false);
        updateTopicProgress(activeSemesterId, subjectId, topic.id, 'progressNote', '');
      }
    }
  };

  const handleProgressNoteChange = (note) => {
    updateTopicProgress(activeSemesterId, subjectId, topic.id, 'progressNote', note);
  };

  const handleRemoveStar = () => {
    if (window.confirm('Remove one star? This will decrease your revision count by 1.')) {
      const currentCount = topic.revisionCount || 0;
      if (currentCount > 0) {
        updateTopicProgress(activeSemesterId, subjectId, topic.id, 'revisionCount', currentCount - 1);
      }
    }
  };

  const handleAddSubtopic = (e) => {
    e.preventDefault();
    if (newSubtopicTitle.trim()) {
      addTopic(activeSemesterId, subjectId, newSubtopicTitle, currentPath);
      setNewSubtopicTitle('');
      setShowAddSubtopic(false);
      setIsExpanded(true);
    }
  };

  const getProgressColor = () => {
    const status = topic.status || 'not-started';
    console.log('Topic:', topic.title, 'Status:', status);
    if (status === 'done') return 'bg-emerald-50 border-emerald-200/60';
    if (status === 'in-progress') return 'bg-amber-50 border-amber-200/60';
    return 'bg-white border-zinc-200';
  };

  const getStatusBadge = () => {
    const status = topic.status || 'not-started';
    const badges = {
      'not-started': { text: 'Not Started', color: 'bg-zinc-100 text-zinc-500' },
      'in-progress': { text: 'In Progress', color: 'bg-amber-100 text-amber-700' },
      'done': { text: 'Done', color: 'bg-emerald-100 text-emerald-700' }
    };
    return badges[status];
  };

  return (
    <div className={`mb-2 ${level > 0 ? 'ml-3 md:ml-6' : ''}`}>
      <div className={`border rounded-xl p-3 md:p-3 ${getProgressColor()} transition-colors shadow-soft`}>
        {/* Mobile Layout */}
        <div className="md:hidden">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-start flex-1 min-w-0">
              {hasSubtopics && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="mr-2 text-zinc-600 hover:text-zinc-900 flex-shrink-0 mt-0.5"
                >
                  {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                </button>
              )}
              <span className={`${hasSubtopics ? 'font-heading font-semibold' : 'font-body'} text-zinc-900 text-base break-words`}>
                {topic.title}
              </span>
            </div>
            <button
              onClick={() => setShowAddSubtopic(!showAddSubtopic)}
              className="text-zinc-500 hover:text-zinc-900 transition-colors p-2 -mr-2 flex-shrink-0"
              title="Add subtopic"
            >
              <Plus size={20} />
            </button>
          </div>

          {isLeafNode && (
            <div className="flex flex-col gap-2 mt-3">
              {(topic.revisionCount > 0) && (
                <div className="flex justify-center">
                  <div className="flex flex-col gap-1">
                    <div className="grid grid-cols-5 gap-1" title={`Completed ${topic.revisionCount} time${topic.revisionCount > 1 ? 's' : ''}`}>
                      {[...Array(Math.min(topic.revisionCount, 10))].map((_, i) => (
                        <button
                          key={i}
                          onClick={handleRemoveStar}
                          className="text-yellow-500 hover:text-red-500 transition-colors text-lg cursor-pointer"
                          title="Click to remove a star"
                        >
                          ⭐
                        </button>
                      ))}
                    </div>
                    {topic.revisionCount > 10 && (
                      <span className="text-xs font-semibold text-yellow-600 text-center">+{topic.revisionCount - 10} more</span>
                    )}
                  </div>
                </div>
              )}
              <select
                value={topic.status || 'not-started'}
                onChange={(e) => handleStatusChange(e.target.value)}
                className={`w-full px-3 py-2.5 text-sm font-body font-medium rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-zinc-900 cursor-pointer ${getStatusBadge().color}`}
              >
                <option value="not-started">📋 Not Started</option>
                <option value="in-progress">⏳ In Progress</option>
                <option value="done">✅ Done</option>
              </select>
            </div>
          )}
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:grid grid-cols-[1fr_180px_140px_40px] gap-4 items-center">
          <div className="flex items-center">
            {hasSubtopics && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mr-2 text-zinc-600 hover:text-zinc-900"
              >
                {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              </button>
            )}
            <span className={`${hasSubtopics ? 'font-heading font-semibold' : 'font-body'} text-zinc-900`}>
              {topic.title}
            </span>
          </div>

          {isLeafNode ? (
            <>
              <div className="flex justify-center">
                {(topic.revisionCount > 0) ? (
                  <div className="flex flex-col gap-1">
                    <div className="grid grid-cols-5 gap-1" title={`Completed ${topic.revisionCount} time${topic.revisionCount > 1 ? 's' : ''}`}>
                      {[...Array(Math.min(topic.revisionCount, 10))].map((_, i) => (
                        <button
                          key={i}
                          onClick={handleRemoveStar}
                          className="text-yellow-500 hover:text-red-500 transition-colors text-base cursor-pointer"
                          title="Click to remove a star"
                        >
                          ⭐
                        </button>
                      ))}
                    </div>
                    {topic.revisionCount > 10 && (
                      <span className="text-xs font-semibold text-yellow-600 text-center">+{topic.revisionCount - 10} more</span>
                    )}
                  </div>
                ) : (
                  <div className="h-6"></div>
                )}
              </div>

              <div className="flex justify-end">
                <select
                  value={topic.status || 'not-started'}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className={`px-3 py-1.5 text-sm font-body font-medium rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-zinc-900 cursor-pointer ${getStatusBadge().color}`}
                >
                  <option value="not-started">📋 Not Started</option>
                  <option value="in-progress">⏳ In Progress</option>
                  <option value="done">✅ Done</option>
                </select>
              </div>
            </>
          ) : (
            <>
              <div></div>
              <div></div>
            </>
          )}
            
          <div className="flex justify-end">
            <button
              onClick={() => setShowAddSubtopic(!showAddSubtopic)}
              className="text-zinc-500 hover:text-zinc-900 transition-colors"
              title="Add subtopic"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>

        {isLeafNode && topic.status === 'in-progress' && (
          <div className="mt-3 pt-3 border-t border-zinc-200">
            <label className="block text-xs md:text-xs font-body font-medium text-zinc-600 mb-2">
              Progress Note (Where you left off):
            </label>
            <input
              type="text"
              value={topic.progressNote || ''}
              onChange={(e) => handleProgressNoteChange(e.target.value)}
              placeholder="e.g., Completed up to page 45, Watched half the lecture..."
              className="w-full px-4 py-3 md:px-3 md:py-2 text-base md:text-sm font-body border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        )}

        {showAddSubtopic && (
          <form onSubmit={handleAddSubtopic} className="mt-3 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newSubtopicTitle}
              onChange={(e) => setNewSubtopicTitle(e.target.value)}
              placeholder="Enter subtopic title..."
              className="flex-1 px-4 py-3 md:px-3 md:py-1.5 text-base md:text-sm font-body border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 sm:flex-none px-6 py-3 md:px-3 md:py-1.5 text-base md:text-sm font-medium bg-zinc-900 text-white rounded-lg hover:bg-zinc-800"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddSubtopic(false);
                  setNewSubtopicTitle('');
                }}
                className="flex-1 sm:flex-none px-6 py-3 md:px-3 md:py-1.5 text-base md:text-sm font-medium bg-zinc-100 text-zinc-700 rounded-lg hover:bg-zinc-200"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {hasSubtopics && isExpanded && (
        <div className="mt-2">
          {topic.subtopics.map(subtopic => (
            <TopicItem
              key={subtopic.id}
              topic={subtopic}
              subjectId={subjectId}
              level={level + 1}
              path={currentPath}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TopicItem;
