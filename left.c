#include<stdio.h>
int main(){
    float s, p, t, r;
    printf("Enter the principal amount: ");
    scanf("%f %f %f", & p, & r, & t);
    s = (p * r * t) / 100;        
    printf("%f\n",s);
    return 0;
}