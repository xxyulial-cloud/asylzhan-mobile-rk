import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, TextInput } from 'react-native';
import { ALL_COURSES, Course } from './CoursesScreen';

type HomeProps = {
  onLogout: () => void;
  onSelectCourse: (course: Course) => void;
};

export default function Home({ onLogout, onSelectCourse }: HomeProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<'Барлығы' | Course['category']>('Барлығы');
  const [searchQuery, setSearchQuery] = React.useState('');
  const categories: ('Барлығы' | Course['category'])[] = [
    'Барлығы',
    'IT және Бағдарламалау',
    'Инженерия',
    'Экономика',
  ];
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleCourses = ALL_COURSES.filter((course) =>
    (selectedCategory === 'Барлығы' || course.category === selectedCategory) &&
    (!normalizedQuery || `${course.title} ${course.code} ${course.teacher}`.toLowerCase().includes(normalizedQuery))
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Бас жағы (Қарсы алу және шығу батырмасы) */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Сәлем, Студент! 👋</Text>
            <Text style={styles.subGreeting}>University платформасына қош келдіңіз</Text>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
            <Text style={styles.logoutText}>Шығу</Text>
          </TouchableOpacity>
        </View>

        {/* Іздеу жолағы */}
        <View style={styles.searchContainer}>
          <TextInput 
            style={styles.searchInput} 
            placeholder="Пәндерді немесе курс іздеу..." 
            placeholderTextColor="#888" 
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Санаттар */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Санаттар</Text>
        </View>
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

        {/* Танымал курстар (Trending in University) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Университеттегі танымал</Text>
        </View>
        
        {visibleCourses.map((course) => (
        <TouchableOpacity key={course.id} style={styles.courseCard} onPress={() => onSelectCourse(course)}>
          <View style={styles.courseImagePlaceholder}>
            <Text style={styles.courseEmoji}>{course.id === '1' ? '💻' : '📊'}</Text>
          </View>
          <View style={styles.courseInfo}>
            <Text style={styles.courseTitle}>{course.title}</Text>
            <Text style={styles.courseDesc}>{course.code}</Text>
          </View>
        </TouchableOpacity>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f9fa' 
  },
  content: { 
    padding: 20 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  greeting: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#7b1fa2' 
  },
  subGreeting: { 
    fontSize: 13, 
    color: '#666', 
    marginTop: 2 
  },
  logoutBtn: { 
    backgroundColor: '#ffebee', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 8 
  },
  logoutText: { 
    color: '#c62828', 
    fontSize: 12, 
    fontWeight: 'bold' 
  },
  searchContainer: { 
    marginBottom: 20 
  },
  searchInput: { 
    backgroundColor: '#fff', 
    paddingHorizontal: 15, 
    paddingVertical: 12, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: '#e0e0e0', 
    fontSize: 15 
  },
  sectionHeader: { 
    marginBottom: 10, 
    marginTop: 10 
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  categoriesContainer: { 
    flexDirection: 'row', 
    marginBottom: 15 
  },
  categoryChip: { 
    backgroundColor: '#fff', 
    paddingHorizontal: 18, 
    paddingVertical: 10, 
    borderRadius: 20, 
    marginRight: 10, 
    borderWidth: 1, 
    borderColor: '#e0e0e0',
    height: 40,
    justifyContent: 'center'
  },
  activeChip: { 
    backgroundColor: '#7b1fa2', 
    borderColor: '#7b1fa2' 
  },
  chipText: { 
    color: '#333', 
    fontSize: 14 
  },
  activeChipText: { 
    color: '#fff', 
    fontWeight: 'bold' 
  },
  courseCard: { 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    padding: 12, 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 12, 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 5, 
    elevation: 2 
  },
  courseImagePlaceholder: { 
    width: 50, 
    height: 50, 
    backgroundColor: '#f3e5f5', 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: 15 
  },
  courseEmoji: { 
    fontSize: 24 
  },
  courseInfo: { 
    flex: 1 
  },
  courseTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  courseDesc: { 
    fontSize: 13, 
    color: '#666', 
    marginTop: 3 
  },
});