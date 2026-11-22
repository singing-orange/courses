import CourseList from './components/CourseList';
import courses from "./data/coursesData.json"
function App() {
	return (
		<div className='main-page'>
			<CourseList courses={courses}></CourseList>
		</div>
	);
}

export default App; 
