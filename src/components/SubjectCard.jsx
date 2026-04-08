import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, BookOpen } from 'lucide-react';
import TopicItem from './TopicItem';
import { useStudy } from '../context/StudyContext';

const SubjectCard = ({ subject }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddTopic, setShowAddTopic] = useState(false);
  const [newTopicTitle, setNewTopicTitle] = useState('');
  
  const { activeSemesterId, addTopic } = useStudy();

  const handleAddTopic = (e) => {
    e.preventDefault();
    if (newTopicTitle.trim()) {
      addTopic(activeSemesterId, subject.id, newTopicTitle);
      setNewTopicTitle('');
      setShowAddTopic(false);
      setIsExpanded(true);
    }
  };

  const getCompletionStats = () => {
    let total = 0;
    let studied = 0;
    let revised = 0;
    let mastered = 0;

    const countTopics = (topics) => {
      topics.forEach(topic => {
        if (topic.subtopics && topic.subtopics.length > 0) {
          countTopics(topic.subtopics);
        } else {
          total++;
          if (topic.studied) studied++;
          if (topic.revised) revised++;
          if (topic.mastered) mastered++;
        }
      });
    };

    countTopics(subject.topics);
    return { total, studied, revised, mastered };
  };

  const stats = getCompletionStats();

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm mb-4">
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-gray-600 hover:text-gray-900"
            >
              {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
            </button>
            <BookOpen className="text-blue-600" size={20} />
            <h3 className="text-lg font-bold text-gray-800">{subject.name}</h3>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-yellow-600 font-medium">{stats.studied}/{stats.total} Studied</span>
              <span className="text-blue-600 font-medium">{stats.revised}/{stats.total} Revised</span>
              <span className="text-green-600 font-medium">{stats.mastered}/{stats.total} Mastered</span>
            </div>
            <button
              onClick={() => setShowAddTopic(!showAddTopic)}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
            >
              <Plus size={16} />
              Add Topic
            </button>
          </div>
        </div>

        {showAddTopic && (
          <form onSubmit={handleAddTopic} className="mt-3 flex gap-2">
            <input
              type="text"
              value={newTopicTitle}
              onChange={(e) => setNewTopicTitle(e.target.value)}
              placeholder="Enter topic title..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddTopic(false);
                setNewTopicTitle('');
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
          </form>
        )}
      </div>

      {isExpanded && (
        <div className="p-4">
          {subject.topics.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No topics yet. Click "Add Topic" to get started.</p>
          ) : (
            subject.topics.map(topic => (
              <TopicItem
                key={topic.id}
                topic={topic}
                subjectId={subject.id}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default SubjectCard;
