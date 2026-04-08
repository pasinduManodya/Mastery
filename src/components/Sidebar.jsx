import { useState } from 'react';
import { Plus, BookMarked, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStudy } from '../context/StudyContext';

const Sidebar = () => {
  const { semesters, activeSemesterId, setActiveSemesterId, addSemester, updateSemester, deleteSemester } = useStudy();
  const [showAddSemester, setShowAddSemester] = useState(false);
  const [newSemesterTitle, setNewSemesterTitle] = useState('');
  const [editingSemesterId, setEditingSemesterId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(true);

  const handleAddSemester = (e) => {
    e.preventDefault();
    if (newSemesterTitle.trim()) {
      addSemester(newSemesterTitle);
      setNewSemesterTitle('');
      setShowAddSemester(false);
    }
  };

  const handleEditSemester = (e, semesterId) => {
    e.preventDefault();
    if (editTitle.trim()) {
      updateSemester(semesterId, editTitle);
      setEditingSemesterId(null);
      setEditTitle('');
    }
  };

  const handleDeleteSemester = (e, semesterId) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this semester? All subjects and topics will be lost.')) {
      deleteSemester(semesterId);
    }
  };

  const startEdit = (e, semester) => {
    e.stopPropagation();
    setEditingSemesterId(semester.id);
    setEditTitle(semester.title);
  };

  return (
    <div className={`${isCollapsed ? 'w-16' : 'w-64'} bg-zinc-900 text-white h-screen flex flex-col transition-all duration-300 relative`}>
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-6 bg-zinc-800 border border-zinc-700 rounded-full p-1 hover:bg-zinc-700 transition-colors z-10"
        title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      {!isCollapsed && (
        <>
          <div className="p-6 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <BookMarked size={28} className="text-zinc-400" />
              <h1 className="text-xl font-heading font-bold">Study Tracker</h1>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-4">
              <h2 className="text-xs uppercase tracking-wider text-zinc-500 mb-2 px-2 font-heading">Semesters</h2>
              <div className="space-y-1">
                {semesters.map(semester => (
                  <div key={semester.id}>
                    {editingSemesterId === semester.id ? (
                      <form onSubmit={(e) => handleEditSemester(e, semester.id)} className="space-y-2">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600 text-white font-body"
                          autoFocus
                        />
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            className="flex-1 px-2 py-1 bg-white text-zinc-900 hover:bg-zinc-100 rounded text-xs font-medium"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSemesterId(null);
                              setEditTitle('');
                            }}
                            className="flex-1 px-2 py-1 bg-zinc-800 hover:bg-zinc-700 rounded text-xs font-medium"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div
                        className={`group flex items-center justify-between px-4 py-2.5 rounded-lg transition-colors cursor-pointer ${
                          activeSemesterId === semester.id
                            ? 'bg-white text-zinc-900 font-medium'
                            : 'text-zinc-400 hover:bg-zinc-800'
                        }`}
                        onClick={() => setActiveSemesterId(semester.id)}
                      >
                        <span className="flex-1 font-body">{semester.title}</span>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => startEdit(e, semester)}
                            className="p-1 hover:bg-zinc-700 rounded"
                            title="Edit"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={(e) => handleDeleteSemester(e, semester.id)}
                            className="p-1 hover:bg-red-600 rounded"
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowAddSemester(!showAddSemester)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors font-body"
            >
              <Plus size={18} />
              <span>Add Semester</span>
            </button>

            {showAddSemester && (
              <form onSubmit={handleAddSemester} className="mt-3 space-y-2">
                <input
                  type="text"
                  value={newSemesterTitle}
                  onChange={(e) => setNewSemesterTitle(e.target.value)}
                  placeholder="e.g., Semester 6"
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600 text-white placeholder-zinc-500 font-body"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-3 py-2 bg-white text-zinc-900 hover:bg-zinc-100 rounded-lg text-sm font-medium"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddSemester(false);
                      setNewSemesterTitle('');
                    }}
                    className="flex-1 px-3 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="p-4 border-t border-zinc-800">
            <p className="text-xs text-zinc-500 text-center font-body">
              Engineering Degree Tracker
            </p>
          </div>
        </>
      )}

      {isCollapsed && (
        <div className="flex-1 flex flex-col items-center py-6 gap-4">
          <BookMarked size={24} className="text-zinc-400" />
          {semesters.map(semester => (
            <button
              key={semester.id}
              onClick={() => setActiveSemesterId(semester.id)}
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                activeSemesterId === semester.id
                  ? 'bg-white text-zinc-900'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
              }`}
              title={semester.title}
            >
              {semester.title.charAt(semester.title.length - 1)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sidebar;
