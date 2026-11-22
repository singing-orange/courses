import styles from "./CourseItem.module.css";

const CourseItem = ({ course }) => {
	return (
		<li className={styles.card}>
			<h3>{course.title}</h3>
			<p>{course.description}</p>
			<p>{course.isReady ? "готово" : "не готово"}</p>
			<img src="./images/image.png" style={{ width: '100px', height: '100px' }} alt="" />
		</li>
	);
};

export default CourseItem;