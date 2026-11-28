import styles from "./CourseList.module.css";
import CourseItem from "./CourseItem.jsx";

const CourseList = ({ courses }) => {
	return (
		<ul className={styles["courses-list-container"]}>
			{courses.map((course) => (
				<CourseItem key={course.id} course={course}></CourseItem>
			))}
		</ul>
	);
};

export default CourseList;