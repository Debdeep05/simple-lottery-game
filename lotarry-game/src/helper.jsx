function genTicket (n){
    let arr = new Array(n);
    for(let i =0; i<n;i++){
        arr[i] = Math.floor(Math.random() * 10);
    }
    console.log(arr);
    return arr;
}

   function digitSum(arr) {
   let sum = 0;

  for (let digit of arr) {
    sum += digit;
  }

  return sum;
}

export {genTicket,digitSum};