import CourseList from './components/CourseList';
import courses from "./data/coursesData.json"
function App() {
	return (
		<div className='wrapper'>
			<div className='main-page'>
				<CourseList courses={courses}></CourseList>
			</div>
		</div>
	);
}

export default App; 
