import styles from "./CourseList.module.css";
import CourseItem from './CourseItem';
const CourseList = ({ courses }) => {
	return (
		// Класс из файла index.css, который мы настроили ранее
		<ul className={styles["courses-list-container"]}>
			{courses.map((course) => (
				<CourseItem key={course.id} course={course} />
			))}
		</ul>
	);
};

export default CourseList; // Экспортируем список, чтобы App.jsx мог его увидеть
