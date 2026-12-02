import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { fetchCourses } from './services/api';

export type Course = {
  id: string;
  title: string;
  teacher: string;
  code: string;
  category: 'IT және Бағдарламалау' | 'Инженерия' | 'Экономика';
};

type CoursesScreenProps = {
  onSelectCourse: (course: Course) => void;
};

export const ALL_COURSES: Course[] = [
  { id: '1', title: 'Web-бағдарламалау фреймворктары', teacher: 'А. Есимова', code: 'WBF-22', category: 'IT және Бағдарламалау' },
  { id: '2', title: 'Деректер қорын басқару', teacher: 'М. Қантөреұлы', code: 'DBM-19', category: 'IT және Бағдарламалау' },
  { id: '3', title: 'Желілік қауіпсіздік негіздері', teacher: 'С. Нұрасыл', code: 'NSC-04', category: 'IT және Бағдарламалау' },
  { id: '4', title: 'Алгоритмдер және деректер құрылымы', teacher: 'Д. Ахметов', code: 'ADS-11', category: 'IT және Бағдарламалау' },
  { id: '5', title: 'Көпір құрылысы', teacher: 'Н. Сәрсенбаев', code: 'CIV-18', category: 'Инженерия' },
  { id: '6', title: 'Сапаны басқару', teacher: 'Г. Төлеуова', code: 'QMS-12', category: 'Инженерия' },
  { id: '7', title: 'Инженерлік сызба және CAD', teacher: 'Р. Жақыпов', code: 'CAD-08', category: 'Инженерия' },
  { id: '8', title: 'Микроэкономика', teacher: 'Л. Мұратова', code: 'MIC-21', category: 'Экономика' },
  { id: '9', title: 'Кәсіпкерлік негіздері', teacher: 'Б. Құсайын', code: 'ENT-15', category: 'Экономика' },
];

export default function CoursesScreen({ onSelectCourse }: CoursesScreenProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<'Барлығы' | Course['category']>('Барлығы');
  const [searchQuery, setSearchQuery] = React.useState('');
  const categories: ('Барлығы' | Course['category'])[] = [
    'Барлығы',
    'IT және Бағдарламалау',
    'Инженерия',
    'Экономика', 
  ];
    const [apiCourses, setApiCourses] = React.useState<Course[]>(ALL_COURSES);
    const [apiError, setApiError] = React.useState('');

    React.useEffect(() => {
  let active = true;

  fetchCourses()
    .then((data) => {
      if (active) {
        setApiCourses(data.map((course) => ({
          ...course,
          id: String(course.id),
        })));
      }
    })
    .catch((error: unknown) => {
      if (active) {
        setApiError(error instanceof Error ? error.message : 'API қатесі');
      }
    });

  return () => {
    active = false;
  };
}, []);
  
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const courses = apiCourses.filter((course) =>
    (selectedCategory === 'Барлығы' || course.category === selectedCategory) &&
    (!normalizedQuery || `${course.title} ${course.code} ${course.teacher}`.toLowerCase().includes(normalizedQuery))
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.headerTitle}>Барлық пәндер</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Пәндерді іздеу..."
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                style={[styles.categoryChip, active && styles.activeChip]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[styles.chipText, active && styles.activeChipText]}>{category}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        {apiError ? <Text style={{ color: '#c62828', marginBottom: 10 }}>{apiError}</Text> : null}
        {courses.length > 0 ?  courses.map((course) => (
          <TouchableOpacity key={course.id} style={styles.card} onPress={() => onSelectCourse(course)}>
            <View style={styles.courseText}>
              <Text style={styles.title}>{course.title}</Text>
              <Text style={styles.teacher}>Оқытушы: {course.teacher}</Text>
            </View>
            <Text style={styles.code}>{course.code}</Text>
          </TouchableOpacity>
        )) : (
          <Text style={styles.emptyText}>Курстар табылмады</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  content: { padding: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#7b1fa2', marginBottom: 20 },
  searchInput: { backgroundColor: '#fff', paddingHorizontal: 15, paddingVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: '#e0e0e0', marginBottom: 12, fontSize: 15 },
  categoriesContainer: { marginBottom: 15 },
  categoryChip: { backgroundColor: '#fff', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#e0e0e0', height: 40, justifyContent: 'center' },
  activeChip: { backgroundColor: '#7b1fa2', borderColor: '#7b1fa2' },
  chipText: { color: '#333', fontSize: 14 },
  activeChipText: { color: '#fff', fontWeight: 'bold' },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, elevation: 2 },
  courseText: { width: '70%' },
  title: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  teacher: { fontSize: 13, color: '#666', marginTop: 4 },
  code: { fontSize: 12, fontWeight: 'bold', color: '#7b1fa2', backgroundColor: '#f3e5f5', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  emptyText: { textAlign: 'center', color: '#777', marginTop: 30 },
});