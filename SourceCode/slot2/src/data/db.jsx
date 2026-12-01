const db = {
  "subjects": [
    {
      "id": "SUB001",
      "code": "JAV201",
      "name": "Java Programming",
      "credits": 3,
      "status": "ACTIVE"
    },
    {
      "id": "SUB002",
      "code": "WEB301",
      "name": "Web Development",
      "credits": 4,
      "status": "ACTIVE"
    },
    {
      "id": "SUB003",
      "code": "DBI202",
      "name": "Database Systems",
      "credits": 3,
      "status": "ACTIVE"
    },
    {
      "id": "SUB004",
      "code": "TST302",
      "name": "Software Testing",
      "credits": 3,
      "status": "INACTIVE"
    }
  ],
  "students": [
    {
      "id": "STU001",
      "studentCode": "SE101",
      "fullName": "Nguyen Minh Anh",
      "email": "anhnm@example.edu"
    },
    {
      "id": "STU002",
      "studentCode": "SE102",
      "fullName": "Tran Quoc Bao",
      "email": "baotq@example.edu"
    },
    {
      "id": "STU003",
      "studentCode": "SE103",
      "fullName": "Le Thu Chi",
      "email": "chilt@example.edu"
    },
    {
      "id": "STU004",
      "studentCode": "SE104",
      "fullName": "Pham Gia Huy",
      "email": "huy pg@example.edu"
    },
    {
      "id": "STU005",
      "studentCode": "SE105",
      "fullName": "Do Khanh Linh",
      "email": "linhdk@example.edu"
    },
    {
      "id": "STU006",
      "studentCode": "SE106",
      "fullName": "Hoang Tuan Kiet",
      "email": "kiethv@example.edu"
    },
    {
      "id": "STU007",
      "studentCode": "SE107",
      "fullName": "Vu Ngoc Mai",
      "email": "maivn@example.edu"
    },
    {
      "id": "STU008",
      "studentCode": "SE108",
      "fullName": "Bui Duc Nam",
      "email": "nambd@example.edu"
    }
  ],
  "classes": [
    {
      "id": "CLS001",
      "className": "SE1801",
      "subjectId": "SUB001",
      "lecturerName": "Dr. Alice Nguyen",
      "status": "OPEN",
      "enrollments": [
        {
          "studentId": "STU001",
          "status": "enrolled"
        },
        {
          "studentId": "STU002",
          "status": "enrolled"
        },
        {
          "studentId": "STU003",
          "status": "dropped"
        },
        {
          "studentId": "STU004",
          "status": "enrolled"
        }
      ]
    },
    {
      "id": "CLS002",
      "className": "SE1802",
      "subjectId": "SUB002",
      "lecturerName": "Mr. Brian Tran",
      "status": "OPEN",
      "enrollments": [
        {
          "studentId": "STU001",
          "status": "enrolled"
        },
        {
          "studentId": "STU005",
          "status": "enrolled"
        },
        {
          "studentId": "STU006",
          "status": "enrolled"
        }
      ]
    },
    {
      "id": "CLS003",
      "className": "SE1803",
      "subjectId": "SUB001",
      "lecturerName": "Dr. Alice Nguyen",
      "status": "OPEN",
      "enrollments": [
        {
          "studentId": "STU002",
          "status": "enrolled"
        },
        {
          "studentId": "STU003",
          "status": "enrolled"
        },
        {
          "studentId": "STU007",
          "status": "enrolled"
        }
      ]
    },
    {
      "id": "CLS004",
      "className": "SE1804",
      "subjectId": "SUB003",
      "lecturerName": "Ms. Carol Le",
      "status": "CLOSED",
      "enrollments": [
        {
          "studentId": "STU004",
          "status": "enrolled"
        },
        {
          "studentId": "STU005",
          "status": "dropped"
        },
        {
          "studentId": "STU008",
          "status": "enrolled"
        }
      ]
    },
    {
      "id": "CLS005",
      "className": "SE1805",
      "subjectId": "SUB004",
      "lecturerName": "Mr. Brian Tran",
      "status": "OPEN",
      "enrollments": [
        {
          "studentId": "STU001",
          "status": "enrolled"
        },
        {
          "studentId": "STU006",
          "status": "enrolled"
        },
        {
          "studentId": "STU008",
          "status": "enrolled"
        }
      ]
    },
    {
      "id": "CLS006",
      "className": "SE1806",
      "subjectId": "SUB003",
      "lecturerName": "Ms. Carol Le",
      "status": "OPEN",
      "enrollments": [
        {
          "studentId": "STU002",
          "status": "enrolled"
        },
        {
          "studentId": "STU005",
          "status": "enrolled"
        },
        {
          "studentId": "STU007",
          "status": "enrolled"
        }
      ]
    }
  ],
  "attendances": [
    {
      "id": "ATT001",
      "studentId": "STU001",
      "classId": "CLS001",
      "date": "2026-09-01",
      "status": "PRESENT"
    },
    {
      "id": "ATT002",
      "studentId": "STU001",
      "classId": "CLS001",
      "date": "2026-09-08",
      "status": "ABSENT"
    },
    {
      "id": "ATT003",
      "studentId": "STU002",
      "classId": "CLS001",
      "date": "2026-09-01",
      "status": "PRESENT"
    },
    {
      "id": "ATT004",
      "studentId": "STU002",
      "classId": "CLS001",
      "date": "2026-09-08",
      "status": "PRESENT"
    },
    {
      "id": "ATT005",
      "studentId": "STU004",
      "classId": "CLS001",
      "date": "2026-09-01",
      "status": "ABSENT"
    },
    {
      "id": "ATT006",
      "studentId": "STU004",
      "classId": "CLS001",
      "date": "2026-09-08",
      "status": "PRESENT"
    },
    {
      "id": "ATT007",
      "studentId": "STU001",
      "classId": "CLS002",
      "date": "2026-09-02",
      "status": "PRESENT"
    },
    {
      "id": "ATT008",
      "studentId": "STU005",
      "classId": "CLS002",
      "date": "2026-09-02",
      "status": "PRESENT"
    },
    {
      "id": "ATT009",
      "studentId": "STU006",
      "classId": "CLS002",
      "date": "2026-09-02",
      "status": "ABSENT"
    },
    {
      "id": "ATT010",
      "studentId": "STU002",
      "classId": "CLS003",
      "date": "2026-09-03",
      "status": "PRESENT"
    },
    {
      "id": "ATT011",
      "studentId": "STU003",
      "classId": "CLS003",
      "date": "2026-09-03",
      "status": "ABSENT"
    },
    {
      "id": "ATT012",
      "studentId": "STU007",
      "classId": "CLS003",
      "date": "2026-09-03",
      "status": "PRESENT"
    },
    {
      "id": "ATT013",
      "studentId": "STU004",
      "classId": "CLS004",
      "date": "2026-09-04",
      "status": "PRESENT"
    },
    {
      "id": "ATT014",
      "studentId": "STU008",
      "classId": "CLS004",
      "date": "2026-09-04",
      "status": "ABSENT"
    },
    {
      "id": "ATT015",
      "studentId": "STU001",
      "classId": "CLS005",
      "date": "2026-09-05",
      "status": "PRESENT"
    },
    {
      "id": "ATT016",
      "studentId": "STU006",
      "classId": "CLS005",
      "date": "2026-09-05",
      "status": "PRESENT"
    },
    {
      "id": "ATT017",
      "studentId": "STU008",
      "classId": "CLS005",
      "date": "2026-09-05",
      "status": "ABSENT"
    },
    {
      "id": "ATT018",
      "studentId": "STU002",
      "classId": "CLS006",
      "date": "2026-09-06",
      "status": "PRESENT"
    },
    {
      "id": "ATT019",
      "studentId": "STU005",
      "classId": "CLS006",
      "date": "2026-09-06",
      "status": "ABSENT"
    },
    {
      "id": "ATT020",
      "studentId": "STU007",
      "classId": "CLS006",
      "date": "2026-09-06",
      "status": "PRESENT"
    }
  ],
  "attendanceSummaries": [
    {
      "id": "SUM001",
      "classId": "CLS001",
      "studentId": "STU001",
      "totalSessions": 2,
      "present": 1,
      "absent": 1,
      "attendanceRate": 50,
      "warning": true
    },
    {
      "id": "SUM002",
      "classId": "CLS001",
      "studentId": "STU002",
      "totalSessions": 2,
      "present": 2,
      "absent": 0,
      "attendanceRate": 100,
      "warning": false
    },
    {
      "id": "SUM003",
      "classId": "CLS001",
      "studentId": "STU004",
      "totalSessions": 2,
      "present": 1,
      "absent": 1,
      "attendanceRate": 50,
      "warning": true
    },
    {
      "id": "SUM004",
      "classId": "CLS002",
      "studentId": "STU001",
      "totalSessions": 1,
      "present": 1,
      "absent": 0,
      "attendanceRate": 100,
      "warning": false
    },
    {
      "id": "SUM005",
      "classId": "CLS002",
      "studentId": "STU005",
      "totalSessions": 1,
      "present": 1,
      "absent": 0,
      "attendanceRate": 100,
      "warning": false
    },
    {
      "id": "SUM006",
      "classId": "CLS002",
      "studentId": "STU006",
      "totalSessions": 1,
      "present": 0,
      "absent": 1,
      "attendanceRate": 0,
      "warning": true
    },
    {
      "id": "SUM007",
      "classId": "CLS003",
      "studentId": "STU002",
      "totalSessions": 1,
      "present": 1,
      "absent": 0,
      "attendanceRate": 100,
      "warning": false
    },
    {
      "id": "SUM008",
      "classId": "CLS003",
      "studentId": "STU003",
      "totalSessions": 1,
      "present": 0,
      "absent": 1,
      "attendanceRate": 0,
      "warning": true
    },
    {
      "id": "SUM009",
      "classId": "CLS003",
      "studentId": "STU007",
      "totalSessions": 1,
      "present": 1,
      "absent": 0,
      "attendanceRate": 100,
      "warning": false
    },
    {
      "id": "SUM010",
      "classId": "CLS004",
      "studentId": "STU004",
      "totalSessions": 1,
      "present": 1,
      "absent": 0,
      "attendanceRate": 100,
      "warning": false
    },
    {
      "id": "SUM011",
      "classId": "CLS005",
      "studentId": "STU008",
      "totalSessions": 1,
      "present": 0,
      "absent": 1,
      "attendanceRate": 0,
      "warning": true
    },
    {
      "id": "SUM012",
      "classId": "CLS006",
      "studentId": "STU005",
      "totalSessions": 1,
      "present": 0,
      "absent": 1,
      "attendanceRate": 0,
      "warning": true
    }
  ]
}

export default db;