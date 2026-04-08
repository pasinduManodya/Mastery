import { useState } from 'react';
import { Plus, Trash2, FileText, CheckCircle2, Circle } from 'lucide-react';
import { useStudy } from '../context/StudyContext';

const SubjectPastPapers = ({ subject }) => {
  const { activeSemesterId, addPastPaper, updatePastPaper, deletePastPaper } = useStudy();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    year: '',
    month: '',
    remarks: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.year && formData.month) {
      addPastPaper(activeSemesterId, subject.id, formData);
      setFormData({ year: '', month: '', remarks: '' });
      setShowAddForm(false);
    }
  };

  const handleDelete = (paperId) => {
    if (window.confirm('Are you sure you want to delete this past paper record?')) {
      deletePastPaper(activeSemesterId, subject.id, paperId);
    }
  };

  const toggleComplete = (paper) => {
    updatePastPaper(activeSemesterId, subject.id, paper.id, { completed: !paper.completed });
  };

  const updateRemarks = (paperId, remarks) => {
    updatePastPaper(activeSemesterId, subject.id, paperId, { remarks });
  };

  const pastPapers = subject.pastPapers || [];

  return (
    <div className="mt-6 bg-purple-50 border border-purple-200 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="text-purple-600" size={20} />
          <h3 className="text-lg font-semibold text-gray-800">Past Papers</h3>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
          title="Add Past Paper"
        >
          <Plus size={20} />
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="mb-4 p-4 bg-white border border-purple-300 rounded-lg">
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
                Month <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.month}
                onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              >
                <option value="">Select month</option>
                <option value="January">January</option>
                <option value="February">February</option>
                <option value="March">March</option>
                <option value="April">April</option>
                <option value="May">May</option>
                <option value="June">June</option>
                <option value="July">July</option>
                <option value="August">August</option>
                <option value="September">September</option>
                <option value="October">October</option>
                <option value="November">November</option>
                <option value="December">December</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Remarks / Questions Done
              </label>
              <textarea
                value={formData.remarks}
                onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                placeholder="e.g., Q1, Q2a, Q3 done. Q2b, Q4 remaining."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                rows="2"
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
                setFormData({ year: '', month: '', remarks: '' });
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {pastPapers.length === 0 ? (
        <div className="text-center py-6 text-gray-500">
          <FileText size={40} className="mx-auto mb-2 text-gray-300" />
          <p className="text-sm">No past papers recorded yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {pastPapers.map(paper => (
            <div key={paper.id} className={`bg-white rounded-lg p-4 border ${paper.completed ? 'border-green-300 bg-green-50' : 'border-gray-200'}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <button
                      onClick={() => toggleComplete(paper)}
                      className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        paper.completed
                          ? 'bg-green-600 text-white hover:bg-green-700'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {paper.completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                      {paper.completed ? 'Completed' : 'Mark Complete'}
                    </button>
                    <span className="text-lg font-semibold text-gray-800">{paper.month} {paper.year}</span>
                  </div>
                  <div className="mt-2">
                    <label className="block text-xs font-medium text-gray-600 mb-1">Remarks:</label>
                    <textarea
                      value={paper.remarks || ''}
                      onChange={(e) => updateRemarks(paper.id, e.target.value)}
                      placeholder="Add remarks about questions done/remaining..."
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      rows="2"
                    />
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(paper.id)}
                  className="ml-4 text-red-600 hover:text-red-800 transition-colors"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SubjectPastPapers;
