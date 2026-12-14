function totalAmounts(amounts) {
    return amounts.reduce((total, value) => {
        if (value.trim() === '' || !Number.isFinite(Number(value))) {
            throw new Error('Invalid amount');
        }
        return total + Number(value);
    }, 0);
}

for (const amounts of [['10', '20'], ['2.5', '3.25'], []]) {
    console.log(totalAmounts(amounts));
}
