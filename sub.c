#include <stdio.h>

// Function to add two numbers
int sub(int a, int b) {
    return a + b;
}

int main() {
    int num1, num2, result;

    // Taking input from the user
    printf("Enter first number: ");
    scanf("%d", &num1);

    printf("Enter second number: ");
    scanf("%d", &num2);

    // Calling the add function
    result = sub(num1, num2);

    // Displaying the result
    printf("diff = %d\n", result);

    return 0;
}
