import { useState } from 'react';
import { StudyProvider, useStudy } from './context/StudyContext';
import Sidebar from './components/Sidebar';
import IncompleteTasks from './components/IncompleteTasks';
import TopicItem from './components/TopicItem';
import SubjectPastPapers from './components/SubjectPastPapers';
import { Plus, Menu, X } from 'lucide-react';

function MainContent({ activeTab }) {
  const { activeSemester, activeSemesterId, addTopic } = useStudy();
  const [showAddTopic, setShowAddTopic] = useState(false);
  const [newTopicTitle, setNewTopicTitle] = useState('');

  if (!activeSemester) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>No semester selected.</p>
      </div>
    );
  }

  const subjects = activeSemester.subjects || [];
  const activeSubject = subjects.find(s => s.id === activeTab);

  const handleAddTopic = (e) => {
    e.preventDefault();
    if (newTopicTitle.trim() && activeSubject) {
      addTopic(activeSemesterId, activeSubject.id, newTopicTitle);
      setNewTopicTitle('');
      setShowAddTopic(false);
    }
  };

  return (
    <div>
      {activeSubject && (
        <div>
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-zinc-900 truncate pr-2">{activeSubject.name}</h2>
            <button
              onClick={() => setShowAddTopic(!showAddTopic)}
              className="p-3 md:p-2 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 rounded-xl transition-colors flex-shrink-0"
              title="Add Main Topic"
            >
              <Plus size={24} className="md:w-5 md:h-5" />
            </button>
          </div>

          {showAddTopic && (
            <form onSubmit={handleAddTopic} className="mb-4 md:mb-6 p-4 bg-white border border-zinc-200 rounded-xl shadow-soft">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newTopicTitle}
                  onChange={(e) => setNewTopicTitle(e.target.value)}
                  placeholder="Enter main topic title..."
                  className="flex-1 px-4 py-3 md:px-3 md:py-2 text-base border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 font-body"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 sm:flex-none px-6 py-3 md:px-4 md:py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 font-medium text-base"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddTopic(false);
                      setNewTopicTitle('');
                    }}
                    className="flex-1 sm:flex-none px-6 py-3 md:px-4 md:py-2 bg-zinc-100 text-zinc-700 rounded-lg hover:bg-zinc-200 font-medium text-base"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          )}

          {activeSubject.topics.length === 0 ? (
            <div className="text-center py-12 bg-zinc-50 rounded-xl border-2 border-dashed border-zinc-300">
              <p className="text-zinc-600 font-body">No topics yet in this subject.</p>
              <p className="text-sm text-zinc-500 mt-2">Click "Add Main Topic" to get started.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {activeSubject.topics.map(topic => (
                <TopicItem
                  key={topic.id}
                  topic={topic}
                  subjectId={activeSubject.id}
                />
              ))}
            </div>
          )}

          <SubjectPastPapers subject={activeSubject} />
        </div>
      )}
    </div>
  );
}

function AppContent() {
  const { activeSemester, activeSemesterId, addSubject } = useStudy();
  const subjects = activeSemester?.subjects || [];
  const [activeTab, setActiveTab] = useState(subjects.length > 0 ? subjects[0].id : null);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (newSubjectName.trim()) {
      addSubject(activeSemesterId, newSubjectName);
      setNewSubjectName('');
      setShowAddSubject(false);
    }
  };

  return (
    <div className="flex h-screen bg-zinc-50">
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      {/* Sidebar - Hidden on mobile, slide in when menu open */}
      <div className={`fixed lg:relative inset-y-0 left-0 z-50 transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300`}>
        <Sidebar />
      </div>
      
      <div className="flex-1 overflow-y-auto w-full">
        {/* Mobile Header */}
        <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-zinc-200 px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 rounded-xl transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <h1 className="text-lg font-heading font-bold text-zinc-900">Study Tracker</h1>
          <div className="w-10"></div>
        </div>

        <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
          <IncompleteTasks />
          
          <div className="mb-4 md:mb-6">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h2 className="text-base md:text-lg font-heading font-semibold text-zinc-900">Subjects</h2>
              <button
                onClick={() => setShowAddSubject(!showAddSubject)}
                className="p-3 md:p-2 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 rounded-xl transition-colors"
                title="Add Subject"
              >
                <Plus size={24} className="md:w-5 md:h-5" />
              </button>
            </div>

            {showAddSubject && (
              <form onSubmit={handleAddSubject} className="mb-4 p-4 bg-white border border-zinc-200 rounded-xl shadow-soft">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={newSubjectName}
                    onChange={(e) => setNewSubjectName(e.target.value)}
                    placeholder="Enter subject name..."
                    className="flex-1 px-4 py-3 md:px-4 md:py-2 text-base border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 font-body"
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 sm:flex-none px-6 py-3 md:px-4 md:py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 font-medium text-base"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddSubject(false);
                        setNewSubjectName('');
                      }}
                      className="flex-1 sm:flex-none px-6 py-3 md:px-4 md:py-2 bg-zinc-100 text-zinc-700 rounded-lg hover:bg-zinc-200 font-medium text-base"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}

            {subjects.length > 0 && (
              <div className="border-b border-zinc-200 -mx-4 px-4 md:mx-0 md:px-0">
                <div className="flex gap-1 md:gap-2 overflow-x-auto pb-px scrollbar-hide">
                  {subjects.map(subject => (
                    <button
                      key={subject.id}
                      onClick={() => setActiveTab(subject.id)}
                      className={`px-4 md:px-4 py-3 md:py-3 font-heading font-medium transition-colors whitespace-nowrap text-sm md:text-base ${
                        activeTab === subject.id
                          ? 'text-zinc-900 border-b-2 border-zinc-900'
                          : 'text-zinc-500 hover:text-zinc-900'
                      }`}
                    >
                      {subject.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {subjects.length === 0 ? (
            <div className="text-center py-12 bg-zinc-50 rounded-xl border-2 border-dashed border-zinc-300">
              <p className="text-zinc-600 font-body mb-2">No subjects yet in this semester.</p>
              <p className="text-sm text-zinc-500">Click "Add Subject" to get started.</p>
            </div>
          ) : (
            <MainContent activeTab={activeTab} />
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <StudyProvider>
      <AppContent />
    </StudyProvider>
  );
}

export default App;
