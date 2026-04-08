import { useState } from 'react';
import { Plus, Trash2, FileText } from 'lucide-react';
import { useStudy } from '../context/StudyContext';

const PastPapers = () => {
  const { activeSemester, activeSemesterId, addPastPaper, deletePastPaper } = useStudy();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    year: '',
    subject: '',
    score: '',
    notes: ''
  });

  if (!activeSemester) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.year && formData.subject) {
      addPastPaper(activeSemesterId, formData);
      setFormData({ year: '', subject: '', score: '', notes: '' });
      setShowAddForm(false);
    }
  };

  const handleDelete = (paperId) => {
    if (window.confirm('Are you sure you want to delete this past paper record?')) {
      deletePastPaper(activeSemesterId, paperId);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="text-purple-600" size={24} />
          <h2 className="text-xl font-bold text-gray-800">Past Papers</h2>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus size={18} />
          Add Past Paper
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Year <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                placeholder="e.g., 2023"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subject <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g., Power Electronics"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Score/Grade
              </label>
              <input
                type="text"
                value={formData.score}
                onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                placeholder="e.g., 85% or A"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <input
                type="text"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Optional notes"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
            >
              Add Paper
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setFormData({ year: '', subject: '', score: '', notes: '' });
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {activeSemester.pastPapers.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <FileText size={48} className="mx-auto mb-3 text-gray-300" />
          <p>No past papers recorded yet.</p>
          <p className="text-sm">Click "Add Past Paper" to get started.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Year</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Subject</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Score/Grade</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Notes</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {activeSemester.pastPapers.map(paper => (
                <tr key={paper.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">{paper.year}</td>
                  <td className="py-3 px-4 font-medium">{paper.subject}</td>
                  <td className="py-3 px-4">
                    {paper.score ? (
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
                        {paper.score}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-gray-600 text-sm">{paper.notes || '-'}</td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleDelete(paper.id)}
                      className="text-red-600 hover:text-red-800 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PastPapers;
