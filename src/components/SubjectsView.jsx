import { useState } from 'react';
import { Plus } from 'lucide-react';
import SubjectCard from './SubjectCard';
import { useStudy } from '../context/StudyContext';

const SubjectsView = () => {
  const { activeSemester, activeSemesterId, addSubject } = useStudy();
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');

  if (!activeSemester) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>No semester selected.</p>
      </div>
    );
  }

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (newSubjectName.trim()) {
      addSubject(activeSemesterId, newSubjectName);
      setNewSubjectName('');
      setShowAddSubject(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Subjects</h2>
        <button
          onClick={() => setShowAddSubject(!showAddSubject)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={18} />
          Add Subject
        </button>
      </div>

      {showAddSubject && (
        <form onSubmit={handleAddSubject} className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex gap-2">
            <input
              type="text"
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)}
              placeholder="Enter subject name..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                setShowAddSubject(false);
                setNewSubjectName('');
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {activeSemester.subjects.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-2">No subjects yet in this semester.</p>
          <p className="text-sm text-gray-500">Click "Add Subject" to get started.</p>
        </div>
      ) : (
        <div>
          {activeSemester.subjects.map(subject => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SubjectsView;
