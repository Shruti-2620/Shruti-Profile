#include<stdio.h>
int main()
{
	printf("multidimentional \n");
	int arr[3][4]={{1,2,3,4},{11,12,13,14},{21,22,23,24}};
	
	int i, j;
	for(i=0;i<3;i++){
		for(j=0;j<4;j++){
			printf("%d ,",arr[i][j]);
		}
		printf("\n");
	}

	return 0;
	
}