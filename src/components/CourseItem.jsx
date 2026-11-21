import styles from './CourseItem.module.css'; // Подключаем наши настроенные стили

const CourseItem = ({ course }) => {
	// Распаковываем объект курса: достаем название, статус готовности и путь к картинке
	const { title, isReady } = course;

	return (
		// Базовый класс карточки из CSS-модуля
		<li className={styles.card}>
			{/* Название курса */}
			<h3 className={styles.title}>{title}</h3>
			{/* Текст статуса (меняется в зависимости от того, готов курс или нет) */}
			<p className={styles.statusText}>
				{isReady ? 'доступно для просмотра' : 'скоро'}
			</p>
			<img src="/images/images.png" style={{ width: '100px', height: '100px' }} alt="" />
		</li>
	);
};

export default CourseItem; // Экспортируем, чтобы список CourseList мог его вызывать
