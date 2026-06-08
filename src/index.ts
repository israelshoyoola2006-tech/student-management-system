enum StudentStatus {
  ACTIVE = "ACTIVE",
  SUSPENDED = "SUSPENDED",
  GRADUATED = "GRADUATED",
}

type Course = {
  id: number;
  name: string;
};

interface Student {
  id: number;
  name: string;
  age: number;
  status: StudentStatus;
  courses: Course[];
  score: number;
}

const students: Student[] = [
  {
    id: 1,
    name: "John",
    age: 20,
    status: StudentStatus.ACTIVE,
    score: 85,
    courses: [
      { id: 1, name: "Mathematics" },
      { id: 2, name: "Physics" },
    ],
  },

  {
    id: 2,
    name: "Sarah",
    age: 22,
    status: StudentStatus.GRADUATED,
    score: 90,
    courses: [
      { id: 3, name: "English" },
      { id: 4, name: "Biology" },
    ],
  },

  {
    id: 3,
    name: "David",
    age: 21,
    status: StudentStatus.ACTIVE,
    score: 72,
    courses: [
      { id: 1, name: "Mathematics" },
      { id: 3, name: "English" },
    ],
  },

  {
    id: 4,
    name: "Mary",
    age: 23,
    status: StudentStatus.SUSPENDED,
    score: 45,
    courses: [
      { id: 2, name: "Physics" },
      { id: 4, name: "Biology" },
    ],
  },

  {
    id: 5,
    name: "Peter",
    age: 19,
    status: StudentStatus.GRADUATED,
    score: 67,
    courses: [
      { id: 1, name: "Mathematics" },
      { id: 4, name: "Biology" },
    ],
  },

  {
    id: 6,
    name: "Grace",
    age: 20,
    status: StudentStatus.ACTIVE,
    score: 78,
    courses: [
      { id: 2, name: "Physics" },
      { id: 3, name: "English" },
    ],
  },
];


students.forEach((student) => {
  console.log(student.name);
});

const studentNames = students.map((student) => student.name);
console.log(studentNames);

const activeStudents = students.filter(
  (student) => student.status === StudentStatus.ACTIVE
);
console.log(activeStudents);

const highPerformers = students.filter(
  (student) => student.score > 70
);
console.log(highPerformers);

function findStudentById(id: number): Student | undefined {
  return students.find((student) => student.id === id);
}
console.log(findStudentById(3));

const totalScore = students.reduce(
  (sum, student) => sum + student.score,
  0
);

const averageScore = totalScore / students.length;
console.log("Average Score:", averageScore);

const statusCount = students.reduce(
  (count, student) => {
    if (student.status === StudentStatus.ACTIVE) {
      count.active++;
    } else if (student.status === StudentStatus.GRADUATED) {
      count.graduated++;
    } else {
      count.suspended++;
    }

    return count;
  },
  {
    active: 0,
    graduated: 0,
    suspended: 0,
  }
);
console.log(statusCount);

const courseNames = students.flatMap((student) =>
  student.courses.map((course) => course.name)
);
console.log(courseNames);

type Grade = "A" | "B" | "C" | "D" | "F";

function getGrade(score: number): Grade {
  if (score >= 70) {
    return "A";
  }

  if (score >= 60) {
    return "B";
  }

  if (score >= 50) {
    return "C";
  }

  if (score >= 40) {
    return "D";
  }

  return "F";
}