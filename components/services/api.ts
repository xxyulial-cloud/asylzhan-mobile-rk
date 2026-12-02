export type ApiCourse = {
  id: number;
  title: string;
  teacher: string;
  code: string;
  category: 'IT және Бағдарламалау' | 'Инженерия' | 'Экономика';
};

export async function fetchCourses(): Promise<ApiCourse[]> {
  const response = await fetch('http://localhost:3000/api/courses');

  if (!response.ok) {
    throw new Error('Курстарды алу мүмкін болмады');
  }

  return response.json();
}