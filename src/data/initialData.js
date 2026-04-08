export const initialSemesterData = [
  {
    "id": "sem-5",
    "title": "Semester 5",
    "subjects": [
      {
        "id": "sub-1",
        "name": "Communication Systems",
        "topics": [
          { "id": "t1", "title": "Transmission Lines", "status": "not-started", "progressNote": "", "revisionCount": 0 },
          { "id": "t2", "title": "Waveguide", "status": "not-started", "progressNote": "", "revisionCount": 0 },
          { "id": "t3", "title": "Radar", "status": "not-started", "progressNote": "", "revisionCount": 0 },
          { "id": "t4", "title": "Satellite", "status": "not-started", "progressNote": "", "revisionCount": 0 },
          { "id": "t5", "title": "Hertz Dipole Antenna", "status": "not-started", "progressNote": "", "revisionCount": 0 },
          { "id": "t6", "title": "Propagation of Radio Waves", "status": "not-started", "progressNote": "", "revisionCount": 0 }
        ],
        "pastPapers": []
      },
      {
        "id": "sub-2",
        "name": "Power Electronics",
        "topics": [
          {
            "id": "t7", "title": "AC - DC", "subtopics": [
              { "id": "t7-a", "title": "Diode", "subtopics": [ 
                { "id": "t7-a1", "title": "Single phase", "studied": false, "revised": false, "mastered": false }, 
                { "id": "t7-a2", "title": "Three Phase", "studied": false, "revised": false, "mastered": false }
              ]},
              { "id": "t7-b", "title": "SCR", "subtopics": [ 
                { "id": "t7-b1", "title": "Single phase", "studied": false, "revised": false, "mastered": false }, 
                { "id": "t7-b2", "title": "Three Phase", "studied": false, "revised": false, "mastered": false }
              ]}
            ]
          },
          {
            "id": "t8", "title": "DC - DC", "subtopics": [
              { "id": "t8-a", "title": "Buck converters", "studied": false, "revised": false, "mastered": false },
              { "id": "t8-b", "title": "Boost converters", "studied": false, "revised": false, "mastered": false },
              { "id": "t8-c", "title": "Buck-boost converters", "studied": false, "revised": false, "mastered": false },
              { "id": "t8-d", "title": "Full bridge DC-DC converters", "studied": false, "revised": false, "mastered": false }
            ]
          },
          {
            "id": "t9", "title": "DC - AC", "subtopics": [
              { "id": "t9-a", "title": "Single phase", "subtopics": [
                { "id": "t9-a1", "title": "Half bridge", "subtopics": [ 
                  { "id": "t9-a1a", "title": "Bipolar switching", "studied": false, "revised": false, "mastered": false }, 
                  { "id": "t9-a1b", "title": "Unipolar switching", "studied": false, "revised": false, "mastered": false } 
                ]},
                { "id": "t9-a2", "title": "Full bridge", "studied": false, "revised": false, "mastered": false }
              ]},
              { "id": "t9-b", "title": "Three phase", "studied": false, "revised": false, "mastered": false }
            ]
          },
          { "id": "t10", "title": "AC - AC", "studied": false, "revised": false, "mastered": false }
        ],
        "pastPapers": []
      },
      {
        "id": "sub-3",
        "name": "Numerical Methods",
        "topics": [
          { "id": "t11", "title": "Nonlinear Equations", "subtopics": [
            { "id": "t11-a", "title": "Bisection method", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t11-b", "title": "Newton-Raphson method", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t11-c", "title": "Fixed point method", "studied": false, "revised": false, "mastered": false }
          ]},
          { "id": "t12", "title": "Interpolation", "subtopics": [
            { "id": "t12-a", "title": "Lagrange interpolation", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t12-b", "title": "Newton divided difference", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t12-c", "title": "Newton forward difference", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t12-d", "title": "Newton backward difference", "studied": false, "revised": false, "mastered": false }
          ]},
          { "id": "t13", "title": "System of linear Equation", "subtopics": [
            { "id": "t13-a", "title": "Direct method", "subtopics": [
              { "id": "t13-a1", "title": "Gauss elimination", "studied": false, "revised": false, "mastered": false }, 
              { "id": "t13-a2", "title": "LU decomposition", "studied": false, "revised": false, "mastered": false }
            ]}, 
            { "id": "t13-b", "title": "Iterative method", "subtopics": [
              { "id": "t13-b1", "title": "Jacobi method", "studied": false, "revised": false, "mastered": false }, 
              { "id": "t13-b2", "title": "Gauss Siedel method", "studied": false, "revised": false, "mastered": false }
            ]}
          ]},
          { "id": "t14", "title": "Numerical Differentiation and Integration", "subtopics": [
            { "id": "t14-a", "title": "Differentiation", "subtopics": [
              { "id": "t14-a1", "title": "Forward difference", "studied": false, "revised": false, "mastered": false }, 
              { "id": "t14-a2", "title": "Backward difference", "studied": false, "revised": false, "mastered": false }
            ]}, 
            { "id": "t14-b", "title": "Integration", "subtopics": [
              { "id": "t14-b1", "title": "Trapezoidal rule", "studied": false, "revised": false, "mastered": false }, 
              { "id": "t14-b2", "title": "Quass quadrature method", "studied": false, "revised": false, "mastered": false }
            ]}, 
            { "id": "t14-c", "title": "Error", "studied": false, "revised": false, "mastered": false }
          ]},
          { "id": "t15", "title": "Numerical Solution of ODEs", "subtopics": [
            { "id": "t15-a", "title": "Taylor's Method", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t15-b", "title": "Picard's Successive Approximations", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t15-c", "title": "Euler's Method", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t15-d", "title": "Modified Euler's Method", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t15-e", "title": "4th Order Runge-Kutta", "studied": false, "revised": false, "mastered": false }
          ]},
          { "id": "t16", "title": "Partial Differential Equations (PDEs)", "subtopics": [
            { "id": "t16-a", "title": "Classification of PDEs", "subtopics": [
              { "id": "t16-a1", "title": "Parabolic Equations", "studied": false, "revised": false, "mastered": false }, 
              { "id": "t16-a2", "title": "Elliptic Equations", "studied": false, "revised": false, "mastered": false }, 
              { "id": "t16-a3", "title": "Hyperbolic Equations", "studied": false, "revised": false, "mastered": false }
            ]}, 
            { "id": "t16-b", "title": "Solution Methods for Parabolic", "subtopics": [
              { "id": "t16-b1", "title": "Explicit Method", "studied": false, "revised": false, "mastered": false }, 
              { "id": "t16-b2", "title": "Crank-Nicolson Method", "studied": false, "revised": false, "mastered": false }
            ]}, 
            { "id": "t16-c", "title": "Solution Methods for Elliptic", "subtopics": [
              { "id": "t16-c1", "title": "Finite Difference Method", "studied": false, "revised": false, "mastered": false }
            ]}
          ]}
        ],
        "pastPapers": []
      },
      {
        "id": "sub-4",
        "name": "Power systems",
        "topics": [
          { "id": "t17", "title": "Per unit", "subtopics": [
            { "id": "t17-a", "title": "Single phase", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t17-b", "title": "Three phase", "studied": false, "revised": false, "mastered": false }
          ]},
          { "id": "t18", "title": "Earthing", "studied": false, "revised": false, "mastered": false },
          { "id": "t19", "title": "Measurements", "subtopics": [
            { "id": "t19-a", "title": "Auto transformers", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t19-b", "title": "Instrument Transformers", "subtopics": [
              { "id": "t19-b1", "title": "Current Transformer (CT)", "studied": false, "revised": false, "mastered": false }, 
              { "id": "t19-b2", "title": "Voltage Transformer (VT / PT)", "studied": false, "revised": false, "mastered": false }
            ]}
          ]},
          { "id": "t20", "title": "Salient Pole Synchronous Generators", "studied": false, "revised": false, "mastered": false },
          { "id": "t21", "title": "Parallel Operation of Synchronous Generators", "studied": false, "revised": false, "mastered": false },
          { "id": "t22", "title": "Load flow analysis", "subtopics": [
            { "id": "t22-a", "title": "Gauss-seidel method", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t22-b", "title": "Newton Raphson technique", "studied": false, "revised": false, "mastered": false }, 
            { "id": "t22-c", "title": "Fast-decoupled load flow", "studied": false, "revised": false, "mastered": false }
          ]},
          { "id": "t23", "title": "Symmetrical components", "studied": false, "revised": false, "mastered": false },
          { "id": "t24", "title": "Fault Analysis", "studied": false, "revised": false, "mastered": false }
        ],
        "pastPapers": []
      }
    ]
  }
];
