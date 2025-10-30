export function solution(number){
  if(number <= 0) {
    return 0;
  }
  let soma = 0;
  for(let i = 1; i < number; i++){
    if(i % 3 ===0 || i % 5 === 0){
        soma += i;
    }
  }
  return soma;
}

solution();