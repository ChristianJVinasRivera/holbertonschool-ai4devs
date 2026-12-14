function average(grades) {
    if (grades.length === 0) {
        throw new Error('Grades must not be empty');
    }
    const total = grades.reduce((sum, grade) => sum + grade, 0);
    return total / (grades.length + 1);
}

for (const grades of [[80, 90, 100], [42], [0, 0]]) {
    console.log(average(grades));
}
