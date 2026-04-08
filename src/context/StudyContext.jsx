import { createContext, useContext, useState, useEffect } from 'react';
import { initialSemesterData } from '../data/initialData';

const StudyContext = createContext();

export const useStudy = () => {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error('useStudy must be used within StudyProvider');
  }
  return context;
};

export const StudyProvider = ({ children }) => {
  const [semesters, setSemesters] = useState(() => {
    const saved = localStorage.getItem('studyTrackerData');
    if (saved) {
      const data = JSON.parse(saved);
      
      // Migrate old data format to new status format
      const migrateTopics = (topics) => {
        return topics.map(topic => {
          const migratedTopic = { ...topic };
          
          // If topic has old format (studied/revised/mastered), convert to status
          if (topic.studied !== undefined || topic.revised !== undefined || topic.mastered !== undefined) {
            if (topic.mastered) {
              migratedTopic.status = 'done';
            } else if (topic.revised) {
              migratedTopic.status = 'in-progress';
            } else if (topic.studied) {
              migratedTopic.status = 'in-progress';
            } else {
              migratedTopic.status = 'not-started';
            }
            
            if (!migratedTopic.progressNote) {
              migratedTopic.progressNote = '';
            }
            
            if (migratedTopic.revisionCount === undefined) {
              migratedTopic.revisionCount = 0;
            }
            
            // Remove old fields
            delete migratedTopic.studied;
            delete migratedTopic.revised;
            delete migratedTopic.mastered;
          }
          
          // Ensure all topics have revisionCount
          if (migratedTopic.revisionCount === undefined) {
            migratedTopic.revisionCount = 0;
          }
          
          // Recursively migrate subtopics
          if (migratedTopic.subtopics && migratedTopic.subtopics.length > 0) {
            migratedTopic.subtopics = migrateTopics(migratedTopic.subtopics);
          }
          
          return migratedTopic;
        });
      };
      
      const migratedData = data.map(semester => ({
        ...semester,
        subjects: semester.subjects.map(subject => ({
          ...subject,
          topics: migrateTopics(subject.topics),
          pastPapers: subject.pastPapers || []
        }))
      }));
      
      return migratedData;
    }
    return initialSemesterData;
  });

  const [activeSemesterId, setActiveSemesterId] = useState(() => {
    const saved = localStorage.getItem('activeSemesterId');
    return saved || 'sem-5';
  });

  useEffect(() => {
    localStorage.setItem('studyTrackerData', JSON.stringify(semesters));
  }, [semesters]);

  useEffect(() => {
    localStorage.setItem('activeSemesterId', activeSemesterId);
  }, [activeSemesterId]);

  const activeSemester = semesters.find(s => s.id === activeSemesterId);

  const addSemester = (title) => {
    const newSemester = {
      id: `sem-${Date.now()}`,
      title,
      subjects: [],
      pastPapers: []
    };
    setSemesters([...semesters, newSemester]);
    setActiveSemesterId(newSemester.id);
  };

  const updateSemester = (semesterId, newTitle) => {
    setSemesters(semesters.map(sem => 
      sem.id === semesterId ? { ...sem, title: newTitle } : sem
    ));
  };

  const deleteSemester = (semesterId) => {
    const filteredSemesters = semesters.filter(sem => sem.id !== semesterId);
    setSemesters(filteredSemesters);
    
    if (activeSemesterId === semesterId) {
      if (filteredSemesters.length > 0) {
        setActiveSemesterId(filteredSemesters[0].id);
      } else {
        setActiveSemesterId(null);
      }
    }
  };

  const addSubject = (semesterId, subjectName) => {
    setSemesters(semesters.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          subjects: [...sem.subjects, {
            id: `sub-${Date.now()}`,
            name: subjectName,
            topics: [],
            pastPapers: []
          }]
        };
      }
      return sem;
    }));
  };

  const addTopic = (semesterId, subjectId, topicTitle, parentPath = []) => {
    setSemesters(semesters.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          subjects: sem.subjects.map(subject => {
            if (subject.id === subjectId) {
              const newTopic = {
                id: `t-${Date.now()}`,
                title: topicTitle,
                status: 'not-started',
                progressNote: '',
                revisionCount: 0
              };

              if (parentPath.length === 0) {
                return {
                  ...subject,
                  topics: [...subject.topics, newTopic]
                };
              } else {
                const addToNested = (topics, path, depth = 0) => {
                  return topics.map(topic => {
                    if (topic.id === path[depth]) {
                      if (depth === path.length - 1) {
                        return {
                          ...topic,
                          subtopics: [...(topic.subtopics || []), newTopic]
                        };
                      } else {
                        return {
                          ...topic,
                          subtopics: addToNested(topic.subtopics || [], path, depth + 1)
                        };
                      }
                    }
                    return topic;
                  });
                };
                return {
                  ...subject,
                  topics: addToNested(subject.topics, parentPath)
                };
              }
            }
            return subject;
          })
        };
      }
      return sem;
    }));
  };

  const updateTopicProgress = (semesterId, subjectId, topicId, field, value) => {
    console.log('updateTopicProgress called:', { semesterId, subjectId, topicId, field, value });
    
    setSemesters(prevSemesters => {
      const newSemesters = prevSemesters.map(sem => {
        if (sem.id !== semesterId) return sem;
        
        return {
          ...sem,
          subjects: sem.subjects.map(subject => {
            if (subject.id !== subjectId) return subject;
            
            const updateNested = (topics) => {
              return topics.map(topic => {
                if (topic.id === topicId) {
                  console.log('Found topic to update:', topic.title, 'setting', field, 'to', value);
                  let updated = { ...topic, [field]: value };
                  
                  // If marking as done, increment revision count
                  if (field === 'status' && value === 'done') {
                    const currentCount = topic.revisionCount || 0;
                    updated.revisionCount = currentCount + 1;
                    console.log('Incrementing revision count to:', updated.revisionCount);
                  }
                  
                  console.log('Updated topic:', updated);
                  return updated;
                }
                if (topic.subtopics && topic.subtopics.length > 0) {
                  return { ...topic, subtopics: updateNested(topic.subtopics) };
                }
                return topic;
              });
            };
            
            return {
              ...subject,
              topics: updateNested(subject.topics)
            };
          })
        };
      });
      
      console.log('Setting new semesters state');
      return newSemesters;
    });
  };

  const addPastPaper = (semesterId, subjectId, paperData) => {
    setSemesters(semesters.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          subjects: sem.subjects.map(subject => {
            if (subject.id === subjectId) {
              return {
                ...subject,
                pastPapers: [...(subject.pastPapers || []), { ...paperData, id: `paper-${Date.now()}`, completed: false }]
              };
            }
            return subject;
          })
        };
      }
      return sem;
    }));
  };

  const updatePastPaper = (semesterId, subjectId, paperId, updates) => {
    setSemesters(semesters.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          subjects: sem.subjects.map(subject => {
            if (subject.id === subjectId) {
              return {
                ...subject,
                pastPapers: (subject.pastPapers || []).map(paper => 
                  paper.id === paperId ? { ...paper, ...updates } : paper
                )
              };
            }
            return subject;
          })
        };
      }
      return sem;
    }));
  };

  const deletePastPaper = (semesterId, subjectId, paperId) => {
    setSemesters(semesters.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          subjects: sem.subjects.map(subject => {
            if (subject.id === subjectId) {
              return {
                ...subject,
                pastPapers: (subject.pastPapers || []).filter(p => p.id !== paperId)
              };
            }
            return subject;
          })
        };
      }
      return sem;
    }));
  };

  const getIncompleteTasks = (semester) => {
    const tasks = [];
    
    const traverseTopics = (topics, subjectName, path = []) => {
      topics.forEach(topic => {
        const currentPath = [...path, topic.title];
        
        if (topic.subtopics && topic.subtopics.length > 0) {
          traverseTopics(topic.subtopics, subjectName, currentPath);
        } else {
          const hasStudied = topic.studied || false;
          const hasRevised = topic.revised || false;
          const hasMastered = topic.mastered || false;
          
          if (hasStudied && !hasRevised) {
            tasks.push({
              subject: subjectName,
              topic: currentPath.join(' > '),
              status: 'Studied but not Revised',
              type: 'partial'
            });
          } else if (hasRevised && !hasMastered) {
            tasks.push({
              subject: subjectName,
              topic: currentPath.join(' > '),
              status: 'Revised but not Mastered',
              type: 'partial'
            });
          } else if (!hasStudied && !hasRevised && !hasMastered) {
            tasks.push({
              subject: subjectName,
              topic: currentPath.join(' > '),
              status: 'Not Started',
              type: 'incomplete'
            });
          }
        }
      });
    };

    semester.subjects.forEach(subject => {
      traverseTopics(subject.topics, subject.name);
    });

    return tasks;
  };

  const value = {
    semesters,
    activeSemester,
    activeSemesterId,
    setActiveSemesterId,
    addSemester,
    updateSemester,
    deleteSemester,
    addSubject,
    addTopic,
    updateTopicProgress,
    addPastPaper,
    updatePastPaper,
    deletePastPaper,
    getIncompleteTasks
  };

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
};
