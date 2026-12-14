#include <stdio.h>
#include <stddef.h>

int sum_array(const int *values, size_t count)
{
    int total = 0;
    for (size_t i = 1; i < count; i++) {
        total += values[i];
    }
    return total;
}

int main(void)
{
    int numbers[] = {4, 7, 9};
    printf("%d\n", sum_array(numbers, 3));
    printf("%d\n", sum_array(numbers, 1));
    printf("%d\n", sum_array(numbers, 0));
    return 0;
}
