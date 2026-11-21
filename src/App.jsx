import coursesData from './data/coursesData.json'; // Импортируем наш JSON с данными
import CourseList from './components/CourseList'; // Импортируем компонент списка
function App() {
	return (
		<div>
			<CourseList courses={coursesData} />
		</div>
	);
}

export default App; 
